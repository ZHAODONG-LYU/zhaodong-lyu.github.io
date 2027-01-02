#!/usr/bin/env python3
"""
Sync an Immich album (default: 'Homepage Show') into the personal homepage gallery.
- Infers homepage Location category from:
  1. Direct Immich location album membership (or 'Homepage - <Category>' album prefix)
  2. Own EXIF GPS (landmark coordinates within 3.5 km, then city/state/country mapping)
  3. Same-day (+/- 0 day, local shooting date) Immich location album membership
  4. Existing non-'Unknown' theme in assets/js/script.js
  5. Fallback: 'Unknown'
- Converts .HEIC / .JPG / .PNG / .ARW (using Immich's demosaiced high-res preview for RAW)
  to privacy-stripped sRGB WebP assets under thumbs/ (<=900px) and webp/ (<=1920px).
- Updates photographyData in assets/js/script.js and keeps #year-filter / #theme-filter /
  #photo-count in index.html in sync.
"""

import argparse
import json
import math
import re
import subprocess
import sys
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PHOTO_DIR = ROOT / "assets" / "images" / "photography"
THUMB_DIR = PHOTO_DIR / "thumbs"
WEBP_DIR = PHOTO_DIR / "webp"
SCRIPT_JS = ROOT / "assets" / "js" / "script.js"
INDEX_HTML = ROOT / "index.html"

THUMB_MAX_EDGE = 900
THUMB_QUALITY = 78
FULL_MAX_EDGE = 1920
FULL_QUALITY = 82

RAW_EXTENSIONS = {".arw", ".dng", ".cr2", ".cr3", ".nef", ".raf", ".rw2"}

EXCLUDED_STEMS = {"9222"}

ALBUM_PRIORITY = [
    ("江苏南京林业大学", "Jiangsu"),
    ("南京紫金山", "Jiangsu"),
    ("江苏南京", "Jiangsu"),
    ("江苏苏州", "Jiangsu"),
    ("上海市滴水湖", "Shanghai"),
    ("上海市华夏公园", "Shanghai"),
    ("上海市共青森林公园", "Shanghai"),
    ("上海博物馆-埃及", "Shanghai"),
    ("上海博物馆埃及展", "Shanghai"),
    ("上海马勒别墅", "Shanghai"),
    ("上海市", "Shanghai"),
    ("上海", "Shanghai"),
    ("安徽铜陵", "Anhui"),
    ("安徽亳州", "Anhui"),
    ("三亚束宇豪求婚", "Hainan"),
    ("海南三亚", "Hainan"),
    ("山东潍坊", "Shandong"),
    ("河南三门峡", "Henan"),
    ("浙江嵊泗", "Zhejiang"),
    ("浙江杭州", "Zhejiang"),
    ("湖南长沙世界之窗", "Hunan"),
    ("本科毕业HNU", "Hunan"),
    ("湖南衡山", "Hunan"),
    ("广西桂林", "Guangxi"),
    ("2024ISCAS新加坡", "Singapore"),
    ("新加坡", "Singapore"),
]

MANUAL_STEM_CATEGORIES = {
    # Row 1: 苏州 (2), 潍坊 (2)
    "IMG_4135": "Jiangsu",
    "IMG_4195": "Jiangsu",
    "FP000634": "Shandong",
    "FP000646": "Shandong",
    # Row 2: 潍坊 (1), 三亚 (1), 南京 (2)
    "FP000655": "Shandong",
    "FP000540": "Hainan",
    "FP000551": "Jiangsu",
    "FP000577": "Jiangsu",
    # Row 3: 南京 (4)
    "FP000614": "Jiangsu",
    "FP000530": "Jiangsu",
    "IMG_2505": "Jiangsu",
    "IMG_2517": "Jiangsu",
    # Row 4: 南京 (1), 三门峡 (1), 南京 (2)
    "IMG_2518": "Jiangsu",
    "IMG_2255": "Henan",
    "FP000363": "Jiangsu",
    "FP000378": "Jiangsu",
    # Row 5: 南京 (4)
    "FP000166": "Jiangsu",
    "SDIM0018": "Jiangsu",
    "IMG_5498": "Jiangsu",
    "IMG_5378": "Jiangsu",
    # Rows 6-9: remaining 14 -> 上海
    "_SDI0689": "Shanghai",
    "DSC02600": "Shanghai",
    "DSC02613": "Shanghai",
    "DSC02621": "Shanghai",
    "DSC02628": "Shanghai",
    "DSC02655": "Shanghai",
    "IMG_3394": "Shanghai",
    "IMG_3395": "Shanghai",
    "IMG_3396": "Shanghai",
    "IMG_3381": "Shanghai",
    "DSC02254": "Shanghai",
    "DSC02239": "Shanghai",
    "DSC01606": "Shanghai",
    "DSC01607": "Shanghai",
}

