# Seed → Series A — public site

*Public repo root (`seriesapath`) for `https://seriesapath.xyz`. Self-contained; no internal process/research/notes.*

- **Title:** Seed → Series A
- **Domain:** `seriesapath.xyz` (`CNAME`; HTTPS enforced via GitHub Pages)
- **Repo:** `seriesapath`
- **Stack:** static HTML generated from Markdown by `build.py`; vanilla CSS/JS; GitHub Pages from `main` root; no analytics.
- **Pages (5):** Seed → Series A (home), Trust Pack, Battlecards, Notes & Sources, About.
- **Interactive:** scenario explorer on the home page (`assets/explorer.js`) with static preset tables as fallback.
- **Indexing:** every page has `<meta name="robots" content="noindex, nofollow, noarchive">`; `robots.txt` allows direct fetch; no sitemap or `/llms-full.txt`.
- **Style:** Maple public brand palette (`maple.ai/brand`), no Maple logo/wordmark; neutral, content-first layout.
- **Content:** public Markdown copies live in `content/`; source docs are edited in the project `application/` folder and copied here before rebuilding.
- **Build:** `PYTHONPATH=/tmp/site-build-deps python3 build.py` (needs Python `markdown`, e.g. `python3 -m pip install --target /tmp/site-build-deps markdown`).
- **Public/private:** public repo accepted for now; never commit `process/`, `research/`, prep notes or secrets. Can migrate private later.
