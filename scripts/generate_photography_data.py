#!/usr/bin/env python3
"""
从 assets/images/photography/ 中的图片读取 EXIF 日期、生成 WebP 缩略图与高清展示图，并更新 assets/js/script.js。
- 时间（date / year / month）：来自 EXIF DateTimeOriginal，无则用文件修改时间。
- 地点（theme）与标题（title）：默认保留 script.js 中已有条目的值；仅对新增图片使用 PHOTOGRAPHY_DEFAULT_THEME（或 --theme），如需全量覆盖地点可加 --force-theme。
- WebP 产物：
  - assets/images/photography/thumbs/<stem>.webp：画廊网格用缩略图（长边 <= 900px）
  - assets/images/photography/webp/<stem>.webp：灯箱高清图（长边 <= 1920px）
"""

import json
import re
import sys
from pathlib import Path
from datetime import datetime

try:
    from PIL import Image, ImageOps
except ImportError:
    print("请先安装: pip install Pillow")
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent
PHOTO_DIR = ROOT / "assets" / "images" / "photography"
THUMB_DIR = PHOTO_DIR / "thumbs"
WEBP_DIR = PHOTO_DIR / "webp"
SCRIPT_JS = ROOT / "assets" / "js" / "script.js"

TAG_DATETIME_ORIGINAL = 36867
TAG_DATETIME = 306

THUMB_MAX_EDGE = 900
THUMB_QUALITY = 78
FULL_MAX_EDGE = 1920
FULL_QUALITY = 82


def get_theme_from_script_js() -> str:
    """从 script.js 中读取 PHOTOGRAPHY_DEFAULT_THEME 常量。"""
    if not SCRIPT_JS.exists():
        return "Singapore"
    text = SCRIPT_JS.read_text(encoding="utf-8")
    m = re.search(r'PHOTOGRAPHY_DEFAULT_THEME\s*=\s*["\']([^"\']+)["\']', text)
    return m.group(1).strip() if m else "Singapore"


def get_existing_metadata_from_script_js() -> dict[str, dict[str, str]]:
    """读取 script.js 中已有摄影条目的 title 与 theme，同时按路径与文件名 stem 索引。"""
    if not SCRIPT_JS.exists():
        return {}
    text = SCRIPT_JS.read_text(encoding="utf-8")
    start_marker = "const photographyData = ["
    end_marker = "\n];"
    start_idx = text.find(start_marker)
    if start_idx == -1:
        return {}
    end_idx = text.find(end_marker, start_idx)
    if end_idx == -1:
        return {}
    block = text[start_idx:end_idx]

    existing: dict[str, dict[str, str]] = {}
    for obj_match in re.finditer(r"\{([^{}]*)\}", block, re.S):
        body = obj_match.group(1)
        image_m = re.search(r'image\s*:\s*(["\'])(.*?)\1', body)
        if not image_m:
            continue
        image_path = image_m.group(2).strip()
        meta: dict[str, str] = {}
        title_m = re.search(r'title\s*:\s*(["\'])(.*?)\1', body)
        theme_m = re.search(r'theme\s*:\s*(["\'])(.*?)\1', body)
        date_m = re.search(r'date\s*:\s*(["\'])(.*?)\1', body)
        year_m = re.search(r'year\s*:\s*(\d+)', body)
        month_m = re.search(r'month\s*:\s*(\d+)', body)
        if title_m:
            meta["title"] = title_m.group(2)
        if theme_m:
            meta["theme"] = theme_m.group(2)
        if date_m:
            meta["date"] = date_m.group(2)
        if year_m:
            meta["year"] = int(year_m.group(1))
        if month_m:
            meta["month"] = int(month_m.group(1))
        existing[image_path] = meta
        existing[Path(image_path).stem] = meta
    return existing