ALBUM_TO_CATEGORY = dict(ALBUM_PRIORITY)
ALBUM_RANK = {name: idx for idx, (name, _) in enumerate(ALBUM_PRIORITY)}

LANDMARKS = [
    ("Shanghai", 30.898, 121.936, 3.5),
    ("Shanghai", 31.196, 121.653, 3.5),
    ("Shanghai", 31.319, 121.551, 3.5),
    ("Shanghai", 31.228, 121.475, 3.5),
    ("Shanghai", 31.220, 121.539, 3.5),
    ("Shanghai", 31.224, 121.455, 3.5),
    ("Jiangsu", 32.078, 118.813, 3.5),
]

CITY_KEYWORDS = [
    (("sanya", "haitang", "tiandu", "yacheng", "hainan"), "Hainan"),
    (("nanjing", "xiaolingwei", "suzhou", "jiangsu"), "Jiangsu"),
    (("singapore",), "Singapore"),
    (("bozhou", "tongling", "anhui"), "Anhui"),
    (("hangzhou", "shengsi", "zhejiang"), "Zhejiang"),
    (("changsha", "hengyang", "hengshan", "hunan"), "Hunan"),
    (("guilin", "guangxi"), "Guangxi"),
    (("weifang", "shandong"), "Shandong"),
    (("sanmenxia", "henan"), "Henan"),
    (("shanghai",), "Shanghai"),
    (("melbourne",), "Melbourne, Australia"),
]

# Ordered so longer/more specific names match first (e.g., Inner Mongolia, Shaanxi before Shanxi)
CN_PROVINCES = [
    "Inner Mongolia", "Heilongjiang", "Hong Kong",
    "Guangdong", "Chongqing", "Shandong", "Zhejiang", "Liaoning", "Shanghai", "Shaanxi",
    "Sichuan", "Jiangsu", "Jiangxi", "Tianjin", "Beijing", "Guizhou", "Guangxi", "Ningxia",
    "Qinghai", "Xinjiang", "Fujian", "Yunnan", "Hainan", "Shanxi", "Taiwan", "Anhui",
    "Gansu", "Hebei", "Henan", "Hubei", "Hunan", "Jilin", "Macau", "Tibet",
]


def normalize_province(theme: str) -> str:
    t = (theme or "").strip()
    if not t:
        return "Unknown"
    cleaned = re.sub(r"\b(province|municipality|city|sheng|shi)\b", "", t, flags=re.I)
    for prov in CN_PROVINCES:
        if re.search(rf"\b{re.escape(prov)}\b", cleaned, flags=re.I):
            return prov
    return t

def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def sql_literal(val: str) -> str:
    return "'" + val.replace("'", "''") + "'"


def psql_query(db_container: str, sql: str) -> list[str]:
    cmd = [
        "docker", "exec", db_container,
        "psql", "-U", "postgres", "-d", "immich",
        "-t", "-A", "-F", "\t", "-c", sql,
    ]
    out = subprocess.check_output(cmd, text=True)
    return [line for line in out.splitlines() if line]


def map_immich_path(path: str, immich_root: Path) -> Path | None:
    if not path:
        return None
    if path.startswith("/data/"):
        return immich_root / path[len("/data/"):]
    return Path(path)


