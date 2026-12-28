"""Layer 3 anti-false-positive filter and free Google News RSS verification powered by Gemini API (Colombia)."""

from __future__ import annotations

import json
import os
import re
import time
from datetime import datetime, timezone
from typing import Optional

from pydantic import BaseModel, Field

from monitor.extractor import sha256_short
from monitor.fetcher import fetch_google_news_rss, fetch_pdf_text
from monitor.models import ExtractedItem, ImpactLevel, SourceConfig


MIN_CONFIDENCE_THRESHOLD = 0.75
DEFAULT_MODEL = "gemini-3.8-flash"
MODEL_FALLBACK_CHAIN = ("gemini-3.8-flash", "gemini-3.5-flash-lite")

STANDARD_CATEGORIES = (
    "Resolución",
    "Acuerdo",
    "Proyecto / Draft",
    "Decreto / Ley",
    "Circular / AML-CFT",
    "Technical Standard (MET / SCLM+)",
    "Internal / Admin Notice",
    "Official Notice",
)

# Broad inclusive keyword gate for multi-sector Colombian portals and RSS feeds.
COLOMBIA_RELEVANCE_KEYWORDS = (
    "coljuegos",
    "cnjsa",
    "juegos de suerte y azar",
    "suerte y azar",
    "juegos operados por internet",
    "juegos localizados",
    "juegos novedosos",
    "tragamonedas",
    "met ",
    " met",
    "sclm",
    "baloto",
    "chance",
    "raspa",
    "lotería",
    "loteria",
    "apuestas",
    "sarlaft",
    "sirel",
    "la/ft",
    "fpadm",
    "confiabilidad",
    "etapa ii",
    "ley 643",
    "acuerdo 08",
    "acuerdo 3",
    "igaming",
    "casino",
    "bingo",
)

MULTI_SECTOR_SOURCE_IDS = {
    "minhacienda_decretos",
    "uiaf_normativa",
    "imprenta_diario_oficial",
    "suin_juriscol",
    "funcion_publica_gestor",
}


def matches_colombia_gaming_keywords(text: str) -> bool:
    hay = f" {(text or '').lower()} "
    return any(kw in hay for kw in COLOMBIA_RELEVANCE_KEYWORDS)


class CandidateVerdict(BaseModel):
    item_key: str
    is_relevant: bool
    confidence: float = Field(ge=0.0, le=1.0)
    category: str = "Official Notice"
    doc_number: Optional[str] = None
    title: str
    impact_level: ImpactLevel = "medium"
    summary_en: str
    summary_es: str
    deadlines_en: Optional[str] = None
    deadlines_es: Optional[str] = None
    key_takeaways_en: list[str] = Field(default_factory=list)
    key_takeaways_es: list[str] = Field(default_factory=list)
    pdf_parsed: bool = False
    reason: str


class CandidateVerdictBatch(BaseModel):
    verdicts: list[CandidateVerdict] = Field(default_factory=list)


class WebSearchFinding(BaseModel):
    jurisdiction: str
    agency: str
    category: str = "Official Notice"
    doc_number: Optional[str] = None
    title: str
    url: str
    published_date: Optional[str] = None
    impact_level: ImpactLevel = "medium"
    confidence: float = Field(ge=0.0, le=1.0)
    summary_en: str
    summary_es: str
    deadlines_en: Optional[str] = None
    deadlines_es: Optional[str] = None
    key_takeaways_en: list[str] = Field(default_factory=list)
    key_takeaways_es: list[str] = Field(default_factory=list)
    reason: str


class WebSearchFindingBatch(BaseModel):
    findings: list[WebSearchFinding] = Field(default_factory=list)


