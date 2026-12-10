"""Build the English source and every complete translation for GitHub Pages."""

import os
import re
import shutil
import subprocess
import sys
import tempfile
import tomllib
from datetime import datetime
from functools import lru_cache
from pathlib import Path
from zoneinfo import ZoneInfo

import yaml
from latex2mathml.converter import convert


ROOT = Path(__file__).resolve().parents[1]
LANGUAGES = ROOT / "locales"
SOURCE = ROOT / "docs"
OUTPUT = ROOT / "site"
SHARED = re.compile(r"^<!-- shared: ([a-z0-9_]+) -->\n(.*?)^<!-- /shared -->\n", re.M | re.S)
INCLUDE = re.compile(r"^<!-- include: ([a-z0-9_]+) -->\n", re.M)
DISPLAY_EQUATION = re.compile(r"^\$\$\n((?:(?!^\$\$$).)+?)\n\\tag\{([1-9]\d*)\}\n\$\$$", re.M | re.S)


def documents(directory):
    return {path.relative_to(directory): path for path in directory.rglob("*.md")}


def translate_block(block, labels):
    if not block.startswith("|"):
        return block
    rows = block.split("\n", 2)[2]  # The translated page supplies the column headers.
    return re.sub(r"\*\*([^*]+)\*\*", lambda m: f"**{labels.get(m[1], m[1])}**", rows)


@lru_cache(maxsize=None)
def source_edit_date(path):
    history = subprocess.run(
        ["git", "log", "-1", "--format=%ct", "--", str(path.relative_to(ROOT))],
        cwd=ROOT, capture_output=True, text=True,
    )
    timestamp = history.stdout.strip()
    if history.returncode == 0 and timestamp:
        return datetime.fromtimestamp(int(timestamp), ZoneInfo("Europe/Berlin")).date().isoformat()
    return None


def render_equation(match):
    latex, number = match.groups()
    math = convert(latex, display="block")
    return (
        f'<div class="display-equation" id="equation-{number}">\n'
        f'{math}\n<span class="equation-number">({number})</span>\n</div>'
    )


def prepare_content(destination, edition, details, source_pages):
    translated = documents(LANGUAGES / edition) if edition != "en" else source_pages
    english_sources = {name: path.read_text(encoding="utf-8") for name, path in source_pages.items()}
    english_only = {
        name for name, content in english_sources.items()
        if content.startswith("---\n")
        and (yaml.safe_load(content.split("---\n", 2)[1]) or {}).get("english_only")
    }
    missing = source_pages.keys() - translated.keys() - english_only
    extra = translated.keys() - source_pages.keys()
    if missing or extra:
        raise ValueError(f"{edition}: missing {sorted(missing)}, unexpected {sorted(extra)}")

    for name, english in english_sources.items():
        shared = dict(SHARED.findall(english))
        if edition == "en" or name not in translated:
            content = SHARED.sub(r"\2", english)
            source = source_pages[name]
        else:
            source = translated[name]
            content = source.read_text(encoding="utf-8")
            referenced = INCLUDE.findall(content)
            if set(referenced) != shared.keys() or len(referenced) != len(shared):
                raise ValueError(f"{edition}/{name}: shared block references must match English")
            labels = details.get("dependency_labels", {})
            content = INCLUDE.sub(lambda match: translate_block(shared[match[1]], labels), content)
        if date := source_edit_date(source):
            field = f'last_edited: "{date}"\n'
            if content.startswith("---\n"):
                content = "---\n" + field + content[4:]
            else:
                content = "---\n" + field + "---\n\n" + content
        page = destination / name
        page.parent.mkdir(parents=True, exist_ok=True)
        page.write_text(DISPLAY_EQUATION.sub(render_equation, content), encoding="utf-8")


def translate_navigation(items, labels):
    translated = []
    for item in items:
        for name, children in item.items():
            value = translate_navigation(children, labels) if isinstance(children, list) else children
            translated.append({labels.get(name, name): value})
    return translated


def build_edition(work, edition, details, index, source_pages, site_root):
    config = tomllib.loads((ROOT / "zensical.toml").read_text(encoding="utf-8"))["project"]
    config["site_name"] = details["site_name"]
    config["site_description"] = details["site_description"]
    config["theme"]["language"] = details["theme_language"]
    palette_labels = {"default": details["switch_to_dark"], "slate": details["switch_to_light"]}
    for option in config["theme"]["palette"]:
        option["toggle"]["name"] = palette_labels[option["scheme"]]
    config["nav"] = translate_navigation(config["nav"], details.get("nav", {}))
    prefix = "" if edition == "en" else f"{edition}/"
    if site_root:
        config["site_url"] = f"{site_root}{prefix}"
    config.setdefault("extra", {}).update({
        # Enable the theme's header slot. The custom menu reads editions instead
        # of an alternate-link list, so the theme leaves hreflang to main.html.
        "alternate": True,
        "editions": index,
        "edition": edition,
        "edition_prefix": prefix,
        "language_label": details["language_label"],
        "github_organization_label": details["github_organization_label"],
        "license_label": details["license_label"],
        "generator_label": details["generator_label"],
        "english_guide_notice": details["english_guide_notice"],
        "english_dashboard_notice": details["english_dashboard_notice"],
        "english_arduino_notice": details["english_arduino_notice"],
        "last_edited_label": details["last_edited_label"],
        "toggle_section_label": details["toggle_section_label"],
        "site_root": site_root,
    })

    prepare_content(work / "docs", edition, details, source_pages)
    shutil.copytree(SOURCE / "assets", work / "docs" / "assets")
    shutil.copytree(ROOT / "overrides", work / "overrides")
    yaml_path = work / "mkdocs.yml"
    yaml_path.write_text(yaml.safe_dump(config, allow_unicode=True, sort_keys=False), encoding="utf-8")
    print(f"Building {details['name']} ({edition})", flush=True)
    subprocess.run([sys.executable, "-m", "zensical", "build", "--strict"], cwd=work, check=True)

    # The theme uses a generic language tag for some regional translations.
    for page in (work / "site").rglob("*.html"):
        html = page.read_text(encoding="utf-8")
        localized = re.sub(r'(<html lang=")[^"]+(")', rf'\g<1>{details["lang"]}\2', html, count=1)
        if localized != html:
            page.write_text(localized, encoding="utf-8")


def main():
    locales = tomllib.loads((LANGUAGES / "languages.toml").read_text(encoding="utf-8"))
    index = [
        {"id": locale, "name": item["name"], "lang": item["lang"],
         "prefix": f"{locale}/" if locale != "en" else ""}
        for locale, item in locales.items()
    ]
    source_pages = documents(SOURCE)
    site_root = os.getenv("DOCS_SITE_URL", "").rstrip("/")
    if site_root:
        site_root += "/"

    with tempfile.TemporaryDirectory(prefix="modexo-docs-") as directory:
        work = Path(directory)
        for edition, details in locales.items():
            build_edition(work / edition, edition, details, index, source_pages, site_root)
        result = work / "en" / "site"
        for edition in locales.keys() - {"en"}:
            shutil.move(work / edition / "site", result / edition)
        if OUTPUT.exists():
            shutil.rmtree(OUTPUT)
        shutil.copytree(result, OUTPUT)
    print(f"Built {len(locales)} editions at {OUTPUT}")


if __name__ == "__main__":
    main()
