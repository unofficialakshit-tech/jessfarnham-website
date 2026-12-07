#!/usr/bin/env python3
"""Validate local links and deployment layout for this static GitHub Pages site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = sorted(ROOT.glob("*.html"))
REQUIRED = [
    "index.html", "css/styles.css", "css/explore.css",
    "js/script.js", "js/explore.js", "assets/favicon.svg",
]
EXTERNAL = ("http://", "https://", "//", "mailto:", "tel:", "data:", "javascript:")

class RefParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.refs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for name in ("href", "src", "poster", "data-image", "data-src"):
            value = attrs.get(name)
            if value:
                self.refs.append((tag, name, value.strip()))
        srcset = attrs.get("srcset")
        if srcset:
            for candidate in srcset.split(","):
                value = candidate.strip().split()[0] if candidate.strip() else ""
                if value:
                    self.refs.append((tag, "srcset", value))

errors = []
for item in REQUIRED:
    if not (ROOT / item).is_file():
        errors.append(f"Missing required file: {item}")

if not HTML_FILES:
    errors.append("No HTML pages found at repository root.")

for page in HTML_FILES:
    parser = RefParser()
    try:
        parser.feed(page.read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"Could not parse {page.name}: {exc}")
        continue
    for tag, attr, ref in parser.refs:
        if not ref or ref.startswith(EXTERNAL) or ref.startswith("#"):
            continue
        parts = urlsplit(ref)
        path = parts.path
        if not path:
            continue
        if path.startswith("/"):
            errors.append(f"{page.name}: root-absolute path is not GitHub project-page safe: {ref}")
            continue
        target = (ROOT / path).resolve()
        try:
            target.relative_to(ROOT.resolve())
        except ValueError:
            errors.append(f"{page.name}: path escapes repository: {ref}")
            continue
        if not target.is_file():
            errors.append(f"{page.name}: missing local {attr}: {ref}")

# Check local image paths maintained in the homepage carousel JavaScript.
script = ROOT / "js" / "script.js"
if script.is_file():
    text = script.read_text(encoding="utf-8")
    for value in re.findall(r"src:\s*['\"]([^'\"]+)['\"]", text):
        if value.startswith(EXTERNAL):
            continue
        local = value[2:] if value.startswith("./") else value
        if not (ROOT / local).is_file():
            errors.append(f"js/script.js: missing hero slide image: {value}")

# Check script and stylesheet tags resolve to actual files for every page.
for page in HTML_FILES:
    text = page.read_text(encoding="utf-8")
    for ref in re.findall(r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']([^"\']+)', text, re.I):
        local = urlsplit(ref).path
        if local and not local.startswith(EXTERNAL) and not (ROOT / local.removeprefix("./")).is_file():
            errors.append(f"{page.name}: missing stylesheet: {ref}")
    for ref in re.findall(r'<script[^>]+src=["\']([^"\']+)', text, re.I):
        local = urlsplit(ref).path
        if local and not local.startswith(EXTERNAL) and not (ROOT / local.removeprefix("./")).is_file():
            errors.append(f"{page.name}: missing script: {ref}")

if errors:
    print("STATIC SITE VALIDATION FAILED")
    for error in errors:
        print(f" - {error}")
    sys.exit(1)

print(f"Static site validation passed: {len(HTML_FILES)} HTML pages and all local asset references are present.")
