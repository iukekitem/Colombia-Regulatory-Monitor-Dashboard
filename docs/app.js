(() => {
  const I18N = {
    en: {
      appTitle: "Colombia iGaming, Landbased & Lottery Regulatory Radar",
      appSubtitle: "Automated Daily Coljuegos, CNJSA, UIAF & Diario Oficial Monitor (08:23 COT)",
      refreshBtn: "Refresh Data",
      kpiUpdates: "Verified Updates",
      kpiHealth: "Sources Healthy",
      kpiNoise: "False Positives Blocked",
      kpiNoiseMeta: "Filtered by 3-layer AI gate",
      kpiLastRun: "Last Automated Run",
      kpiHoursSaved: "Est. Time Saved",
      hoursSavedMeta: (runs, dailyHrs) => `${runs} run(s) · ~${dailyHrs} hrs/day + 45m/PDF`,
      hoursUnit: "hrs",
      minsUnit: "min",
      tabUpdates: "Verified Updates",
      tabSources: "Monitored Sources",
      tabRuns: "Run Audit Log",
      searchPlaceholder: "Search Coljuegos, CNJSA, MET, Baloto, Acuerdo, or keyword…",
      optAllJurisdictions: "All Agencies / Scopes",
      optAllLevels: "All Channels (Daily)",
      optAllSources: "All Sources (Daily 08:23 COT)",
      optCoreDaily: "Core Regulators (Coljuegos / CNJSA)",
      optGazettesDaily: "MinHacienda, UIAF, Gazettes & News",
      optAllImpact: "All Impact Levels",
      optHighImpact: "High Impact",
      optMedImpact: "Medium Impact",
      optInfoImpact: "Info",
      optAllStatus: "All Statuses",
      statusOk: "Healthy",
      statusWarning: "Warning / Fallback",
      statusError: "Error",
      statusPending: "Pending",
      fallbackTitle: "Automatic Google News RSS + Gemini Fallback for Restricted Portals",
      fallbackDesc:
        "Some Colombian government portals (such as UIAF Normativa or Función Pública) may restrict automated cloud requests or render via JavaScript. Whenever direct extraction is unavailable, this monitor automatically runs a targeted Google News RSS + Gemini AI sweep for that agency—alongside our dedicated Coljuegos/CNJSA/MundoVideo/Yogonet sweep—ensuring continuous coverage.",
      colStatus: "Status",
      colSource: "Source",
      colJurisdiction: "Scope",
      colSchedule: "Channel",
      colTracked: "Tracked",
      colLastChecked: "Last Checked (COT)",
      colLink: "Link",
      colFinished: "Finished (COT)",
      colRunSchedule: "Scope",
      colMode: "Mode",
      colSourcesOk: "Sources OK / Total",
      colCandidates: "Candidates",
      colNoiseBlocked: "Noise Blocked",
      colVerifiedUpdates: "Verified Updates",
      footerText: "Automated Colombia Regulatory Monitoring · Powered by GitHub Actions + Gemini AI Filter",
      footerCredit: "Developed by Joao Victor",
      never: "Never",
      notYetRun: "Not yet run",
      runToInit: "Run workflow to initialize",
      noHighImpact: "No high-impact alerts yet",
      highImpactCount: (n) => `${n} high-impact item(s)`,
      sourcesNeedAttention: (n) => `${n} source(s) using fallback / attention`,
      allPortalsReachable: "All active portals reachable",
      scopeLabel: (s, isBase) => `Scope: ${s}${isBase ? " (baseline)" : ""}`,
      emptyTitle: "No verified regulatory updates matching your filters",
      emptyBody:
        "Only AI-verified Coljuegos, CNJSA, MinHacienda, UIAF, and Diario Oficial updates relevant to Colombian gaming and lotteries appear here.",
      impactBadge: (lvl) =>
        ({ high: "HIGH IMPACT", medium: "MEDIUM IMPACT", info: "INFO" }[lvl] || "MEDIUM IMPACT"),
      detectedPrefix: "Detected",
      confidenceLabel: "Confidence",
      openOfficial: "Open Official Source →",
      openLink: "Open ↗",
      dailyCore: "Daily · Core Regulators",
      dailyGazettes: "Daily · Gazettes & AML",
      aiSearchTag: " (News RSS + AI)",
      docsTag: " (Docs)",
      modeBaseline: "Baseline",
      modeLive: "Live Monitor",
      noRunsYet: "No runs recorded yet.",
      pdfVerified: "PDF Verified",
      deadlineLabel: "Compliance Deadline:",
      takeawaysLabel: "Key Takeaways:",
    },
    es: {
      appTitle: "Radar Regulatorio de Juegos Online, Localizados y Loterías — Colombia",
      appSubtitle: "Monitor Diario Automatizado de Coljuegos, CNJSA, UIAF y Diario Oficial (08:23 COT)",
      refreshBtn: "Actualizar Datos",
      kpiUpdates: "Actualizaciones Verificadas",
      kpiHealth: "Fuentes Saludables",
      kpiNoise: "Falsos Positivos Bloqueados",
      kpiNoiseMeta: "Filtrados por IA en 3 capas",
      kpiLastRun: "Última Ejecución",
      kpiHoursSaved: "Tiempo Ahorrado Est.",
      hoursSavedMeta: (runs, dailyHrs) => `${runs} ejecución(es) · ~${dailyHrs} h/día + 45m/PDF`,
      hoursUnit: "h",
      minsUnit: "min",
      tabUpdates: "Actualizaciones Verificadas",
      tabSources: "Fuentes Monitoreadas",
      tabRuns: "Historial de Ejecuciones",
      searchPlaceholder: "Buscar Coljuegos, CNJSA, MET, Baloto, Acuerdo o palabra clave…",
      optAllJurisdictions: "Todas las Entidades / Ámbitos",
      optAllLevels: "Todos los Canales (Diario)",
      optAllSources: "Todas las Fuentes (Diario 08:23 COT)",
      optCoreDaily: "Reguladores Principales (Coljuegos / CNJSA)",
      optGazettesDaily: "MinHacienda, UIAF, Diario Oficial y Noticias",
      optAllImpact: "Todos los Impactos",
      optHighImpact: "Alto Impacto",
      optMedImpact: "Impacto Medio",
      optInfoImpact: "Informativo",
      optAllStatus: "Todos los Estados",
      statusOk: "Saludable",
      statusWarning: "Aviso / Fallback",
      statusError: "Error",
      statusPending: "Pendiente",
      fallbackTitle: "Fallback Automático vía Google News RSS + Gemini para Portales Restringidos",
      fallbackDesc:
        "Algunos portales gubernamentales de Colombia (como UIAF Normativa o Función Pública) pueden restringir accesos automatizados o renderizar mediante JavaScript. Cuando el acceso directo no está disponible, el monitor ejecuta automáticamente una búsqueda en Google News RSS filtrada por Gemini AI para esa entidad, garantizando cobertura continua.",
      colStatus: "Estado",
      colSource: "Fuente",
      colJurisdiction: "Ámbito",
      colSchedule: "Canal",
      colTracked: "Ítems",
      colLastChecked: "Última Revisión (COT)",
      colLink: "Enlace",
      colFinished: "Finalizado (COT)",
      colRunSchedule: "Alcance",
      colMode: "Modo",
      colSourcesOk: "Fuentes OK / Total",
      colCandidates: "Candidatos",
      colNoiseBlocked: "Ruido Bloqueado",
      colVerifiedUpdates: "Actualizaciones Verificadas",
      footerText: "Monitoreo Regulatorio Automatizado de Colombia · GitHub Actions + Filtro IA Gemini",
      footerCredit: "Desarrollado por Joao Victor",
      never: "Nunca",
      notYetRun: "Aún no ejecutado",
      runToInit: "Ejecute el flujo para inicializar",
      noHighImpact: "Sin alertas de alto impacto aún",
      highImpactCount: (n) => `${n} alerta(s) de alto impacto`,
      sourcesNeedAttention: (n) => `${n} fuente(s) con fallback / atención`,
      allPortalsReachable: "Todos los portales activos accesibles",
      scopeLabel: (s, isBase) => `Alcance: ${s}${isBase ? " (línea base)" : ""}`,
      emptyTitle: "No hay actualizaciones regulatorias verificadas para estos filtros",
      emptyBody:
        "Solo aparecen aquí actualizaciones verificadas por IA de Coljuegos, CNJSA, MinHacienda, UIAF y Diario Oficial relevantes para juegos de suerte y azar en Colombia.",
      impactBadge: (lvl) =>
        ({ high: "ALTO IMPACTO", medium: "IMPACTO MEDIO", info: "INFORMATIVO" }[lvl] || "IMPACTO MEDIO"),
      detectedPrefix: "Detectado el",
      confidenceLabel: "Confianza",
      openOfficial: "Abrir Fuente Oficial →",
      openLink: "Abrir ↗",
      dailyCore: "Diario · Reguladores",
      dailyGazettes: "Diario · Diario Oficial y UIAF",
      aiSearchTag: " (RSS + IA)",
      docsTag: " (Docs)",
      modeBaseline: "Línea Base",
      modeLive: "Monitor Activo",
      noRunsYet: "Aún no hay ejecuciones registradas.",
      pdfVerified: "PDF Verificado",
      deadlineLabel: "Plazo / Vigencia:",
      takeawaysLabel: "Puntos Clave:",
    },
  };

  const state = {
    lang: "en",
    updates: [],
    sources: [],
    runs: [],
  };

  function t(key) {
    return I18N[state.lang][key] ?? I18N.en[key] ?? key;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang === "es" ? "es-CO" : "en";
    document.title = t("appTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });

    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.placeholder = t("searchPlaceholder");
  }

  function formatCOT(isoString) {
    if (!isoString) return t("never");
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    return new Intl.DateTimeFormat("es-CO", {
      timeZone: "America/Bogota",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(d);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  async function fetchJson(path, fallback) {
    try {
      const resp = await fetch(`${path}?v=${Date.now()}`);
      if (!resp.ok) return fallback;
      return await resp.json();
    } catch {
      return fallback;
    }
  }

  function renderAll() {
    applyStaticTranslations();
    populateJurisdictionFilter();
    renderKPIs();
    renderUpdates();
    renderSources();
    renderRuns();
  }

  async function loadAllData() {
    const [rawState, rawUpdates, rawRuns] = await Promise.all([
      fetchJson("data/state.json", { sources: {} }),
      fetchJson("data/updates.json", []),
      fetchJson("data/runs.json", []),
    ]);

    state.updates = Array.isArray(rawUpdates) ? rawUpdates : [];
    state.runs = Array.isArray(rawRuns) ? rawRuns : [];
    state.sources = Object.values(rawState.sources || {}).sort((a, b) => {
      if (a.schedule !== b.schedule) return a.schedule === "daily" ? -1 : 1;
      return (a.jurisdiction || "").localeCompare(b.jurisdiction || "");
    });

    renderAll();
  }

  function populateJurisdictionFilter() {
    const select = document.getElementById("filter-jurisdiction");
    const current = select.value;
    const jurisdictions = Array.from(
      new Set([
        ...state.sources.map((s) => s.jurisdiction),
        ...state.updates.map((u) => u.jurisdiction),
      ])
    )
      .filter(Boolean)
      .sort();

    select.innerHTML =
      `<option value="all">${escapeHtml(t("optAllJurisdictions"))}</option>` +
      jurisdictions.map((j) => `<option value="${escapeHtml(j)}">${escapeHtml(j)}</option>`).join("");
    if (jurisdictions.includes(current)) select.value = current;
  }

  function renderKPIs() {
    const highCount = state.updates.filter((u) => u.impact_level === "high").length;
    document.getElementById("kpi-updates").textContent = String(state.updates.length);
    document.getElementById("kpi-high-impact").textContent =
      highCount > 0 ? t("highImpactCount")(highCount) : t("noHighImpact");

    const okCount = state.sources.filter((s) => s.status === "ok").length;
    const attentionCount = state.sources.filter((s) => s.status === "error" || s.status === "warning").length;
    document.getElementById("kpi-health").textContent = `${okCount} / ${state.sources.length}`;
    document.getElementById("kpi-health-detail").textContent =
      attentionCount > 0 ? t("sourcesNeedAttention")(attentionCount) : t("allPortalsReachable");

    const totalNoise = state.runs.reduce((acc, r) => acc + (r.noise_filtered_out || 0), 0);
    document.getElementById("kpi-noise").textContent = String(totalNoise);

    const lastRun = state.runs[0];
    document.getElementById("kpi-last-run").textContent = lastRun ? formatCOT(lastRun.finished_at) : t("notYetRun");
    document.getElementById("kpi-last-schedule").textContent = lastRun
      ? t("scopeLabel")(lastRun.schedule, lastRun.baseline_mode)
      : t("runToInit");

    const totalMinutesSaved = state.runs.reduce(
      (acc, r) =>
        acc +
        (r.sources_checked || 0) * 5 +
        (r.noise_filtered_out || 0) * 2 +
        (r.verified_updates || 0) * 45,
      0
    );
    const dailyHrs = ((state.sources.length * 5) / 60).toFixed(1);
    const hoursEl = document.getElementById("kpi-hours-saved");
    const hoursMetaEl = document.getElementById("kpi-hours-meta");
    if (hoursEl && hoursMetaEl) {
      if (totalMinutesSaved < 60) {
        hoursEl.textContent = `${totalMinutesSaved} ${t("minsUnit")}`;
      } else {
        hoursEl.textContent = `${(totalMinutesSaved / 60).toFixed(1)} ${t("hoursUnit")}`;
      }
      hoursMetaEl.textContent = t("hoursSavedMeta")(state.runs.length, dailyHrs);
    }

    document.getElementById("badge-updates").textContent = String(state.updates.length);
    document.getElementById("badge-sources").textContent = String(state.sources.length);
    document.getElementById("badge-runs").textContent = String(state.runs.length);
  }

  function renderUpdates() {
    const q = document.getElementById("search-input").value.trim().toLowerCase();
    const jur = document.getElementById("filter-jurisdiction").value;
    const sched = document.getElementById("filter-schedule").value;
    const imp = document.getElementById("filter-impact").value;

    const filtered = state.updates.filter((u) => {
      if (jur !== "all" && u.jurisdiction !== jur) return false;
      if (sched !== "all" && u.schedule !== sched) return false;
      if (imp !== "all" && u.impact_level !== imp) return false;
      if (q) {
        const hay = `${u.title} ${u.jurisdiction} ${u.agency} ${u.doc_number || ""} ${u.summary_en} ${u.summary_es} ${u.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const container = document.getElementById("updates-list");
    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(t("emptyTitle"))}</h3>
          <p>${escapeHtml(t("emptyBody"))}</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map((u) => {
        const summary = state.lang === "es" ? u.summary_es || u.summary_en : u.summary_en || u.summary_es;
        const deadline = state.lang === "es" ? u.deadlines_es || u.deadlines_en : u.deadlines_en || u.deadlines_es;
        const takeaways =
          state.lang === "es"
            ? (u.key_takeaways_es && u.key_takeaways_es.length ? u.key_takeaways_es : u.key_takeaways_en) || []
            : (u.key_takeaways_en && u.key_takeaways_en.length ? u.key_takeaways_en : u.key_takeaways_es) || [];
        const impactText = t("impactBadge")(u.impact_level || "medium");
        const confPct = Math.round((u.confidence || 0) * 100);

        const calloutHtml =
          deadline || takeaways.length
            ? `
          <div class="card-callout">
            ${
              deadline
                ? `<div class="card-callout-deadline"><strong>${escapeHtml(t("deadlineLabel"))}</strong> ${escapeHtml(deadline)}</div>`
                : ""
            }
            ${
              takeaways.length
                ? `<div class="card-callout-takeaways"><strong>${escapeHtml(t("takeawaysLabel"))}</strong><ul>${takeaways
                    .map((item) => `<li>${escapeHtml(item)}</li>`)
                    .join("")}</ul></div>`
                : ""
            }
          </div>`
            : "";

        return `
        <article class="update-card">
          <div class="card-meta">
            <span class="badge badge-${escapeHtml(u.impact_level || "medium")}">${escapeHtml(impactText)}</span>
            <span class="badge badge-jurisdiction">${escapeHtml(u.jurisdiction)} · ${escapeHtml(u.agency)}</span>
            ${u.doc_number ? `<span class="badge badge-doc">${escapeHtml(u.doc_number)}</span>` : ""}
            <span class="badge badge-jurisdiction">${escapeHtml(u.category)}</span>
            ${u.pdf_parsed ? `<span class="badge badge-pdf">${escapeHtml(t("pdfVerified"))}</span>` : ""}
          </div>
          <h2 class="card-title">
            <a href="${escapeHtml(u.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(u.title)}</a>
          </h2>
          <p class="card-summary">${escapeHtml(summary)}</p>
          ${calloutHtml}
          <div class="card-footer">
            <span>${escapeHtml(t("detectedPrefix"))} ${escapeHtml(formatCOT(u.detected_at))} COT · ${escapeHtml(t("confidenceLabel"))} ${confPct}% · ${escapeHtml(u.source_name)}</span>
            <a class="link-btn" href="${escapeHtml(u.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openOfficial"))}</a>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderSources() {
    const sched = document.getElementById("source-schedule-filter").value;
    const statusFilter = document.getElementById("source-status-filter").value;

    const filtered = state.sources.filter((s) => {
      if (sched !== "all" && s.schedule !== sched) return false;
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      return true;
    });

    const statusLabels = {
      ok: t("statusOk"),
      warning: t("statusWarning"),
      error: t("statusError"),
      never_run: t("statusPending"),
    };

    const tbody = document.getElementById("sources-tbody");
    tbody.innerHTML = filtered
      .map((s) => {
        const label = statusLabels[s.status] || s.status;
        const scheduleLabel = s.schedule === "daily" ? t("dailyCore") : t("dailyGazettes");
        const typeTag =
          s.type === "web_search" ? t("aiSearchTag") : s.type === "docs" ? t("docsTag") : "";
        return `
        <tr>
          <td>
            <span class="status-dot status-${escapeHtml(s.status)}">${escapeHtml(label)}</span>
            ${s.error_message ? `<span class="source-error-note">${escapeHtml(s.error_message)}</span>` : ""}
          </td>
          <td><strong>${escapeHtml(s.name)}</strong><span style="color:var(--text-muted)">${escapeHtml(typeTag)}</span></td>
          <td>${escapeHtml(s.jurisdiction)}</td>
          <td>${escapeHtml(scheduleLabel)}</td>
          <td>${escapeHtml(s.items_tracked ?? 0)}</td>
          <td>${escapeHtml(formatCOT(s.last_checked))}</td>
          <td><a class="link-btn" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openLink"))}</a></td>
        </tr>
      `;
      })
      .join("");
  }

  function renderRuns() {
    const tbody = document.getElementById("runs-tbody");
    if (!state.runs.length) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:24px;">${escapeHtml(t("noRunsYet"))}</td></tr>`;
      return;
    }

    tbody.innerHTML = state.runs
      .map(
        (r) => `
      <tr>
        <td>${escapeHtml(formatCOT(r.finished_at))}</td>
        <td>${escapeHtml(r.schedule)}</td>
        <td>${r.baseline_mode ? escapeHtml(t("modeBaseline")) : escapeHtml(t("modeLive"))}</td>
        <td>${escapeHtml(r.sources_ok)} / ${escapeHtml(r.sources_checked)}</td>
        <td>${escapeHtml(r.candidates_found)}</td>
        <td>${escapeHtml(r.noise_filtered_out)}</td>
        <td><strong>${escapeHtml(r.verified_updates)}</strong></td>
      </tr>
    `
      )
      .join("");
  }

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((tEl) => {
        tEl.classList.remove("active");
        tEl.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(`panel-${btn.dataset.tab}`).classList.add("active");
    });
  });

  document.getElementById("lang-en").addEventListener("click", () => {
    state.lang = "en";
    document.getElementById("lang-en").classList.add("active");
    document.getElementById("lang-es").classList.remove("active");
    renderAll();
  });

  document.getElementById("lang-es").addEventListener("click", () => {
    state.lang = "es";
    document.getElementById("lang-es").classList.add("active");
    document.getElementById("lang-en").classList.remove("active");
    renderAll();
  });

  ["search-input", "filter-jurisdiction", "filter-schedule", "filter-impact"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderUpdates);
    document.getElementById(id).addEventListener("change", renderUpdates);
  });

  ["source-schedule-filter", "source-status-filter"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderSources);
  });

  document.getElementById("refresh-btn").addEventListener("click", loadAllData);

  loadAllData();
})();