class GeminiFilter:
    def __init__(self, api_key: Optional[str] = None, model: Optional[str] = None) -> None:
        self.api_key = api_key or os.getenv("GEMINI_API_KEY", "").strip()
        self.model = model or os.getenv("GEMINI_MODEL", DEFAULT_MODEL).strip()
        self._client = None
        self._exhausted_models: set[str] = set()

    @property
    def enabled(self) -> bool:
        return bool(self.api_key)

    def _get_client(self):
        if self._client is None:
            from google import genai
            from google.genai import types

            self._client = genai.Client(
                api_key=self.api_key,
                http_options=types.HttpOptions(timeout=45_000),
            )
        return self._client

    def _candidate_models(self) -> list[str]:
        ordered = [self.model] + [m for m in MODEL_FALLBACK_CHAIN if m != self.model]
        return [m for m in ordered if m not in self._exhausted_models]

    def _generate_with_retry(self, contents: str, config):
        """Call Gemini with smart model fallback, 400 JSON-mode fallback, and backoff."""
        from google.genai import types

        client = self._get_client()
        models = self._candidate_models()
        if not models:
            raise RuntimeError("All Gemini free-tier models exhausted daily quota; will resume after quota reset.")

        last_exc: Optional[Exception] = None
        backoff_seconds = (2, 6)
        for model_name in models:
            active_config = config
            for attempt in range(len(backoff_seconds) + 1):
                try:
                    return client.models.generate_content(
                        model=model_name,
                        contents=contents,
                        config=active_config,
                    )
                except Exception as exc:
                    last_exc = exc
                    msg = str(exc)
                    if "404" in msg or "NOT_FOUND" in msg or "per day" in msg.lower() or "free_tier_requests" in msg:
                        self._exhausted_models.add(model_name)
                        break
                    if ("400" in msg or "INVALID_ARGUMENT" in msg) and active_config is config:
                        active_config = types.GenerateContentConfig(
                            response_mime_type="application/json",
                            temperature=0.1,
                        )
                        continue
                    transient = any(
                        code in msg
                        for code in ("503", "504", "UNAVAILABLE", "DEADLINE_EXCEEDED", "429", "RESOURCE_EXHAUSTED")
                    )
                    if transient and attempt < len(backoff_seconds):
                        time.sleep(backoff_seconds[attempt])
                        continue
                    break
        raise last_exc  # pragma: no cover

    def verify_candidates(
        self,
        source: SourceConfig,
        candidates: list[ExtractedItem],
        batch_size: int = 12,
    ) -> list[CandidateVerdict]:
        """Semantically filter newly detected portal/doc items to eliminate false positives."""
        if not candidates or not self.enabled:
            return []

        from google.genai import types

        all_verdicts: list[CandidateVerdict] = []
        to_verify: list[ExtractedItem] = []

        if source.id in MULTI_SECTOR_SOURCE_IDS:
            for c in candidates:
                combined = f"{c.title} {c.url} {c.doc_id or ''} {c.snippet}"
                if matches_colombia_gaming_keywords(combined):
                    to_verify.append(c)
                else:
                    all_verdicts.append(
                        CandidateVerdict(
                            item_key=c.item_key,
                            is_relevant=False,
                            confidence=0.95,
                            category="Noise",
                            title=c.title,
                            impact_level="info",
                            summary_en="Filtered out as non-gaming multi-sector notice.",
                            summary_es="Filtrado como aviso multisectorial ajeno a juegos de suerte y azar.",
                            reason="Deterministic multi-sector keyword pre-filter (0 API calls).",
                        )
                    )
        else:
            to_verify = list(candidates)

        if not to_verify:
            return all_verdicts

        for i in range(0, len(to_verify), batch_size):
            if i > 0:
                time.sleep(1.2)
            batch = to_verify[i : i + batch_size]
            pdf_parsed_keys: set[str] = set()
            payload = []
            for c in batch:
                pdf_excerpt = fetch_pdf_text(c.url) if ".pdf" in c.url.lower() else None
                if pdf_excerpt:
                    pdf_parsed_keys.add(c.item_key)
                entry = {
                    "item_key": c.item_key,
                    "kind": c.kind,
                    "title": c.title,
                    "url": c.url,
                    "doc_id": c.doc_id,
                    "date_hint": c.date_hint,
                    "snippet": c.snippet[:400],
                }
                if pdf_excerpt:
                    entry["pdf_excerpt"] = pdf_excerpt
                payload.append(entry)

            categories_str = ", ".join(STANDARD_CATEGORIES)
            prompt = f"""You are a senior Colombian gaming, iGaming, and territorial lottery regulatory compliance analyst.
Review the newly detected items from the following monitored source and decide for EACH item whether it is a GENUINE regulatory, legal, technical (MET / SCLM+ / online gaming), tax (IVA), or AML/CFT (SARLAFT / UIAF / SIREL) update relevant to Coljuegos, CNJSA, localized gaming machines (MET), Baloto, Chance, Raspa & Listo, or juegos operados por internet in Colombia.

Source Metadata:
- Name: {source.name}
- Jurisdiction: {source.jurisdiction}
- Agency: {source.agency}
- Type: {source.type}
- Notes: {source.notes}

STRICT ANTI-FALSE-POSITIVE RULES:
1. Mark is_relevant = FALSE for:
   - Navigation menus, institutional "about us" / FAQ / contact / accessibility pages, login links, or social media links.
   - Layout/UI changes, cookie notices, footer timestamps, holiday/office-hours notices ("horario de atención", Christmas/holiday schedules), or generic homepage banners without substantive regulatory content.
   - On multi-sector portals (MinHacienda, Diario Oficial, SUIN-Juriscol, Función Pública, UIAF general), mark is_relevant = FALSE for unrelated sectors such as general national budget appropriations (Presupuesto General de la Nación), public debt, customs, agriculture, or non-gaming ministries.
2. Mark is_relevant = TRUE for:
   - Finalized or draft (Proyecto) Coljuegos Resoluciones, Acuerdos, technical requirements (MET Stage I/II/III reliability, SCLM+, online gaming platforms, Baloto), CNJSA territorial lottery/Chance/Raspa & Listo acuerdos, UIAF/SARLAFT/SIREL circulars affecting gaming, or MinHacienda decrees affecting gaming/IVA.
   - Internal Coljuegos/CNJSA administrative notices (e.g., internal governance, HR, or committees): keep is_relevant = TRUE so nothing is missed, MUST set category = "Internal / Admin Notice" and impact_level = "info".
3. Standardized category — MUST be exactly one of: {categories_str}
4. Impact levels:
   - "high": Binding enacted regulation, Resolución, Acuerdo, Decreto, mandatory technical/MET/SCLM+ compliance deadline, or AML/CFT rule.
   - "medium": Draft resolution/acuerdo open for public comment (Proyecto), technical guidance, or official regulatory milestone.
   - "info": Internal agency administrative notice or non-breaking informational update.
5. Deadlines & Key Takeaways (especially when pdf_excerpt is provided):
   - deadlines_en / deadlines_es: Extract any concrete effective date, public comment deadline, or compliance/inventory deadline (or null if none stated).
   - key_takeaways_en / key_takeaways_es: 2-3 concise, concrete bullet points summarizing obligations, scope, or technical requirements (empty list if noise).

Evaluate every item in this JSON array and return one verdict per item_key with BOTH English (summary_en) and Spanish (summary_es) compliance summaries:
{json.dumps(payload, ensure_ascii=False, indent=2)}
"""

            response = self._generate_with_retry(
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=CandidateVerdictBatch,
                    temperature=0.1,
                ),
            )

            parsed = CandidateVerdictBatch.model_validate_json(response.text)
            for v in parsed.verdicts:
                if v.item_key in pdf_parsed_keys:
                    v.pdf_parsed = True
            all_verdicts.extend(parsed.verdicts)

        return all_verdicts

    def run_rss_search(
        self,
        source: SourceConfig,
        lookback_days: int = 14,
        seen_keys: Optional[set[str]] = None,
        recent_updates: Optional[list[dict]] = None,
    ) -> tuple[list[WebSearchFinding], list[str]]:
        """Fetch free Google News RSS items for Colombia, pre-dedup, and filter unseen items via Gemini."""
        if not source.search_query:
            return ([], [])

        rss_items = fetch_google_news_rss(
            query=source.search_query,
            lookback_days=lookback_days,
            hl="es-419",
            gl="CO",
            ceid="CO:es-419",
            max_items=12,
        )
        if not rss_items:
            return ([], [])

        seen = seen_keys or set()
        unseen_items: list[dict[str, str]] = []
        evaluated_keys: list[str] = []

        for item in rss_items:
            key = sha256_short(f"{item['url'].lower()}|{item['title'].lower()}")
            if key in seen:
                continue
            evaluated_keys.append(key)
            combined = f"{item['title']} {item.get('snippet', '')}"
            if matches_colombia_gaming_keywords(combined):
                unseen_items.append(item)

        if not unseen_items or not self.enabled:
            return ([], evaluated_keys)

        from google.genai import types

        today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        recent_context = [
            {
                "title": u.get("title", ""),
                "agency": u.get("agency", ""),
                "doc_number": u.get("doc_number"),
                "summary_en": u.get("summary_en", ""),
            }
            for u in (recent_updates or [])[:20]
        ]

        prompt = f"""You are a senior Colombian gaming, iGaming, and territorial lottery regulatory compliance analyst.
Today's date is {today_str}.

Below are recent articles/notices fetched from Google News RSS (last {lookback_days} days) for:
- Scope: {source.name}
- Focus: {source.notes}

STRICT ANTI-FALSE-POSITIVE & EVENT DEDUPLICATION RULES:
- Include ONLY items reporting genuine Coljuegos or CNJSA resolutions, acuerdos, draft projects (proyectos), technical MET/SCLM+ deadlines, Baloto/Chance regulations, UIAF/SARLAFT/SIREL AML updates, or MinHacienda decrees affecting gaming in Colombia.
- Exclude casino promotions, affiliate blogs, sports match previews, betting odds, opinion pieces, or unrelated non-gaming news.
- WITHIN THIS BATCH: If multiple articles cover the SAME underlying regulatory event, return AT MOST ONE finding.
- AGAINST ALREADY-REPORTED ALERTS: Check `Already-Reported Recent Alerts` below and DO NOT emit duplicates covering the same draft, resolution, or acuerdo unless there is a genuinely NEW official act (e.g., a draft moving to final enactment in the Diario Oficial).
- Use the EXACT `url` from the input item — never invent URLs.
- If NONE are genuinely NEW regulatory updates, return `{{"findings": []}}`.

Already-Reported Recent Alerts:
{json.dumps(recent_context, ensure_ascii=False, indent=2)}

RSS Items to evaluate:
{json.dumps(unseen_items, ensure_ascii=False, indent=2)}
"""

        response = self._generate_with_retry(
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=WebSearchFindingBatch,
                temperature=0.1,
            ),
        )

        parsed = WebSearchFindingBatch.model_validate_json(response.text)
        findings = [
            f
            for f in parsed.findings
            if f.confidence >= MIN_CONFIDENCE_THRESHOLD and f.url.startswith("http")
        ]
        return (findings, evaluated_keys)


def _extract_json_array(text: str) -> Optional[str]:
    if not text:
        return None
    fenced = re.search(r"```(?:json)?\s*(\[.*?\])\s*```", text, re.DOTALL)
    if fenced:
        return fenced.group(1)
    start = text.find("[")
    end = text.rfind("]")
    if start != -1 and end != -1 and end > start:
        return text[start : end + 1]
    return None
