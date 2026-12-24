"""Unit tests for the Colombia iGaming, Landbased & Lottery Regulatory Monitor."""

from pathlib import Path
from unittest.mock import patch

from monitor.ai_filter import CandidateVerdict, _extract_json_array, matches_colombia_gaming_keywords
from monitor.cli import _detect_health_warnings, load_sources, run_monitor
from monitor.extractor import canonicalize_url, extract_items
from monitor.fetcher import FetchResult
from monitor.models import RunRecord, SourceConfig, VerifiedUpdate
from monitor.state import StateStore


SAMPLE_COLJUEGOS_HTML = """
<html>
  <body>
    <header><nav><a href="/inicio">Inicio</a><a href="/contacto">Contacto</a></nav></header>
    <main id="content">
      <h1>Normatividad Coljuegos</h1>
      <ul>
        <li>
          <a href="/documentos/resolucion-20260006744.pdf?utm_source=portal">
            Resolución 20260006744 - Etapa II Confiabilidad MET
          </a>
          <span>15/12/2026</span>
        </li>
      </ul>
    </main>
    <footer><a href="/privacidad">Privacidad</a></footer>
  </body>
</html>
"""


def test_sources_yaml_loads_all_configured_sources():
    sources = load_sources()
    assert len(sources) == 12
    daily = [s for s in sources if s.schedule == "daily"]
    weekly = [s for s in sources if s.schedule == "weekly"]
    assert len(daily) == 5
    assert len(weekly) == 7


def test_colombia_keyword_prefilter():
    assert matches_colombia_gaming_keywords("Coljuegos propone aplazar Etapa II de confiabilidad MET") is True
    assert matches_colombia_gaming_keywords("Acuerdo 905 CNJSA sobre juego responsable y SARLAFT") is True
    assert matches_colombia_gaming_keywords("Decreto 1942 reducción Presupuesto General de la Nación") is False


def test_canonicalize_url_strips_volatile_params():
    url = canonicalize_url(
        "documentos/normatividad?id=12&utm_source=mail&ts=999#top",
        "https://www.coljuegos.gov.co/",
    )
    assert url == "https://www.coljuegos.gov.co/documentos/normatividad?id=12"


def test_extract_portal_items():
    src = SourceConfig(
        id="coljuegos_test",
        name="Coljuegos Test",
        jurisdiction="National · Coljuegos",
        agency="Coljuegos",
        schedule="daily",
        type="portal",
        url="https://www.coljuegos.gov.co/documentos/200307/normatividad/",
        content_selectors=["#content"],
    )
    items = extract_items(SAMPLE_COLJUEGOS_HTML, src)
    assert len(items) == 1
    assert items[0].date_hint == "15/12/2026"
    assert "utm_source" not in items[0].url


def test_email_notifier_unified_subject_and_pii_redaction(monkeypatch):
    from monitor.notifier import build_email_message, send_email_digest

    sent, msg = send_email_digest([], schedule="all")
    assert sent is False

    sample = VerifiedUpdate(
        id="u1",
        detected_at="2026-12-23T13:00:00+00:00",
        source_id="coljuegos_normatividad",
        source_name="Coljuegos — Normatividad Repository",
        jurisdiction="National · Coljuegos",
        agency="Coljuegos",
        schedule="daily",
        category="Proyecto / Draft",
        doc_number="Proyecto Resolución MET Etapa II",
        title="Postponement of MET Stage II Reliability Deadlines",
        url="https://www.coljuegos.gov.co/documentos/200307/normatividad/",
        impact_level="high",
        confidence=0.96,
        summary_en="Extends Stage II MET reliability deadline to August 1, 2027.",
        summary_es="Propone aplazar la Etapa II de confiabilidad MET hasta el 1 de agosto de 2027.",
        deadlines_en="August 1, 2027 (Stage II) / July 31, 2027 (Inventory)",
        key_takeaways_en=["Extends MET Stage II to Aug 1, 2027", "SCLM+ connectivity remains mandatory"],
        pdf_parsed=True,
        reason="Official Coljuegos draft resolution.",
        item_key="link:https://www.coljuegos.gov.co/draft-met",
    )
    email_msg = build_email_message(
        [sample],
        schedule="all",
        sender="alerts@gmail.com",
        recipients=["compliance@company.com"],
        dashboard_url="https://iukekitem.github.io/Colombia-Regulatory-Monitor-Dashboard/",
    )
    assert "[Regulatory Radar] [HIGH IMPACT · 1] 1 New Colombia Gaming & Lottery" in email_msg["Subject"]
    html_body = email_msg.get_body(preferencelist=("html",)).get_content()
    assert "August 1, 2027" in html_body
    assert "PDF Verified" in html_body

    monkeypatch.setenv("SMTP_USERNAME", "alerts@gmail.com")
    monkeypatch.setenv("SMTP_PASSWORD", "app-pass-1234")
    monkeypatch.setenv("ALERT_EMAIL_TO", "compliance@company.com")
    with patch("monitor.notifier.smtplib.SMTP") as mock_smtp:
        ok, status_msg = send_email_digest([sample], schedule="all")
        assert ok is True
        assert "1 recipient(s)" in status_msg
        assert "compliance@company.com" not in status_msg
        assert mock_smtp.return_value.__enter__.return_value.send_message.called


def test_rss_and_health_warnings(tmp_path: Path):
    store = StateStore(tmp_path)
    u = VerifiedUpdate(
        id="c1",
        detected_at="2026-12-23T13:00:00+00:00",
        source_id="coljuegos_normatividad",
        source_name="Coljuegos",
        jurisdiction="National · Coljuegos",
        agency="Coljuegos",
        schedule="daily",
        category="Proyecto / Draft",
        doc_number="Acuerdo 3 Baloto",
        title="Draft Agreement — Baloto Regulation",
        url="https://www.coljuegos.gov.co/loader.php?lServicio=Tools2&lTipo=descargas&lFuncion=descargar&idFile=311969&id_comunidad=portal",
        impact_level="medium",
        confidence=0.95,
        summary_en="Draft modification to Baloto game regulation.",
        summary_es="Proyecto de modificación al Reglamento de Baloto.",
        reason="Official draft agreement.",
        item_key="link:baloto-draft",
    )
    assert store.add_verified_update(u) is True
    assert store.add_verified_update(u) is False
    store.save()
    feed_xml = (tmp_path.parent / "feed.xml").read_text(encoding="utf-8")
    assert '<rss version="2.0">' in feed_xml
    assert "Baloto" in feed_xml

    stalled = RunRecord(
        run_id="r1",
        started_at="2026-12-23T13:00:00+00:00",
        finished_at="2026-12-23T13:01:00+00:00",
        schedule="all",
        sources_checked=12,
        sources_ok=9,
        sources_failed=3,
        candidates_found=4,
        noise_filtered_out=0,
        verified_updates=0,
    )
    reasons = _detect_health_warnings(stalled, [{"baseline_mode": False, "candidates_found": 4, "verified_updates": 0, "noise_filtered_out": 0}])
    assert len(reasons) == 2
