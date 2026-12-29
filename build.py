#!/usr/bin/env python3
"""Build the public static site from public Markdown content.

Requires: Python packages (markdown) available on PYTHONPATH, e.g.
  python3 -m pip install --target /tmp/site-build-deps markdown
  PYTHONPATH=/tmp/site-build-deps python3 scripts/build.py

Generates static HTML directly into the repository root for GitHub Pages.
No analytics, no external scripts. Every page is noindex.
"""
from __future__ import annotations

import html
import os
import sys
from pathlib import Path

try:
    import markdown
except ImportError:
    sys.path.insert(0, "/tmp/site-build-deps")
    import markdown

ROOT = Path(__file__).resolve().parent
CONTENT = ROOT / "content"
SITE_TITLE = "Seed → Series A"
SNAPSHOT = "Snapshot: 29 December 2026. Public sources only; no internal Maple information."

NAV = [
    ("home", "/", "Seed → Series A"),
    ("trust", "/trust-pack/", "Trust Pack"),
    ("battlecards", "/battlecards/", "Battlecards"),
    ("notes", "/notes-and-sources/", "Notes & Sources"),
    ("about", "/about/", "About"),
]

PAGES = [
    dict(
        key="home",
        source="seed-to-series-a.md",
        out="index.html",
        title="Seed → Series A",
        description="Unlisted public-source working brief on enterprise trust and commercial paths for private AI.",
        body_class="home",
        widget=True,
    ),
    dict(
        key="trust",
        source="trust-pack.md",
        out="trust-pack/index.html",
        title="Enterprise Trust Pack — Seed → Series A",
        description="Public-source enterprise trust snapshot, questionnaire and readiness stages for Maple.",
        body_class="page-trust",
    ),
    dict(
        key="battlecards",
        source="battlecards.md",
        out="battlecards/index.html",
        title="Competitor Battlecards — Seed → Series A",
        description="Below, at and above Maple: private AI competitors, proof walkthrough and enterprise pricing benchmark.",
        body_class="page-battlecards",
    ),
    dict(
        key="notes",
        source="notes-and-sources.md",
        out="notes-and-sources/index.html",
        title="Notes and Sources — Seed → Series A",
        description="Method, detailed benchmarks, source notes and assumptions behind Seed → Series A.",
        body_class="page-notes",
    ),
    dict(
        key="about",
        source="about.md",
        out="about/index.html",
        title="About · Seed → Series A",
        description="About Chris Ritter and how this public-source analysis was built.",
        body_class="page-about",
    ),
]

WIDGET_HTML = r"""
<section class="explorer" id="explorer" aria-labelledby="explorer-title">
  <div class="explorer-head">
    <p class="eyebrow">Scenario explorer</p>
    <h3 id="explorer-title">What story are you testing?</h3>
    <p class="small">Change the priority lens, target window, revenue mix and readiness stage. The priority changes the recommendation and warnings, never the arithmetic. Nothing is sent anywhere; no analytics.</p>
  </div>
  <div class="priority-grid" role="group" aria-label="Priority lens">
    <button type="button" class="priority-card" data-priority="speed" aria-pressed="false">
      <strong>Speed</strong><span>Team + API-led; fastest credible revenue path.</span>
    </button>
    <button type="button" class="priority-card" data-priority="arr" aria-pressed="false">
      <strong>ARR</strong><span>Highest near-term revenue across channels; hybrid bridge.</span>
    </button>
    <button type="button" class="priority-card" data-priority="enterprise" aria-pressed="false">
      <strong>Enterprise proof</strong><span>Paid design partners + controls; slower, stronger diligence story.</span>
    </button>
  </div>
  <div class="explorer-grid">
    <label class="field">Target window
      <select id="target-window">
        <option value="h1_2027">H1 2027 · 3–9 mo from first sale</option>
        <option value="h2_2027" selected>H2 2027 · 9–15 mo from first sale</option>
        <option value="h1_2028">H1 2028 · 15–21 mo from first sale</option>
        <option value="h2_2028">H2 2028 · 21–27 mo from first sale</option>
      </select>
    </label>
    <label class="field">ARR target <output id="arr-output">$2.5M</output>
      <input id="arr-target" type="range" min="0.5" max="10" step="0.5" value="2.5" aria-label="ARR target in millions" />
      <span class="small">$0.5M–$10M; presets $1M / $2.5M / $5M</span>
    </label>
    <label class="field">Readiness stage
      <select id="readiness">
        <option value="today">Today</option>
        <option value="foundation">Trust foundation</option>
        <option value="controls" selected>Enterprise controls</option>
        <option value="audited">Audited — SOC 2 Type II (Type I optional interim)</option>
      </select>
    </label>
    <label class="field">Current ARR (optional)
      <input id="current-arr" type="number" min="0" step="1000" placeholder="e.g. 600000" inputmode="numeric" />
      <span class="small">Only used to calculate implied YoY growth.</span>
    </label>
  </div>
  <fieldset class="mix-grid">
    <legend>Revenue mix (%) — normalized automatically</legend>
    <label>Consumer <input id="mix-consumer" type="number" min="0" max="100" step="1" value="35" /></label>
    <label>Team <input id="mix-team" type="number" min="0" max="100" step="1" value="25" /></label>
    <label>API <input id="mix-api" type="number" min="0" max="100" step="1" value="15" /></label>
    <label>Enterprise <input id="mix-enterprise" type="number" min="0" max="100" step="1" value="25" /></label>
    <span id="mix-total" class="small" aria-live="polite"></span>
  </fieldset>
  <div id="explorer-output" class="explorer-output" aria-live="polite"></div>
  <noscript><p class="small"><strong>JavaScript is off.</strong> The static preset tables below contain the same scenario examples and remain fully readable.</p></noscript>
</section>
"""