def match_album_category(album_names: list[str]) -> str | None:
    for name in album_names:
        m = re.match(r"^Homepage\s*-\s*(.+)$", name.strip(), re.I)
        if m and m.group(1).strip():
            return m.group(1).strip()

    matches = [name for name in album_names if name in ALBUM_RANK]
    if not matches:
        return None
    best = min(matches, key=lambda n: ALBUM_RANK[n])
    return ALBUM_TO_CATEGORY[best]


def match_gps_category(lat_s: str, lon_s: str, city: str, state: str, country: str) -> str | None:
    if lat_s and lon_s:
        try:
            lat, lon = float(lat_s), float(lon_s)
            for cat, llat, llon, radius_km in LANDMARKS:
                if haversine_km(lat, lon, llat, llon) <= radius_km:
                    return cat
        except ValueError:
            pass

    blob = f"{city} {state} {country}".lower()
    for keys, cat in CITY_KEYWORDS:
        if any(k in blob for k in keys):
            return cat

    if country.strip().lower() == "china" and state.strip():
        norm = normalize_province(state)
        if norm in CN_PROVINCES:
            return norm

    if city and country:
        return normalize_province(f"{city}, {state or country}")
    return None


def match_sameday_category(day_albums: set[str]) -> str | None:
    matched_cats = {ALBUM_TO_CATEGORY[name] for name in day_albums if name in ALBUM_RANK}
    if not matched_cats:
        return None
    if len(matched_cats) == 1:
        return next(iter(matched_cats))
    best_name = min((n for n in day_albums if n in ALBUM_RANK), key=lambda n: ALBUM_RANK[n])
    return ALBUM_TO_CATEGORY[best_name]


def load_existing_entries() -> dict[str, dict]:
    if not SCRIPT_JS.exists():
        return {}
    text = SCRIPT_JS.read_text(encoding="utf-8")
    start_marker = "const photographyData = ["
    end_marker = "\n];"
    s = text.find(start_marker)
    if s == -1:
        return {}
    e = text.find(end_marker, s)
    if e == -1:
        return {}
    block = text[s:e]
    entries: dict[str, dict] = {}
    for m in re.finditer(r"\{([^{}]*)\}", block, re.S):
        body = m.group(1)
        image_m = re.search(r'image\s*:\s*(["\'])(.*?)\1', body)
        if not image_m:
            continue
        image_path = image_m.group(2).strip()
        stem = Path(image_path).stem
        title_m = re.search(r'title\s*:\s*(["\'])(.*?)\1', body)
        theme_m = re.search(r'theme\s*:\s*(["\'])(.*?)\1', body)
        date_m = re.search(r'date\s*:\s*(["\'])(.*?)\1', body)
        year_m = re.search(r"year\s*:\s*(\d+)", body)
        month_m = re.search(r"month\s*:\s*(\d+)", body)
        thumb_m = re.search(r'thumb\s*:\s*(["\'])(.*?)\1', body)
        entries[stem] = {
            "title": title_m.group(2) if title_m else stem,
            "theme": theme_m.group(2) if theme_m else "Unknown",
            "date": date_m.group(2) if date_m else "",
            "year": int(year_m.group(1)) if year_m else 0,
            "month": int(month_m.group(1)) if month_m else 0,
            "thumb": thumb_m.group(2) if thumb_m else f"assets/images/photography/thumbs/{stem}.webp",
            "image": image_path,
        }
    return entries


