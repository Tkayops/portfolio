# ochiengbruce.tech

[![Deploy](https://github.com/Tkayops/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Tkayops/portfolio/actions/workflows/deploy.yml)
[![Security](https://github.com/Tkayops/portfolio/actions/workflows/security.yml/badge.svg)](https://github.com/Tkayops/portfolio/actions/workflows/security.yml)
[![Monitor](https://github.com/Tkayops/portfolio/actions/workflows/monitor.yml/badge.svg)](https://github.com/Tkayops/portfolio/actions/workflows/monitor.yml)

The portfolio of **Bruce Omondi**, backend software developer in Nairobi, Kenya.
Live at **[ochiengbruce.tech](https://ochiengbruce.tech)**.

A static site with scroll-driven animation (GSAP, ScrollTrigger and Lenis), a procedurally drawn
isometric city rendered in a Web Worker, project case studies and a services page, served from a
hardened container behind Caddy, and deployed by GitHub Actions.

## What's in the repository

```
site/                    the website, served as-is
  index.html, main.js, style.css   homepage and its animation
  projects/*/, services/           case studies and services (generated, see below)
  assets/                          styles and script for the inner pages
tools/
  build_pages.py         generates the case studies, services page and sitemap
  check_site.py          titles, descriptions, links, sitemap and structured-data checks
cv/                      CV and social-image sources (rendered to PDF/JPEG with headless Chrome)
deploy/
  portfolio/             Dockerfile, Nginx config, and the compose file used on the server
  proxy/                 Caddy: HTTPS, security headers, routing for every app on the VPS
  server/                one-time server setup and the restricted deploy script
.github/workflows/       CI, deploy, security scanning and monitoring
```

## Working on it

```bash
cd site && python3 -m http.server 5173      # preview at http://localhost:5173
```

The case studies and services page are generated. Edit `tools/build_pages.py`, then:

```bash
cd site && python3 ../tools/build_pages.py
python3 tools/check_site.py site
```

When you change `style.css` or `main.js`, bump the `?v=` number where `index.html` links them, so
browsers fetch the new file.

## How changes reach the live site

```
push / pull request ──► CI: generated pages up to date · site checks · HTML validation ·
                            JS syntax · build container · smoke test · Trivy image scan
                    ──► Security: gitleaks · CodeQL (JS, Python, Actions) · Trivy config scan

push to main ──► CI ──► publish image to ghcr.io/tkayops/portfolio:sha-<commit>
             ──► SSH to the VPS with a key that can only run deploy-portfolio <tag>
             ──► confirm https://ochiengbruce.tech/version.txt shows the new commit

daily   ──► Monitor: pages up, certificate > 14 days, security headers present
weekly  ──► external links · re-scan the live image · Dependabot updates for actions and Nginx
```

See [`SECURITY.md`](SECURITY.md) for how the site is protected and how to report an issue.

---

© Bruce Omondi. The code is shown for review; the content, CV and design are not licensed for reuse.
