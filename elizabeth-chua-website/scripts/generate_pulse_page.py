#!/usr/bin/env python3
"""
Generates one static Market Pulse archive page per week and keeps the
archive index + homepage manifest in sync. Run by the weekly Cowork
automation after it drafts the digest (and, ideally, after Elizabeth
has approved it).

USAGE
  python3 scripts/generate_pulse_page.py path/to/week.json

INPUT (week.json) — one file per run, shaped like:
{
  "date_iso": "2026-08-10",
  "title": "Singapore HDB Resale Prices Hold Steady — Week of Aug 10",
  "meta_description": "This week: HDB resale prices, new launch take-up, "
                       "ABSD policy notes, and mortgage rate movement for "
                       "Singapore upgraders.",
  "items": [
    {"tag": "HDB Resale", "headline": "Resale prices", "body": "..."},
    {"tag": "Private Property", "headline": "New launches", "body": "..."},
    {"tag": "Policy", "headline": "Cooling measures & policy", "body": "..."},
    {"tag": "Rates", "headline": "Mortgage & interest rates", "body": "..."}
  ]
}

Run this from the repo root. It writes:
  - pulse/<date_iso>.html          (the new week's page)
  - pulse-manifest.json            (updated, newest first — homepage reads this)
  - pulse/index.html               (regenerated full archive listing)
It also backfills prev/next links on the two neighbouring pages so the
whole archive stays cross-linked (good for both SEO and navigation).
"""
import json, sys, re, html
from pathlib import Path
from datetime import datetime

ROOT = Path(__file__).resolve().parent.parent
PULSE_DIR = ROOT / "pulse"
MANIFEST = ROOT / "pulse-manifest.json"
TEMPLATE = PULSE_DIR / "_template.html"


def esc(s):
    return html.escape(s or "", quote=False)


def slugify(date_iso):
    return date_iso  # dates are already good slugs: 2026-08-10


def load_manifest():
    if MANIFEST.exists():
        return json.loads(MANIFEST.read_text())
    return []


def save_manifest(weeks):
    weeks_sorted = sorted(weeks, key=lambda w: w["date_iso"], reverse=True)
    MANIFEST.write_text(json.dumps(weeks_sorted, indent=2))
    return weeks_sorted


def build_items_html(items):
    blocks = []
    for it in items:
        blocks.append(
            '<div class="item">'
            f'<span class="tag">{esc(it.get("tag",""))}</span>'
            f'<h2>{esc(it.get("headline",""))}</h2>'
            f'<p>{esc(it.get("body",""))}</p>'
            "</div>"
        )
    return "\n".join(blocks)


def render_page(week, prev_week, next_week):
    tpl = TEMPLATE.read_text()
    date_obj = datetime.strptime(week["date_iso"], "%Y-%m-%d")
    display_date = date_obj.strftime("%d %B %Y")

    prev_link = (
        f'← <a href="/pulse/{prev_week["slug"]}.html">{esc(prev_week["title"])}</a>'
        if prev_week else ""
    )
    next_link = (
        f'<a href="/pulse/{next_week["slug"]}.html">{esc(next_week["title"])}</a> →'
        if next_week else ""
    )

    out = (
        tpl.replace("{{TITLE}}", esc(week["title"]))
           .replace("{{META_DESC}}", esc(week["meta_description"]))
           .replace("{{SLUG}}", week["slug"])
           .replace("{{DATE_ISO}}", week["date_iso"])
           .replace("{{DATE}}", display_date)
           .replace("{{ITEMS_HTML}}", build_items_html(week["items"]))
           .replace("{{PREV_LINK}}", prev_link)
           .replace("{{NEXT_LINK}}", next_link)
           .replace("{{YEAR}}", str(date_obj.year))
    )
    (PULSE_DIR / f'{week["slug"]}.html').write_text(out)


def render_archive_index(weeks):
    rows = "\n".join(
        f'<a class="week-row" href="/pulse/{w["slug"]}.html">'
        f'<span class="w-date">{datetime.strptime(w["date_iso"],"%Y-%m-%d").strftime("%d %b %Y")}</span>'
        f'<span class="w-title">{esc(w["title"])}</span></a>'
        for w in weeks
    )
    html_out = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Singapore Market Pulse Archive | Elizabeth Chua</title>