def convert_to_webp(task: tuple[str, Path | None, Path | None, Path, Path, bool]) -> tuple[str, str]:
    stem, src_primary, src_fallback, webp_path, thumb_path, rebuild = task
    need_webp = rebuild or not webp_path.exists()
    need_thumb = rebuild or not thumb_path.exists()
    if not need_webp and not need_thumb:
        return (stem, "cached")

    candidates = [p for p in (src_primary, src_fallback) if p and p.exists()]
    if not candidates:
        raise FileNotFoundError(
            f"No readable source file for {stem}: primary={src_primary}, fallback={src_fallback}"
        )

    last_err = None
    for src in candidates:
        try:
            webp_path.parent.mkdir(parents=True, exist_ok=True)
            thumb_path.parent.mkdir(parents=True, exist_ok=True)
            if need_webp:
                subprocess.run(
                    [
                        "magick", str(src),
                        "-auto-orient", "-colorspace", "sRGB", "-strip",
                        "-resize", f"{FULL_MAX_EDGE}x{FULL_MAX_EDGE}>",
                        "-quality", str(FULL_QUALITY),
                        str(webp_path),
                    ],
                    check=True,
                    capture_output=True,
                    text=True,
                )
            if need_thumb:
                subprocess.run(
                    [
                        "magick", str(src),
                        "-auto-orient", "-colorspace", "sRGB", "-strip",
                        "-resize", f"{THUMB_MAX_EDGE}x{THUMB_MAX_EDGE}>",
                        "-quality", str(THUMB_QUALITY),
                        str(thumb_path),
                    ],
                    check=True,
                    capture_output=True,
                    text=True,
                )
            return (stem, f"converted({src.suffix.lower()})")
        except subprocess.CalledProcessError as exc:
            last_err = exc.stderr.strip() or str(exc)

    raise RuntimeError(f"Failed converting {stem}: {last_err}")


def format_entry(e: dict) -> str:
    return f"""    {{
        id: {e['id']},
        title: {json.dumps(e['title'], ensure_ascii=False)},
        theme: {json.dumps(e['theme'], ensure_ascii=False)},
        date: {json.dumps(e['date'], ensure_ascii=False)},
        year: {e['year']},
        month: {e['month']},
        thumb: {json.dumps(e['thumb'], ensure_ascii=False)},
        image: {json.dumps(e['image'], ensure_ascii=False)}
    }},"""


def update_script_js(entries: list[dict]) -> None:
    text = SCRIPT_JS.read_text(encoding="utf-8")
    start_marker = "const photographyData = ["
    end_marker = "\n];"
    s = text.find(start_marker)
    assert s != -1, "photographyData start marker not found"
    e = text.find(end_marker, s)
    assert e != -1, "photographyData end marker not found"
    e += len(end_marker)
    lines = ["const photographyData = ["]
    for item in entries:
        lines.append(format_entry(item))
    lines.append("];")
    SCRIPT_JS.write_text(text[:s] + "\n".join(lines) + text[e:], encoding="utf-8")


