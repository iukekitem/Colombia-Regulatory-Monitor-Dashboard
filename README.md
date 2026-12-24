# Colombia iGaming, Landbased & Lottery Regulatory Radar

[![Live Dashboard](https://img.shields.io/badge/Live%20Dashboard-GitHub%20Pages-003893?style=for-the-badge&logo=githubpages&logoColor=white)](https://iukekitem.github.io/Colombia-Regulatory-Monitor-Dashboard/)
[![Python 3.12+](https://img.shields.io/badge/Python-3.12+-FCD116?style=for-the-badge&logo=python&logoColor=003893)](https://www.python.org/)
[![Gemini AI](https://img.shields.io/badge/AI%20Filter-Gemini%20Flash-CE1126?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Cost: $0/mo](https://img.shields.io/badge/Infrastructure-$0%20Serverless-059669?style=for-the-badge)](#quickstart--zero-it-deployment)

Automated, zero-IT regulatory intelligence platform monitoring **12 Colombian gaming, landbased (MET / SCLM+), iGaming, AML/CFT (UIAF), and territorial lottery (CNJSA)** sources daily at **08:23 COT (13:23 UTC)**—with PDF ordinance parsing, bilingual (**EN | ES**) compliance summaries, Compliance Deadlines & Key Takeaways, unified **`[Regulatory Radar]`** grouped email digests, and an auto-generated **RSS 2.0 feed (`feed.xml`)** for Copilot / Power Automate / Microsoft Teams.

> **Live Dashboard:** https://iukekitem.github.io/Colombia-Regulatory-Monitor-Dashboard/
> **Live RSS Feed:** https://iukekitem.github.io/Colombia-Regulatory-Monitor-Dashboard/feed.xml

## Monitored Colombian Sources (12)

- **Core Gaming Regulators:** Coljuegos Normatividad Repository, Coljuegos Normatividad Index, Coljuegos Resolutions Repository, Coljuegos Official News, and CNJSA Disposiciones Generales (Territorial Lotteries, Chance, Raspa & Listo).
- **Ministry, AML/CFT & Gazettes:** Ministerio de Hacienda (Decretos), UIAF CNJSA Reporting Sector, UIAF Normativa General, Imprenta Nacional (Diario Oficial), SUIN-Juriscol, Función Pública (Gestor Normativo), plus a dedicated Google News RSS + Gemini sweep covering Coljuegos, CNJSA, MundoVideo, and Yogonet.

## Quickstart & Zero-IT Deployment

1. In GitHub **Settings → Secrets and variables → Actions**, add:
   - `GEMINI_API_KEY` — Free Google AI Studio key
   - `SMTP_USERNAME` & `SMTP_PASSWORD` — Gmail address + 16-char Google App Password
   - `ALERT_EMAIL_TO` — Comma-separated recipient emails
   - `DASHBOARD_URL` — `https://iukekitem.github.io/Colombia-Regulatory-Monitor-Dashboard/`
2. GitHub Pages is deployed from `main` → `/docs`.
3. Trigger **`send_latest_email`** or **`test_email`** anytime under **Actions → Daily Colombia Regulatory Screen → Run workflow**.