def get_exif_date(image_path: Path) -> tuple[str, int, int] | None:
    """读取图片的拍摄日期。返回 (date_str, year, month) 或 None。"""
    try:
        with Image.open(image_path) as img:
            exif = img._getexif() if hasattr(img, "_getexif") else None
        if not exif:
            mtime = image_path.stat().st_mtime
            dt = datetime.fromtimestamp(mtime)
            return (dt.strftime("%Y-%m-%d"), dt.year, dt.month)
        raw = exif.get(TAG_DATETIME_ORIGINAL) or exif.get(TAG_DATETIME)
        if not raw:
            mtime = image_path.stat().st_mtime
            dt = datetime.fromtimestamp(mtime)
            return (dt.strftime("%Y-%m-%d"), dt.year, dt.month)
        s = str(raw).strip().replace(":", "-", 2)
        parts = s.split()
        if parts:
            date_part = parts[0].replace(":", "-")
            try:
                dt = datetime.strptime(date_part, "%Y-%m-%d")
                return (date_part, dt.year, dt.month)
            except ValueError:
                pass
        mtime = image_path.stat().st_mtime
        dt = datetime.fromtimestamp(mtime)
        return (dt.strftime("%Y-%m-%d"), dt.year, dt.month)
    except Exception as e:
        print(f"Warning: {image_path.name}: {e}", file=sys.stderr)
        return None


def _save_webp_variant(img: Image.Image, target: Path, max_edge: int, quality: int) -> None:
    variant = img.copy()
    variant.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
    target.parent.mkdir(parents=True, exist_ok=True)
    variant.save(target, format="WEBP", quality=quality, method=6)


def ensure_webp_variants(source_path: Path, rebuild: bool = False) -> tuple[Path, Path]:
    """为单张原图生成（或复用）WebP 缩略图和灯箱高清图。"""
    thumb_path = THUMB_DIR / f"{source_path.stem}.webp"
    webp_path = WEBP_DIR / f"{source_path.stem}.webp"

    src_mtime = source_path.stat().st_mtime
    need_thumb = rebuild or not thumb_path.exists() or thumb_path.stat().st_mtime < src_mtime
    need_webp = rebuild or not webp_path.exists() or webp_path.stat().st_mtime < src_mtime

    if need_thumb or need_webp:
        with Image.open(source_path) as raw_img:
            img = ImageOps.exif_transpose(raw_img)
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGB")
            if need_webp:
                _save_webp_variant(img, webp_path, FULL_MAX_EDGE, FULL_QUALITY)
            if need_thumb:
                _save_webp_variant(img, thumb_path, THUMB_MAX_EDGE, THUMB_QUALITY)

    return thumb_path, webp_path


def cleanup_orphaned_webp(valid_stems: set[str]) -> None:
    """清理已经没有对应原图的旧 WebP 文件。"""
    for directory in (THUMB_DIR, WEBP_DIR):
        if not directory.exists():
            continue
        for webp_file in directory.glob("*.webp"):
            if webp_file.stem not in valid_stems:
                webp_file.unlink()