def update_index_html(entries: list[dict]) -> None:
    html = INDEX_HTML.read_text(encoding="utf-8")

    html, n_count = re.subn(
        r'(<span class="photo-count" id="photo-count">)[^<]*(</span>)',
        rf"\g<1>{len(entries)} photos\g<2>",
        html,
        count=1,
    )
    assert n_count == 1, "photo-count span not found"

    year_match = re.search(r'(<select id="year-filter">\s*)(.*?)(</select>)', html, re.S)
    assert year_match, "year-filter select not found"
    existing_years = {int(y) for y in re.findall(r'<option value="(\d+)">', year_match.group(2))}
    entry_years = {int(e["year"]) for e in entries if e["year"]}
    all_years = sorted(existing_years | entry_years, reverse=True)
    year_lines = ['<option value="" data-i18n="photo.allYears">All years</option>']
    for y in all_years:
        year_lines.append(f'<option value="{y}">{y}</option>')
    new_year_inner = "\n                            ".join(year_lines) + "\n                        "
    html = html[:year_match.start(2)] + new_year_inner + html[year_match.end(2):]

    theme_match = re.search(r'(<select id="theme-filter">\s*)(.*?)(</select>)', html, re.S)
    assert theme_match, "theme-filter select not found"
    active_themes = sorted({e["theme"].strip() for e in entries if e["theme"].strip() and e["theme"].strip() != "Unknown"})
    if any(e["theme"].strip() == "Unknown" for e in entries):
        active_themes.append("Unknown")
    all_themes = active_themes
    theme_lines = ['<option value="" data-i18n="photo.allLocations">All locations</option>']
    for t in all_themes:
        esc = t.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;").replace(">", "&gt;")
        theme_lines.append(f'<option value="{esc}">{esc}</option>')
    new_theme_inner = "\n                            ".join(theme_lines) + "\n                        "
    html = html[:theme_match.start(2)] + new_theme_inner + html[theme_match.end(2):]

    INDEX_HTML.write_text(html, encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync an Immich album into the personal homepage gallery.")
    parser.add_argument("--album", default="Homepage Show", help="Immich album name (default: Homepage Show)")
    parser.add_argument("--immich-root", default="/mnt/data1t/immich/library", help="Host path mapped to /data in Immich")
    parser.add_argument("--db-container", default="immich_postgres", help="Immich Postgres container name")
    parser.add_argument("--only-album", action="store_true", help="Keep only assets present in the album")
    parser.add_argument("--rebuild-webp", action="store_true", help="Force re-encode all WebP variants")
    args = parser.parse_args()

    immich_root = Path(args.immich_root)
    existing = load_existing_entries()

    album_rows = psql_query(
        args.db_container,
        f'SELECT id FROM album WHERE "albumName" = {sql_literal(args.album)} LIMIT 1;',
    )
    if not album_rows:
        print(f"ERROR: Immich album not found: {args.album}", file=sys.stderr)
        sys.exit(1)
    album_id = album_rows[0].strip()

    loc_names_sql = ", ".join(sql_literal(name) for name, _ in ALBUM_PRIORITY)
    sameday_sql = f"""
        SELECT
            TO_CHAR((a."localDateTime" AT TIME ZONE 'UTC'), 'YYYY-MM-DD'),
            STRING_AGG(DISTINCT alb."albumName", '||')
        FROM asset a
        JOIN album_asset aa ON aa."assetId" = a.id
        JOIN album alb ON alb.id = aa."albumId"
        WHERE alb."albumName" IN ({loc_names_sql})
          AND a."deletedAt" IS NULL
        GROUP BY 1;
    """
    sameday_map: dict[str, set[str]] = defaultdict(set)
    for line in psql_query(args.db_container, sameday_sql):
        parts = line.split("\t")
        if len(parts) == 2 and parts[0]:
            sameday_map[parts[0]].update(x for x in parts[1].split("||") if x)

    assets_sql = f"""
        SELECT
            a.id,
            a."originalFileName",
            a."originalPath",
            TO_CHAR((a."localDateTime" AT TIME ZONE 'UTC'), 'YYYY-MM-DD'),
            COALESCE((SELECT af.path FROM asset_file af WHERE af."assetId" = a.id AND af.type = 'preview' LIMIT 1), ''),
            COALESCE(e.city, ''),
            COALESCE(e.state, ''),
            COALESCE(e.country, ''),
            COALESCE(e.latitude::text, ''),
            COALESCE(e.longitude::text, ''),
            COALESCE(STRING_AGG(DISTINCT other_alb."albumName", '||'), '')
        FROM album_asset hp
        JOIN asset a ON a.id = hp."assetId"
        LEFT JOIN asset_exif e ON e."assetId" = a.id
        LEFT JOIN album_asset aa2 ON aa2."assetId" = a.id AND aa2."albumId" <> hp."albumId"
        LEFT JOIN album other_alb ON other_alb.id = aa2."albumId"
        WHERE hp."albumId" = {sql_literal(album_id)}
          AND a.type = 'IMAGE'
          AND a."deletedAt" IS NULL
        GROUP BY a.id, a."originalFileName", a."originalPath", a."localDateTime",
                 e.city, e.state, e.country, e.latitude, e.longitude
        ORDER BY a."localDateTime" DESC, a."originalFileName" ASC;
    """
    rows = psql_query(args.db_container, assets_sql)
    print(f"Found {len(rows)} IMAGE assets in Immich album '{args.album}'.")

    album_entries: dict[str, dict] = {}
    conv_tasks = []
    source_stats = Counter()
    seen_stems: dict[str, str] = {}

    for line in rows:
        cols = line.split("\t")
        while len(cols) < 11:
            cols.append("")
        (
            asset_id, orig_name, orig_path_s, date_str, preview_path_s,
            city, state, country, lat_s, lon_s, other_albums_s,
        ) = cols[:11]
        stem = Path(orig_name).stem
        if stem in EXCLUDED_STEMS:
            continue
        if stem in seen_stems:
            raise RuntimeError(f"Stem collision in album: {stem} ({seen_stems[stem]} vs {orig_name})")
        seen_stems[stem] = orig_name

        if not date_str or len(date_str) < 10:
            raise RuntimeError(f"Missing local date for {orig_name} ({asset_id})")
        year = int(date_str[0:4])
        month = int(date_str[5:7])

        other_albums = [a for a in other_albums_s.split("||") if a]
        orig_path = map_immich_path(orig_path_s, immich_root)
        preview_path = map_immich_path(preview_path_s, immich_root)
        ext = Path(orig_name).suffix.lower()

        if ext in RAW_EXTENSIONS:
            src_primary, src_fallback = preview_path, orig_path
        else:
            src_primary, src_fallback = orig_path, preview_path

        prev = existing.get(stem)
        theme = MANUAL_STEM_CATEGORIES.get(stem)
        reason = "manual_override"
        if not theme:
            theme = match_album_category(other_albums)
            reason = "direct_album"
        if not theme:
            theme = match_gps_category(lat_s, lon_s, city, state, country)
            reason = "gps"
        if not theme:
            theme = match_sameday_category(sameday_map.get(date_str, set()))
            reason = "sameday_album"
        if not theme and prev and prev.get("theme") and prev["theme"] != "Unknown":
            theme = prev["theme"]
            reason = "existing"
        if not theme:
            theme = "Unknown"
            reason = "unknown"
        theme = normalize_province(theme)
        source_stats[reason] += 1

        webp_path = WEBP_DIR / f"{stem}.webp"
        thumb_path = THUMB_DIR / f"{stem}.webp"
        conv_tasks.append((stem, src_primary, src_fallback, webp_path, thumb_path, args.rebuild_webp))

        album_entries[stem] = {
            "title": (prev.get("title") if prev else None) or stem,
            "theme": theme,
            "date": date_str,
            "year": year,
            "month": month,
            "thumb": f"assets/images/photography/thumbs/{stem}.webp",
            "image": f"assets/images/photography/webp/{stem}.webp",
        }

    conv_stats = Counter()
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = {pool.submit(convert_to_webp, t): t[0] for t in conv_tasks}
        for fut in as_completed(futures):
            _, status = fut.result()
            conv_stats[status] += 1

    if args.only_album:
        merged = dict(album_entries)
    else:
        merged = dict(existing)
        merged.update(album_entries)

    for excl in EXCLUDED_STEMS:
        merged.pop(excl, None)
    for item in merged.values():
        item["theme"] = normalize_province(item.get("theme", "Unknown"))
    final_entries = sorted(merged.values(), key=lambda x: (x["date"], x["title"]))
    for idx, item in enumerate(final_entries, start=1):
        item["id"] = idx

    update_script_js(final_entries)
    update_index_html(final_entries)

    print("Conversion summary:", dict(conv_stats))
    print("Album classification sources:", dict(source_stats))
    cat_counts = Counter(e["theme"] for e in final_entries)
    print(f"Total homepage photos: {len(final_entries)}")
    for cat, cnt in cat_counts.most_common():
        print(f"  - {cat}: {cnt}")

    unknown_dates = Counter(e["date"] for e in album_entries.values() if e["theme"] == "Unknown")
    if unknown_dates:
        print("Unknown photos by date (album items):")
        for d, cnt in sorted(unknown_dates.items(), reverse=True):
            print(f"  * {d}: {cnt}")


if __name__ == "__main__":
    main()