<meta name="description" content="Weekly Singapore residential property digest — HDB resale, new launches, policy, and mortgage rates, archived week by week.">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;600&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  *{{box-sizing:border-box; margin:0; padding:0;}}
  body{{background:#F6F1E7; color:#1F2A28; font-family:'IBM Plex Sans',sans-serif;}}
  .wrap{{max-width:760px; margin:0 auto; padding:48px 24px 80px;}}
  h1{{font-family:'Fraunces',serif; font-weight:500; font-size:clamp(28px,4vw,38px); margin-bottom:8px;}}
  header.top{{border-bottom:1px solid #DDD0B4; margin-bottom:32px; padding-bottom:16px; display:flex; justify-content:space-between; font-size:14px;}}
  header.top a{{font-family:'Fraunces',serif; font-size:17px; color:#1F2A28; text-decoration:none;}}
  p.lede{{color:#3B4442; margin-bottom:34px; max-width:56ch;}}
  .week-row{{display:flex; gap:20px; padding:16px 0; border-top:1px solid #DDD0B4; text-decoration:none; color:#1F2A28;}}
  .week-row:hover .w-title{{color:#9C3B2C;}}
  .w-date{{font-family:'IBM Plex Mono',monospace; font-size:12.5px; color:#6A756F; flex-shrink:0; width:100px;}}
  .w-title{{font-size:15px;}}
</style></head>
<body><div class="wrap">
  <header class="top"><a href="/">Elizabeth Chua</a><a href="/">← Back to site</a></header>
  <h1>Singapore Market Pulse — full archive</h1>
  <p class="lede">Every weekly digest, in one place. HDB resale, new launches, policy, and mortgage rates — compiled and reviewed by Elizabeth every Monday.</p>
  {rows}
</div></body></html>"""
    (PULSE_DIR / "index.html").write_text(html_out)


def main():
    if len(sys.argv) != 2:
        print("Usage: generate_pulse_page.py path/to/week.json")
        sys.exit(1)

    week_input = json.loads(Path(sys.argv[1]).read_text())
    week = {
        "slug": slugify(week_input["date_iso"]),
        "date_iso": week_input["date_iso"],
        "title": week_input["title"],
        "meta_description": week_input["meta_description"],
        "items": week_input["items"],
    }

    weeks = load_manifest()
    weeks = [w for w in weeks if w["date_iso"] != week["date_iso"]]  # replace if rerun same week
    weeks.append({
        "slug": week["slug"], "date_iso": week["date_iso"],
        "title": week["title"], "summary": week["meta_description"],
    })
    weeks_sorted = save_manifest(weeks)

    idx = next(i for i, w in enumerate(weeks_sorted) if w["date_iso"] == week["date_iso"])
    prev_week = weeks_sorted[idx + 1] if idx + 1 < len(weeks_sorted) else None  # older
    next_week = weeks_sorted[idx - 1] if idx - 1 >= 0 else None                # newer

    render_page(week, prev_week, next_week)

    # Re-render neighbour pages so their prev/next links pick up this new week too
    for neighbour, is_prev in [(prev_week, True), (next_week, False)]:
        if not neighbour:
            continue
        nb_json = PULSE_DIR / f'{neighbour["slug"]}.source.json'
        if nb_json.exists():
            nb_week = json.loads(nb_json.read_text())
            nb_idx = next(i for i, w in enumerate(weeks_sorted) if w["date_iso"] == neighbour["date_iso"])
            nb_prev = weeks_sorted[nb_idx + 1] if nb_idx + 1 < len(weeks_sorted) else None
            nb_next = weeks_sorted[nb_idx - 1] if nb_idx - 1 >= 0 else None
            render_page(nb_week, nb_prev, nb_next)

    # Keep a source copy so this week can be used as a "neighbour" later
    (PULSE_DIR / f'{week["slug"]}.source.json').write_text(json.dumps(week, indent=2))

    render_archive_index(weeks_sorted)
    print(f'Published pulse/{week["slug"]}.html — {len(weeks_sorted)} week(s) in the archive.')


if __name__ == "__main__":
    main()