def render_markdown(text: str) -> str:
    md = markdown.Markdown(
        extensions=["tables", "sane_lists", "toc"],
        extension_configs={"toc": {"permalink": False}},
    )
    html_out = md.convert(text)
    html_out = html_out.replace("<table>", "<div class=\"table-wrap\"><table>").replace("</table>", "</table></div>")
    return html_out


def page_html(page: dict, body_html: str) -> str:
    nav_items = []
    for key, href, label in NAV:
        current = ' aria-current="page"' if key == page["key"] else ""
        nav_items.append(f'<a href="{href}"{current}>{html.escape(label)}</a>')
    nav = "".join(nav_items)
    title = html.escape(page["title"])
    desc = html.escape(page["description"])
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow, noarchive" />
  <meta name="description" content="{desc}" />
  <meta name="theme-color" content="#f7f7f9" />
  <title>{title}</title>
  <link rel="stylesheet" href="/assets/style.css" />
</head>
<body class="{page['body_class']}">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="site-flag">Unlisted, noindex working brief · happy to take offline anytime</div>
  <header class="site-header">
    <div class="header-inner">
      <a class="wordmark" href="/" aria-label="Seed to Series A home">Seed <span aria-hidden="true">→</span> Series A</a>
      <nav aria-label="Primary navigation">{nav}</nav>
    </div>
  </header>
  <main id="main" class="page">
    {body_html}
  </main>
  <footer class="site-footer">
    <div class="footer-inner">
      <span>{html.escape(SNAPSHOT)}</span>
      <span class="footer-links"><a href="/">Home</a> · <a href="/trust-pack/">Trust Pack</a> · <a href="/battlecards/">Battlecards</a> · <a href="/notes-and-sources/">Notes &amp; Sources</a> · <a href="/about/">About</a></span>
    </div>
  </footer>
  {('<script src="/assets/explorer.js" defer></script>' if page.get('widget') else '')}
</body>
</html>
"""


def main() -> None:
    for page in PAGES:
        source = CONTENT / page["source"]
        text = source.read_text(encoding="utf-8")
        body = render_markdown(text)
        if page.get("widget"):
            marker = "The explorer starts with the story question above"
            idx = body.find(marker)
            if idx == -1:
                raise RuntimeError("Explorer marker paragraph not found in home markdown")
            p_end = body.find("</p>", idx)
            if p_end == -1:
                raise RuntimeError("Explorer marker paragraph end not found")
            insert_at = p_end + len("</p>")
            body = body[:insert_at] + "\n" + WIDGET_HTML + "\n" + body[insert_at:]
        out = ROOT / page["out"]
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page_html(page, body), encoding="utf-8")
        print("wrote", out.relative_to(ROOT))

    # Simple 404
    notfound = """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow, noarchive"><title>Not found — Seed → Series A</title><link rel="stylesheet" href="/assets/style.css"></head><body><header class="site-header"><div class="header-inner"><a class="wordmark" href="/">Seed → Series A</a></div></header><main class="page"><h1>Not found</h1><p>That page does not exist. <a href="/">Return to Seed → Series A</a>.</p></main><footer class="site-footer"><div class="footer-inner"><span>Snapshot: 29 December 2026. Public sources only; no internal Maple information.</span></div></footer></body></html>"""
    (ROOT / "404.html").write_text(notfound, encoding="utf-8")
    print("wrote 404.html")


if __name__ == "__main__":
    main()