def build_entries(
    theme: str,
    force_theme: bool = False,
    generate_webp: bool = False,
    rebuild_webp: bool = False,
) -> list[dict]:
    """扫描图片目录，用 EXIF 日期 + 保留或默认的 theme 生成条目。"""
    if not PHOTO_DIR.exists():
        print(f"目录不存在: {PHOTO_DIR}", file=sys.stderr)
        sys.exit(1)

    existing = get_existing_metadata_from_script_js()
    extensions = {".jpg", ".jpeg", ".png", ".webp"}
    files = sorted(
        [f for f in PHOTO_DIR.iterdir() if f.is_file() and f.suffix.lower() in extensions],
        key=lambda p: p.name,
    )

    entries = []
    valid_stems: set[str] = set()
    for i, path in enumerate(files, start=1):
        date_info = get_exif_date(path)
        if not date_info:
            continue
        valid_stems.add(path.stem)
        date_str, year, month = date_info

        if generate_webp:
            thumb_path, webp_path = ensure_webp_variants(path, rebuild=rebuild_webp)
        else:
            thumb_path = THUMB_DIR / f"{path.stem}.webp"
            webp_path = WEBP_DIR / f"{path.stem}.webp"

        rel_source = str(path.relative_to(ROOT)).replace("\\", "/")
        rel_thumb = str(thumb_path.relative_to(ROOT)).replace("\\", "/")
        rel_webp = str(webp_path.relative_to(ROOT)).replace("\\", "/")

        prev = existing.get(rel_webp) or existing.get(rel_source) or existing.get(path.stem) or {}
        entry_title = prev.get("title") or path.stem
        entry_theme = theme if force_theme else (prev.get("theme") or theme)

        entries.append({
            "id": i,
            "title": entry_title,
            "theme": entry_theme,
            "date": date_str,
            "year": year,
            "month": month,
            "thumb": rel_thumb if thumb_path.exists() or generate_webp else rel_source,
            "image": rel_webp if webp_path.exists() or generate_webp else rel_source,
        })

    if WEBP_DIR.exists():
        for webp_file in sorted(WEBP_DIR.glob("*.webp"), key=lambda p: p.name):
            if webp_file.stem in valid_stems:
                continue
            valid_stems.add(webp_file.stem)
            rel_webp = str(webp_file.relative_to(ROOT)).replace("\\", "/")
            thumb_path = THUMB_DIR / f"{webp_file.stem}.webp"
            rel_thumb = str(thumb_path.relative_to(ROOT)).replace("\\", "/")
            prev = existing.get(rel_webp) or existing.get(webp_file.stem) or {}

            date_str = prev.get("date")
            year = prev.get("year")
            month = prev.get("month")
            if not (date_str and year and month):
                date_info = get_exif_date(webp_file)
                if not date_info:
                    continue
                date_str, year, month = date_info

            entries.append({
                "id": len(entries) + 1,
                "title": prev.get("title") or webp_file.stem,
                "theme": theme if force_theme else (prev.get("theme") or "Unknown"),
                "date": date_str,
                "year": int(year),
                "month": int(month),
                "thumb": rel_thumb if thumb_path.exists() else rel_webp,
                "image": rel_webp,
            })

    entries.sort(key=lambda x: (x["date"], x["title"]))
    for idx, item in enumerate(entries, start=1):
        item["id"] = idx

    if generate_webp:
        cleanup_orphaned_webp(valid_stems)

    return entries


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


def update_script_js(entries: list[dict]) -> bool:
    """用新生成的条目替换 script.js 中的 photographyData 数组。"""
    if not SCRIPT_JS.exists():
        print(f"未找到 {SCRIPT_JS}", file=sys.stderr)
        return False
    text = SCRIPT_JS.read_text(encoding="utf-8")
    start_marker = "const photographyData = ["
    end_marker = "\n];"
    start_idx = text.find(start_marker)
    if start_idx == -1:
        print("未找到 photographyData 数组起始位置", file=sys.stderr)
        return False
    end_idx = text.find(end_marker, start_idx)
    if end_idx == -1:
        print("未找到 photographyData 数组结束位置", file=sys.stderr)
        return False
    end_idx += len(end_marker)
    lines = ["const photographyData = ["]
    for e in entries:
        lines.append(format_entry(e))
    lines.append("];")
    new_block = "\n".join(lines)
    new_text = text[:start_idx] + new_block + text[end_idx:]
    SCRIPT_JS.write_text(new_text, encoding="utf-8")
    print(f"已更新 {SCRIPT_JS}", file=sys.stderr)
    return True


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(
        description="从摄影图片 EXIF 生成 photographyData 并生成 WebP 缩略图与高清图，可选更新 script.js"
    )
    parser.add_argument("--update", action="store_true", help="生成 WebP 并直接更新 assets/js/script.js 中的数组")
    parser.add_argument("--theme", default=None, help="新增图片使用的默认 theme（覆盖 PHOTOGRAPHY_DEFAULT_THEME）")
    parser.add_argument("--force-theme", action="store_true", help="强制用目标 theme 覆盖所有已有照片的地点")
    parser.add_argument("--rebuild-webp", action="store_true", help="强制重新编码所有 WebP 图片")
    args = parser.parse_args()

    theme = args.theme if args.theme is not None else get_theme_from_script_js()
    entries = build_entries(
        theme=theme,
        force_theme=args.force_theme,
        generate_webp=args.update or args.rebuild_webp,
        rebuild_webp=args.rebuild_webp,
    )
    if not entries:
        print("没有可用的图片条目。", file=sys.stderr)
        sys.exit(1)

    if args.update:
        if update_script_js(entries):
            print("script.js 与 WebP 资产已更新。")
        else:
            sys.exit(1)
    else:
        print("// 以下为自动生成，可复制到 assets/js/script.js 的 photographyData 数组中")
        print("// 生成时间: " + datetime.now().isoformat())
        print("")
        for e in entries:
            print(format_entry(e))
