"""Static checks for the site folder. Exits non-zero on any problem.

    python3 tools/check_site.py site

Checks every HTML page for a title, description, canonical link and valid JSON-LD;
that every internal link and asset resolves to a file; that every sitemap URL exists;
and that nothing is loaded over plain http.
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

SITE_URL = "https://ochiengbruce.tech"
root = Path(sys.argv[1] if len(sys.argv) > 1 else "site").resolve()
problems = []


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.in_title = False
        self.meta = {}
        self.links = []
        self.canonical = None
        self.lang = None
        self.ld = []
        self.in_ld = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang = a.get("lang")
        if tag == "title":
            self.in_title = True
        if tag == "meta" and a.get("name"):
            self.meta[a["name"]] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        if tag == "script" and a.get("type") == "application/ld+json":
            self.in_ld = True
            self.ld.append("")
        for attr in ("href", "src"):
            if a.get(attr):
                self.links.append(a[attr])

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script":
            self.in_ld = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_ld:
            self.ld[-1] += data


def resolves(page_file: Path, link: str) -> bool:
    path = urlparse(link).path
    if not path:
        return True
    target = (root / path.lstrip("/")) if path.startswith("/") else (page_file.parent / path)
    target = target.resolve()
    if root not in target.parents and target != root:
        return False
    return target.is_file() or (target.is_dir() and (target / "index.html").is_file())


pages = sorted(root.rglob("*.html"))
for f in pages:
    rel = f.relative_to(root)
    p = Page()
    p.feed(f.read_text(encoding="utf-8"))
    if not p.lang:
        problems.append(f"{rel}: <html> has no lang")
    if not p.title.strip():
        problems.append(f"{rel}: missing <title>")
    elif len(p.title) > 75:
        problems.append(f"{rel}: title is {len(p.title)} characters (keep it under 75)")
    desc = p.meta.get("description", "")
    if not desc:
        problems.append(f"{rel}: missing meta description")
    elif not 50 <= len(desc) <= 170:
        problems.append(f"{rel}: description is {len(desc)} characters (aim for 50-170)")
    if not p.canonical or not p.canonical.startswith(SITE_URL):
        problems.append(f"{rel}: missing or wrong canonical link")
    for block in p.ld:
        try:
            json.loads(block)
        except json.JSONDecodeError as e:
            problems.append(f"{rel}: JSON-LD does not parse ({e})")
    for link in p.links:
        if link.startswith(("mailto:", "tel:", "#", "data:", "javascript:")):
            continue
        if link.startswith("http://"):
            problems.append(f"{rel}: insecure http link {link}")
            continue
        if link.startswith("https://"):
            if link.startswith(SITE_URL):
                path = link[len(SITE_URL):] or "/"
                if not resolves(f, path):
                    problems.append(f"{rel}: {link} does not exist in the site")
            continue
        if "${" in link:  # template placeholders in inline JS strings
            continue
        if not resolves(f, link):
            problems.append(f"{rel}: broken link {link}")

sitemap = root / "sitemap.xml"
if sitemap.is_file():
    for loc in re.findall(r"<loc>([^<]+)</loc>", sitemap.read_text(encoding="utf-8")):
        path = loc[len(SITE_URL):] if loc.startswith(SITE_URL) else None
        if path is None or not resolves(root / "index.html", path or "/"):
            problems.append(f"sitemap.xml: {loc} does not exist in the site")
else:
    problems.append("sitemap.xml is missing")

robots = root / "robots.txt"
if not robots.is_file() or f"Sitemap: {SITE_URL}/sitemap.xml" not in robots.read_text():
    problems.append("robots.txt is missing or does not point to the sitemap")

print(f"Checked {len(pages)} pages.")
if problems:
    print("\n".join("  ✗ " + x for x in problems))
    sys.exit(1)
print("  ✓ all checks passed")
