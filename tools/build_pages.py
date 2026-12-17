"""Build the inner pages (project case studies + services) from one template.

Run from the site folder:  cd site && python3 ../tools/build_pages.py
Writes projects/<slug>/index.html, services/index.html and sitemap.xml.
Set PAGES_DATE=YYYY-MM-DD to pin the "last modified" date (CI does this to check the pages are up to date).
"""
import json
import os
from datetime import date
from html import escape

SITE = "https://ochiengbruce.tech"
EMAIL = "bruceomondi960@gmail.com"
GITHUB = "https://github.com/Tkayops"
LINKEDIN = "https://www.linkedin.com/in/bruce-omondi-"
CSS_V = "1"
TODAY = os.environ.get("PAGES_DATE") or date.today().isoformat()
YEAR = TODAY[:4]
PERSON_ID = SITE + "/#person"


def head(title, desc, path, schema):
    url = SITE + path
    return f"""<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{escape(title)}</title>
<meta name="description" content="{escape(desc)}">
<meta name="author" content="Bruce Omondi">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#fafafa">
<link rel="canonical" href="{url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Bruce Omondi">
<meta property="og:title" content="{escape(title)}">
<meta property="og:description" content="{escape(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{escape(title)}">
<meta name="twitter:description" content="{escape(desc)}">
<meta name="twitter:image" content="{SITE}/og.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Newsreader:ital,opsz,wght@1,6..72,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/page.css?v={CSS_V}">
<script type="application/ld+json">
{json.dumps(schema, indent=1, ensure_ascii=False)}
</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
  <a class="wm" href="/">ochiengbruce<b>.</b>tech</a>
  <nav class="nav" aria-label="Site">
    <a href="/#work">Work</a>
    <a href="/services/"{' aria-current="page"' if path == '/services/' else ''}>Services</a>
    <a href="/cv.pdf">CV</a>
    <a class="key key--ink" href="mailto:{EMAIL}?subject=Hello%20Bruce">Email me</a>
  </nav>
</div></header>
<main id="main">
"""


def foot():
    return f"""<div class="wrap">
  <section class="cta rv" aria-labelledby="cta-t">
    <h2 id="cta-t">Let's build <em>something.</em></h2>
    <p>Backend Software Developer in Nairobi, open to roles and projects. Tell me what you're building and I'll reply within a day.</p>
    <div class="hero__keys">
      <a class="key key--ink" href="mailto:{EMAIL}?subject=Hello%20Bruce">Email me</a>
      <button class="key" type="button" data-copy="{EMAIL}">Copy email</button>
      <a class="key" href="/cv.pdf">Download CV</a>
    </div>
  </section>
</div>
</main>
<footer class="foot"><div class="wrap">
  <span>© {YEAR} Bruce Omondi · Nairobi, Kenya</span>
  <span><a href="/">Home</a><a href="/services/">Services</a><a href="{GITHUB}" rel="me">GitHub</a><a href="{LINKEDIN}" rel="me">LinkedIn</a></span>
</div></footer>
<script src="/assets/page.js?v={CSS_V}" defer></script>
</body>
</html>
"""


def crumbs(items):
    lis = "".join(f'<li><a href="{u}">{escape(n)}</a></li>' if u else f'<li aria-current="page">{escape(n)}</li>' for n, u in items)
    return f'<ol class="crumbs">{lis}</ol>'


def breadcrumb(path, name):
    trail = [("Home", "/")]
    if path.startswith("/projects/"):
        trail.append(("Work", "/#work"))
    trail.append((name, None))
    schema = {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + (u if u else path)} for i, (n, u) in enumerate(trail)]}
    return crumbs(trail), schema


def facts(items):
    return '<div class="facts rv">' + "".join(f"<div><b>{escape(a)}</b><span>{escape(b)}</span></div>" for a, b in items) + "</div>"


def ticks(items):
    return '<ul class="ticks">' + "".join(f"<li>{i}</li>" for i in items) + "</ul>"


def chips(items):
    return '<ul class="chips">' + "".join(f"<li>{escape(i)}</li>" for i in items) + "</ul>"


def flow(rows):
    out = ['<div class="flow">']
    for row in rows:
        if isinstance(row, str):
            out.append(f'<p class="flow__label">{escape(row)}</p>')
            continue
        parts = []
        for k, (name, sub, hi) in enumerate(row):
            if k:
                parts.append('<span class="arrow" aria-hidden="true">→</span>')
            parts.append(f'<div class="node{" node--hi" if hi else ""}"><b>{escape(name)}</b><span>{escape(sub)}</span></div>')
        out.append('<div class="flow__row rv">' + "".join(parts) + "</div>")
    out.append("</div>")
    return "".join(out)


def next_links(current):
    items = [(p["slug"], p["short"], p["tagline"]) for p in PROJECTS if p["slug"] != current]
    links = "".join(f'<a href="/projects/{s}/"><small>Case study</small><b>{escape(n)}</b><span>{escape(t)}</span></a>' for s, n, t in items)
    links += '<a href="/services/"><small>Work with me</small><b>Services</b><span>APIs, data platforms, AI and integrations.</span></a>'
    return f'<section class="sec"><div class="wrap"><h2 class="rv">More work</h2><div class="next rv">{links}</div></div></section>'


PROJECTS = [
    {
        "slug": "health-data-lakehouse",
        "short": "Health Data Lakehouse",
        "tagline": "Governed hospital data platform: Kafka, dbt, PostgreSQL, OPA.",
        "title": "Health Data Lakehouse — Data Engineering Case Study | Bruce Omondi",
        "desc": "Case study: a governed hospital data platform by Bruce Omondi, a data engineer in Kenya. Debezium, Kafka, Iceberg, dbt, PostgreSQL and a policy-checked FHIR API.",
        "kicker": "Case study · Data engineering · Health tech",
        "h1": "A governed data platform for hospitals",
        "lead": "Health Data Lakehouse brings a hospital's clinical, lab, pharmacy, finance, insurance and operations data into one place, and only lets people reach it through policy checks. Built with Debezium, Kafka, Apache Iceberg, dbt and PostgreSQL; entirely open source.",
        "repo": None,  # private repository: the page offers the code on request
        "lang": ["Python", "SQL", "Rego"],
        "facts": [("52", "published tables"), ("319", "data tests"), ("118", "policy tests"), ("17", "FHIR resource types"), ("16", "services running together")],
        "problem": [
            "Hospital data lives in many systems at once: patient records, the lab system, pharmacy, billing and insurance, and an old bed board. Analysts, clinicians and data scientists all need it, and almost all of it is highly sensitive.",
            "The usual shortcut, copying everything into one database and handing out logins, makes it impossible to say who saw what and why. I wanted a platform where <strong>every access is checked against policy</strong>, nothing identifiable reaches people who don't need it, and every number can be traced back to its source.",
        ],
        "built": [
            "<strong>Change data capture:</strong> Debezium streams every insert, update and delete from the source databases into Kafka; Apache NiFi polls the sources that can't do change capture.",
            "<strong>Complete raw history:</strong> every raw change is archived in Apache Iceberg tables on object storage. A reconciliation run matched 58,076 change events exactly against Kafka.",
            "<strong>Write, audit, publish:</strong> dbt builds 52 tables and 17 dashboard views and runs 319 data tests; the tables are published to PostgreSQL 18 in one transaction, only if every test passes.",
            "<strong>Policy on every request:</strong> a FHIR R4 Data API checks Open Policy Agent rules (including the stated purpose of use) on each call, behind Keycloak single sign-on through an APISIX gateway. If the policy engine is down, the API fails closed.",
            "<strong>Row-level security</strong> in the warehouse, a searchable audit trail in OpenSearch, and secrets with rotation in OpenBao.",
            "<strong>De-identified analytics:</strong> Superset dashboards and an ML zone with research IDs, month-level dates and consent filtering; JupyterHub and MLflow for notebooks, experiments and a model registry.",
            "<strong>Search and exchange:</strong> full-text search over clinical notes, an OMOP research model, and a FHIR exchange server that shares records only for patients who consented.",
            "<strong>Operations:</strong> WAL archiving with restore drills, a hot standby replica, Grafana monitoring with 13 unit-tested alert rules, and Airflow running 15-minute builds and nightly reconciliation.",
        ],
        "flow": [
            "Ingest",
            [("Source systems", "records, lab, pharmacy, billing", False), ("Debezium + NiFi", "change data capture", False), ("Kafka", "event stream", True)],
            [("Iceberg raw archive", "every change, on object storage", False), ("Staging", "PostgreSQL", False)],
            "Transform and test",
            [("dbt build", "52 tables · 319 data tests", True), ("Write-audit-publish", "one transaction, all tests pass", False), ("PostgreSQL 18 warehouse", "row-level security", False)],
            "Access, always through policy",
            [("FHIR R4 Data API", "OPA policy on every call", True), ("Superset", "de-identified dashboards", False), ("ML zone", "JupyterHub + MLflow", False)],
        ],
        "flow_intro": "Data flows one way: from the source systems, through tested transformations, to three controlled ways in. Airflow orchestrates the builds; Keycloak and APISIX sit in front of every user-facing door.",
        "stack": ["Python", "PostgreSQL 18", "Apache Kafka", "Debezium", "Apache Iceberg", "dbt", "Open Policy Agent", "Keycloak", "APISIX", "Airflow", "Superset", "JupyterHub", "MLflow", "OpenSearch", "OpenBao", "Grafana", "Docker Compose", "FHIR R4"],
        "shows": [
            "<strong>End-to-end data engineering:</strong> ingestion, history, modelling, testing, serving and operations in one system.",
            "<strong>Security by design:</strong> policy checks, row-level security, de-identification and audit, not bolted on afterwards.",
            "<strong>Testing discipline:</strong> 319 data tests, 118 policy tests and 30 API tests, plus restore and failover drills.",
        ],
        "note": "The repository is private; I'm happy to walk you through the code on a call. It ships with synthetic demo data only, and has been built and tested on a laptop, with the remaining production steps (encrypted disks, server hardening) documented.",
    },
    {
        "slug": "scrawl-ocr",
        "short": "Scrawl OCR",
        "tagline": "Offline OCR for handwriting and clinical forms.",
        "title": "Scrawl OCR — Offline Handwriting OCR | Bruce Omondi",
        "desc": "Case study: Scrawl, offline OCR for messy handwriting and clinical forms by Bruce Omondi in Kenya. TrOCR, RapidOCR and ClinicalBERT; no GPU, no uploads.",
        "kicker": "Case study · AI · Document processing",
        "h1": "Reading handwriting and clinical forms, fully offline",
        "lead": "Scrawl reads handwritten notes, typed letters and forms, and returns plain text plus structured data: fields, tables, dates, doses and blood pressure readings. Everything runs on the computer itself. No GPU is needed and nothing is uploaded.",
        "repo": GITHUB + "/scrawl-ocr",
        "lang": ["Python", "JavaScript"],
        "facts": [("0", "uploads: runs fully offline"), ("No GPU", "runs on an ordinary CPU"), ("~1 min", "per handwritten page, Accurate mode"), ("10–20 s", "per page, Fast mode"), ("5", "export formats")],
        "problem": [
            "Clinics and offices still run on paper: intake forms, handwritten notes, prescriptions. Cloud OCR services mean sending sensitive documents to a third party, and most of them struggle with real, messy handwriting.",
            "I wanted a tool that a clinic could run on its own computer, that handles handwriting well enough to be useful, and that turns a scanned form into <strong>data you can actually use</strong>, not just a wall of text.",
        ],
        "built": [
            "<strong>Two handwriting modes:</strong> Accurate (the default) uses Microsoft's TrOCR, cross-checked with SimpleHTR, and roughly halves errors on real-world handwriting; Fast uses SimpleHTR alone.",
            "<strong>Clinical word reconstruction:</strong> in Accurate mode, Bio_ClinicalBERT works with TrOCR to rebuild words that are hard to read, guided by a built-in clinical vocabulary you can extend.",
            "<strong>Printed text and layout:</strong> RapidOCR (PaddleOCR PP-OCRv4 through ONNX Runtime) detects text and reads printed lines; PDFs are rendered page by page at 200 dpi.",
            "<strong>Structured output:</strong> lines with confidence scores, <code>Label: value</code> fields, tables, and typed values such as dates, doses, blood pressure, phone numbers and emails.",
            "<strong>A web UI built for correcting:</strong> handwriting and printed text are boxed in different colours on the page; hard-to-read words are marked, and clicking one offers alternatives. Fields and tables update as you edit.",
            "<strong>Optional local helpers:</strong> a second opinion from a vision-language model on a local server (for example Qwen2.5-VL through Ollama), or MinerU for complex layouts, both still on your own machine.",
            "<strong>Exports:</strong> a printable formatted document (HTML), formatted text, Markdown, CSV with one row per line, and the full JSON.",
            "<strong>Hardware-aware setup:</strong> one setup script detects the machine and installs the matching builds.",
        ],
        "flow": [
            "Input",
            [("Scan, photo or PDF", "dropped into the web UI", False), ("pypdfium2", "PDF pages at 200 dpi", False), ("RapidOCR", "finds every text line", True)],
            "Read",
            [("Printed lines", "RapidOCR · ONNX Runtime", False), ("Handwritten lines", "TrOCR or SimpleHTR", True), ("Bio_ClinicalBERT", "rebuilds unclear words", False)],
            "Structure and export",
            [("Fields, tables, typed values", "dates, doses, BP, phones", True), ("Review in the browser", "pick alternatives, edit", False), ("Export", "HTML, TXT, Markdown, CSV, JSON", False)],
        ],
        "flow_intro": "Each page is split into printed and handwritten lines, read by the model that suits it, then turned into structured data you can check and correct before exporting.",
        "stack": ["Python", "PyTorch", "TrOCR", "SimpleHTR", "TensorFlow", "RapidOCR", "ONNX Runtime", "Bio_ClinicalBERT", "Hugging Face Transformers", "pypdfium2", "JavaScript"],
        "shows": [
            "<strong>Applied AI under real constraints:</strong> no GPU, no internet, sensitive data, messy input.",
            "<strong>Combining models sensibly:</strong> each part of the page goes to the model that handles it best, with language-model correction on top.",
            "<strong>Product thinking:</strong> confidence, alternatives and editing in the UI, because OCR will never be perfect.",
        ],
        "note": "",
    },
    {
        "slug": "gari",
        "short": "Gari",
        "tagline": "Garage management SaaS for Nairobi, with M-Pesa and eTIMS.",
        "title": "Gari — Garage Management Software, Nairobi | Bruce Omondi",
        "desc": "Case study: Gari, garage management SaaS for Nairobi by backend developer Bruce Omondi. Job cards, quote approval, M-Pesa validation, eTIMS-ready invoices.",
        "kicker": "Case study · SaaS · Backend",
        "h1": "Garage management software built for Nairobi",
        "lead": "Gari is a multi-tenant SaaS for motor garages, designed from research into what Nairobi garages and their customers struggle with: distrust over parts and prices, paper job cards, disputes over extra work, M-Pesa payments and KRA's eTIMS.",
        "repo": GITHUB + "/gari-garage-saas",
        "lang": ["Python", "JavaScript", "SQL"],
        "facts": [("9", "stage job workflow"), ("16%", "VAT on every invoice"), ("1 garage", "per tenant, fully isolated"), ("0", "build steps on the front end")],
        "problem": [
            "Customers often distrust garages: parts swapped or never fitted, inflated prices, surprise extra charges. Garages lose money too: parts used but never billed, endless \"is my car ready?\" calls and lost service history on paper job cards.",
            "On top of that, garages need invoices that work with <strong>KRA eTIMS</strong>, take most payments by <strong>M-Pesa</strong>, and must handle customer data under Kenya's Data Protection Act. Gari is designed around those problems first.",
        ],
        "research": [
            ("Customers distrust garages over parts and prices", "Every part used is logged against the job, and the customer sees the line items."),
            ("Paper job cards: parts used but not billed, \"is my car ready?\" calls", "Digital job cards, automatic stock deduction, history by number plate and a live status board."),
            ("Extra work found mid-repair causes most disputes", "The approved total is locked. Any added line marks the job \"needs approval\", and it can't be marked ready or invoiced until the customer re-approves."),
            ("KRA validates returns against eTIMS data", "Every invoice carries 16% VAT and an eTIMS reference."),
            ("Data Protection Act duties", "Per-garage tenant isolation, an audit log, a consent flag, minimal personal data and role-based access."),
            ("M-Pesa is how most customers pay", "M-Pesa codes are captured and validated, and are unique per garage so one code can't be reused."),
        ],
        "built": [
            "<strong>Workflow rules on the server, not just the UI:</strong> only legal state changes are allowed; a mechanic must be assigned before work starts; diagnosis notes are required before quality check; only managers can sign a car off as ready.",
            "<strong>Customer quote approval:</strong> customers approve quotes from their phone through a single-use link, or by phone, WhatsApp or in person.",
            "<strong>Multi-tenancy:</strong> every row carries the garage it belongs to and every query filters on it. Tested: a second garage gets a 404 on every resource that isn't theirs.",
            "<strong>Security:</strong> JWT authentication, role-based access control, input validation and an audit log on a stateless Flask API.",
            "<strong>Simple to run:</strong> a vanilla JavaScript front end with no build step, SQLite in WAL mode today, and the same SQL ready to move to PostgreSQL as it grows; containerised with Docker.",
            "<strong>Tested end to end:</strong> API tests plus an end-to-end test script.",
        ],
        "states": ["Check-in", "Diagnosing", "Quoted", "Approved", "In repair", "Quality check", "Ready", "Invoiced", "Paid"],
        "flow": [
            "Clients",
            [("Garage staff", "vanilla JS single-page app", False), ("Customer's phone", "quote page, single-use token", False)],
            "Server",
            [("Reverse proxy", "TLS", False), ("Flask API", "JWT · RBAC · validation · audit log", True), ("SQLite (WAL)", "PostgreSQL when it grows", False)],
            [("Nightly encrypted backups", "off-site", False)],
        ],
        "flow_intro": "A deliberately simple, stateless architecture that a small team can run cheaply, with the business rules enforced where they can't be bypassed: on the server.",
        "stack": ["Python", "Flask", "Gunicorn", "SQLite", "PostgreSQL-ready SQL", "JWT", "Vanilla JavaScript", "Docker", "pytest"],
        "shows": [
            "<strong>Product thinking:</strong> features that come from the users' real problems, written down as design decisions.",
            "<strong>Local context:</strong> M-Pesa, eTIMS and the Data Protection Act built in from the start.",
            "<strong>Backend fundamentals:</strong> state machines, multi-tenancy, auth and tests.",
        ],
        "note": "The research behind Gari is desk research (press coverage, industry bodies and software vendors). The documented next step is shadowing garages in Nairobi to validate the pain points and pricing.",
    },
    {
        "slug": "agent00",
        "short": "Agent00",
        "tagline": "AI agent that shortlists candidates for a job.",
        "title": "Agent00 — AI Candidate-Ranking Agent | Bruce Omondi",
        "desc": "Case study: Agent00, an AI agent by Bruce Omondi that parses a job description with Mistral, finds public profiles via Brave Search and scores each candidate 0–10.",
        "kicker": "Case study · AI agents · Recruiting",
        "h1": "An AI agent that shortlists candidates for a job",
        "lead": "Paste in a job description and Agent00 works out what the role needs, finds matching public profiles, and scores every candidate from 0 to 10 with a written reason. Built with LangChain, Mistral and the Brave Search API.",
        "repo": GITHUB + "/Agent00",
        "lang": ["Python"],
        "facts": [("3", "steps: understand, search, rank"), ("0–10", "score per candidate, with a reason"), ("10", "candidates ranked per search"), ("0", "logins: public search results only")],
        "problem": [
            "The first pass of recruiting is slow: turning a job description into search terms, then reading profile after profile to decide who is worth a closer look.",
            "I wanted to see how much of that first pass an LLM agent can do well, and to do it <strong>responsibly</strong>: no logging in to LinkedIn and no scraping behind a login, only information that is already public, and a score that always comes with a reason a person can check.",
        ],
        "built": [
            "<strong>Understanding the job:</strong> a LangChain prompt asks Mistral to pull the job title, skills, years of experience, domain and certifications out of free text as JSON. The parser copes with the model wrapping its JSON in extra text.",
            "<strong>Finding candidates:</strong> the Brave Search API is queried for public LinkedIn profiles matching the title and skills. Duplicate profiles are removed, and the public title, headline and snippets are kept for up to 10 candidates.",
            "<strong>Ranking with reasons:</strong> Mistral scores each candidate from 0 to 10 and explains why. The prompt tells it to judge only what the profile text shows and to score low, saying what's missing, when there isn't enough to go on.",
            "<strong>Guardrails:</strong> scores are clamped to 0–10, malformed model output becomes a safe zero with an explanation instead of a crash, and search failures produce clear errors.",
            "<strong>History:</strong> every search and its ranked candidates are saved, so earlier shortlists can be reused.",
            "<strong>Keys out of code:</strong> the Mistral and Brave API keys come from environment variables, with an <code>.env.example</code> template.",
        ],
        "flow": [
            "Understand",
            [("Job description", "pasted as plain text", False), ("Parser", "LangChain + Mistral", True), ("Structured job", "title, skills, experience, domain", False)],
            "Search and rank",
            [("Brave Search API", "public LinkedIn results only", False), ("Ranker", "Mistral: score 0–10 + reason", True), ("Shortlist + history", "saved for reuse", False)],
        ],
        "flow_intro": "Three small, single-purpose steps, each with its own prompt, so each one can be tested and improved on its own.",
        "stack": ["Python", "LangChain", "Mistral AI", "Brave Search API", "Requests", "python-dotenv"],
        "shows": [
            "<strong>LLM agents with guardrails:</strong> structured output, clamped scores and explicit handling of missing information.",
            "<strong>Privacy-aware design:</strong> public data only, and secrets kept out of the code.",
            "<strong>Turning messy text into structured data</strong> that other code can rely on.",
        ],
        "note": "Agent00 is a command-line prototype. Natural next steps are a web interface and measuring its shortlists against ones made by human recruiters.",
    },
    {
        "slug": "ulizaai",
        "short": "UlizaAI",
        "tagline": "Ask questions about Kenya's Constitution.",
        "title": "UlizaAI — Ask Kenya's Constitution (RAG) | Bruce Omondi",
        "desc": "Case study: UlizaAI by Bruce Omondi answers questions about the Constitution of Kenya, 2010 using retrieval-augmented generation with LlamaIndex and Mistral.",
        "kicker": "Case study · AI · Retrieval-augmented generation",
        "h1": "Questions about Kenya's Constitution, answered from the text itself",
        "lead": "UlizaAI (\"uliza\" is Swahili for \"ask\") answers questions about the Constitution of Kenya, 2010. It finds the most relevant passages first, and only then asks a language model to answer from them. Built with LlamaIndex and Mistral.",
        "repo": None,  # private repository
        "lang": ["Python"],
        "facts": [("2010", "Constitution of Kenya: the source"), ("5", "most relevant passages per answer"), ("0.1", "temperature, for factual answers")],
        "problem": [
            "The Constitution shapes everyday questions about rights, devolution, land and elections, but it is long and written in legal language, so most people never read it.",
            "A general-purpose chatbot will answer anyway, often confidently and sometimes wrongly. The fix is to <strong>ground every answer in the actual text</strong>: retrieve the relevant articles first, then answer only from those.",
        ],
        "built": [
            "<strong>Document loading:</strong> LlamaIndex reads the Constitution PDF and splits it into passages.",
            "<strong>Embeddings and index:</strong> every passage is embedded with Mistral's embedding model into a vector index.",
            "<strong>Retrieval, then generation:</strong> each question retrieves the 5 most relevant passages, and Mistral (mistral-medium) answers from them at a low temperature of 0.1, keeping answers close to the text.",
            "<strong>Built to grow:</strong> the index is wrapped as a tool for a ReAct agent, so more sources, such as Acts of Parliament or county laws, can be added as further tools.",
        ],
        "flow": [
            "Index once",
            [("Constitution PDF", "Constitution of Kenya, 2010", False), ("LlamaIndex loader", "splits into passages", False), ("Mistral embeddings", "vector index", True)],
            "Answer each question",
            [("Question", "plain language", False), ("Retrieve", "top 5 passages", True), ("Mistral", "answers from those passages", False)],
        ],
        "flow_intro": "Retrieval-augmented generation in its simplest useful form: the model only sees the passages that matter, so its answers stay tied to the Constitution's own words.",
        "stack": ["Python", "LlamaIndex", "Mistral AI", "mistral-embed", "Vector search", "ReAct agent"],
        "shows": [
            "<strong>RAG fundamentals:</strong> chunking, embeddings, retrieval and grounded generation.",
            "<strong>Local relevance:</strong> civic information for Kenyans, with a Swahili name.",
            "<strong>Designed for extension</strong> through agent tools rather than one large prompt.",
        ],
        "note": "UlizaAI is a command-line prototype, and its repository is private; I'm happy to walk you through the code. A web interface is the planned next step.",
    },
    {
        "slug": "vop-lms",
        "short": "VOP LMS",
        "tagline": "Bilingual Bible-study learning platform, team project.",
        "title": "VOP LMS — Learning Platform, Team Project | Bruce Omondi",
        "desc": "Case study: VOP LMS, a learning platform for the Voice of Prophecy initiative. Supabase data layer, Clerk sign-in, role dashboards and quizzes in English and Swahili.",
        "kicker": "Case study · Team project · Web platform",
        "h1": "A learning platform for Bible study across Kenya's churches",
        "lead": "VOP LMS supports the Voice of Prophecy initiative of the Seventh-day Adventist Church with structured online Bible study: courses in English and Swahili, quizzes, progress tracking and certificates, organised around the church's own structure. A team project by Kellzman Tech Ltd, where I worked on the backend.",
        "repo": None,
        "no_code": True,  # private client project: no code button at all
        "lang": ["JavaScript", "SQL"],
        "facts": [("36", "lessons across 2 courses"), ("2", "languages: English and Swahili"), ("3", "dashboards: admin, instructor, learner"), ("50%", "pass mark on lesson quizzes")],
        "problem": [
            "Bible-study courses have long run on paper and in person, which makes it hard to reach learners everywhere and impossible for leaders to see who is progressing.",
            "The church is organised as unions, conferences and local churches, so the platform needed to <strong>follow that structure</strong>: every learner belongs to a church, and progress has to roll up the same way the organisation does.",
        ],
        "built": [
            "<strong>Data layer (my part):</strong> Supabase on PostgreSQL with users, courses, lessons, progress, certificates and announcements, plus database views for each learner's course progress and stats so dashboards load quickly.",
            "<strong>Sign-in tied to real records:</strong> Clerk handles authentication, and each Clerk account maps to exactly one user record with a role and a church.",
            "<strong>Role-based dashboards</strong> for administrators, instructors and learners.",
            "<strong>Bilingual content:</strong> 36 lessons across two courses, <em>Discover</em> in English and <em>Ugunduzi</em> in Swahili, with lesson HTML sanitised before it is shown.",
            "<strong>Learning loop:</strong> lesson quizzes with a 50% pass mark, progress recorded lesson by lesson, and a certificates section on the learner dashboard.",
            "<strong>The church's structure in the data:</strong> Kenya's SDA unions, conferences and churches, so reports can follow the organisation.",
            "<strong>Admin and instructor dashboards,</strong> including a view of inactive learners, and an offline indicator so learners know when they've lost connection.",
        ],
        "flow": [
            "People",
            [("Learners", "lessons, quizzes, certificates", False), ("Instructors", "track learners", False), ("Admins", "courses, reports", False)],
            "Platform",
            [("React web app", "role-based dashboards", False), ("Clerk", "sign-in", False), ("Supabase (PostgreSQL)", "users, lessons, progress, certificates", True)],
        ],
        "flow_intro": "A React front end with managed sign-in and a PostgreSQL data layer, so a small team could ship quickly and the church's structure lives in the data itself.",
        "stack": ["React", "React Router", "Supabase", "PostgreSQL", "Clerk", "Node.js", "sanitize-html", "React Hook Form"],
        "shows": [
            "<strong>Teamwork on a real client project,</strong> with clear ownership of the backend.",
            "<strong>Data modelling around a real organisation</strong> and its hierarchy.",
            "<strong>Serving learners in two languages,</strong> with safe handling of rich lesson content.",
        ],
        "note": "A work in progress for a client, so the code is private. Sign-in, courses, lessons and learner progress run against the database; the admin and instructor dashboards still use sample data, and certificates are being finished. Team: Emmanuel Okoth (project lead, front end), Elly Omollo (front end) and Bruce Omondi (back end), at Kellzman Tech Ltd.",
    },
]


def code_button(p):
    if p.get("no_code"):
        return ""
    if p["repo"]:
        return f'<a class="key key--ink" href="{p["repo"]}" rel="noopener">View the code on GitHub ↗</a>'
    subject = escape("Code request: " + p["short"]).replace(" ", "%20")
    return f'<a class="key key--ink" href="mailto:{EMAIL}?subject={subject}">Code available on request</a>'


def project_page(p):
    path = f"/projects/{p['slug']}/"
    crumb_html, crumb_ld = breadcrumb(path, p["short"])
    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "SoftwareSourceCode", "name": p["short"], "headline": p["h1"], "description": p["desc"],
         "url": SITE + path, **({"codeRepository": p["repo"]} if p["repo"] else {}), "programmingLanguage": p["lang"],
         "keywords": ", ".join(p["stack"]), "author": {"@id": PERSON_ID}, "dateModified": TODAY},
        {"@type": "Person", "@id": PERSON_ID, "name": "Bruce Omondi", "url": SITE + "/", "jobTitle": "Backend Software Developer", "sameAs": [GITHUB, LINKEDIN]},
        crumb_ld]}
    html = head(p["title"], p["desc"], path, schema)
    html += f"""<section class="hero"><div class="wrap">
  {crumb_html}
  <p class="kicker rv">{escape(p['kicker'])}</p>
  <h1 class="rv">{escape(p['h1'])}</h1>
  <p class="lead rv">{escape(p['lead'])}</p>
  <div class="hero__keys rv">
    {code_button(p)}
    <a class="key" href="/#work">All projects</a>
  </div>
  {facts(p['facts'])}
</div></section>

<section class="sec"><div class="wrap cols">
  <h2 class="rv">The problem</h2>
  <div class="prose rv">{''.join(f'<p>{x}</p>' for x in p['problem'])}</div>
</div></section>
"""
    if p.get("research"):
        rows = "".join(f'<div class="card rv"><h3>{escape(a)}</h3><p>{escape(b)}</p></div>' for a, b in p["research"])
        html += f"""<section class="sec"><div class="wrap">
  <h2 class="rv">From research to design decisions</h2>
  <p class="prose rv" style="margin-bottom:28px">Each finding became a rule in the product.</p>
  <div class="cards">{rows}</div>
</div></section>
"""
    html += f"""<section class="sec"><div class="wrap cols">
  <h2 class="rv">What I built</h2>
  <div class="rv">{ticks(p['built'])}</div>
</div></section>

<section class="sec dark"><div class="wrap">
  <h2 class="rv">How it fits together</h2>
  <p class="prose rv">{escape(p['flow_intro'])}</p>
  {flow(p['flow'])}
  {('<ul class="states rv" aria-label="Job workflow">' + ''.join(f'<li>{escape(s)}</li>' for s in p['states']) + '</ul>') if p.get('states') else ''}
</div></section>

<section class="sec"><div class="wrap cols">
  <h2 class="rv">Tech stack</h2>
  <div class="rv">{chips(p['stack'])}</div>
</div></section>

<section class="sec"><div class="wrap cols">
  <h2 class="rv">What this project shows</h2>
  <div class="rv">{ticks(p['shows'])}{f'<p class="prose" style="margin-top:22px;font-size:.92rem">{escape(p["note"])}</p>' if p['note'] else ''}</div>
</div></section>
"""
    html += next_links(p["slug"]) + foot()
    return path, html


SERVICES = [
    ("API", "Backend and API development", "REST APIs in Python (Flask, FastAPI) and Node.js, with authentication, role-based access, validation, audit logs and tests from day one.", "/projects/gari/", "See Gari"),
    ("DB", "Data engineering", "Change-data-capture pipelines with Kafka and Debezium, dbt models with automated tests, PostgreSQL warehouses and dashboards people can trust.", "/projects/health-data-lakehouse/", "See the Data Lakehouse"),
    ("AI", "AI integration", "Practical AI inside your product: OCR and document extraction, retrieval over your own documents, and model tracking, including fully offline setups for sensitive data.", "/projects/scrawl-ocr/", "See Scrawl OCR"),
    ("KE", "M-Pesa and eTIMS-ready systems", "Software built for how Kenyan businesses actually work: M-Pesa payment flows, VAT invoices ready for KRA eTIMS, and data handling designed with the Data Protection Act in mind.", "/projects/gari/", "See Gari"),
    ("OPS", "DevOps and security", "Docker deployments, reverse proxies with automatic HTTPS, server hardening and security headers. This site scores A+ on SSL Labs.", None, None),
    ("INT", "Automation and integrations", "Connecting the systems a business already uses and automating the manual steps between them, as I did for clients at Mihadi Group.", None, None),
]

FAQ = [
    ("Where are you based, and do you work remotely?", "I'm based in Nairobi, Kenya (EAT, UTC+3). I work on-site in Nairobi or remotely with teams in other time zones."),
    ("What kind of projects do you take on?", "Backend systems, APIs, data pipelines and warehouses, and AI features such as OCR and document extraction. I'm strongest where security and data quality matter: health, finance and business systems."),
    ("Can you build M-Pesa payment flows?", "Yes. I build M-Pesa payment handling into backend systems; Gari, for example, captures and validates M-Pesa transaction codes so a code can't be reused."),
    ("Do you work on existing codebases?", "Yes. I'm comfortable joining an existing Python or Node.js codebase, adding tests around the parts I change, and improving it step by step rather than rewriting it."),
    ("Are you open to full-time roles?", "I'm currently a backend software developer at Pointbreak Tech Solutions, and I'm happy to talk about roles and projects. Email me and I'll reply within a day."),
    ("How do we get started?", "Send me an email with what you're building and what's slowing you down. I'll reply with questions or a short written plan."),
]


def services_page():
    path = "/services/"
    crumb_html, crumb_ld = breadcrumb(path, "Services")
    title = "Backend Developer in Nairobi, Kenya | Bruce Omondi"
    desc = "Bruce Omondi, backend software developer in Nairobi, Kenya: Python and Node.js APIs, data engineering, AI integration, and M-Pesa and eTIMS-ready systems."
    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "Person", "@id": PERSON_ID, "name": "Bruce Omondi", "url": SITE + "/", "jobTitle": "Backend Software Developer",
         "address": {"@type": "PostalAddress", "addressLocality": "Nairobi", "addressCountry": "KE"}, "sameAs": [GITHUB, LINKEDIN]},
        {"@type": "Service", "name": "Backend, data engineering and AI development", "serviceType": "Software development",
         "provider": {"@id": PERSON_ID}, "areaServed": [{"@type": "Country", "name": "Kenya"}, {"@type": "Place", "name": "Remote"}],
         "url": SITE + path, "description": desc,
         "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Services", "itemListElement": [
             {"@type": "Offer", "itemOffered": {"@type": "Service", "name": n, "description": d}} for _, n, d, _, _ in SERVICES]}},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]},
        crumb_ld]}
    html = head(title, desc, path, schema)
    cards = "".join(
        f'<article class="card rv"><span class="ic">{ic}</span><h3>{escape(n)}</h3><p>{escape(d)}</p>'
        + (f'<p style="margin-top:14px"><a href="{u}">{escape(lbl)} →</a></p>' if u else "") + "</article>"
        for ic, n, d, u, lbl in SERVICES)
    steps = [
        ("1", "A short call and a written plan", "We agree what success looks like, what's in scope, and the first thing worth shipping."),
        ("2", "Weekly demos", "You see working software every week, not a big reveal at the end."),
        ("3", "Tested, documented code", "Tests around everything important, and notes so your team can run it without me."),
        ("4", "Launch and handover", "Deployed with HTTPS, monitoring and backups, then handed over properly."),
    ]
    step_html = "".join(f'<article class="card rv"><span class="ic">{n}</span><h3>{escape(t)}</h3><p>{escape(d)}</p></article>' for n, t, d in steps)
    faq_html = "".join(f"<details class=\"rv\"><summary>{escape(q)}</summary><p>{escape(a)}</p></details>" for q, a in FAQ)
    html += f"""<section class="hero"><div class="wrap">
  {crumb_html}
  <p class="kicker rv">Services · Nairobi, Kenya · Remote</p>
  <h1 class="rv">Backend developer in Nairobi for APIs, data and AI</h1>
  <p class="lead rv">I'm Bruce Omondi, a backend software developer in Nairobi, Kenya. I build secure APIs, data pipelines and AI features for startups, health and finance teams, and growing businesses.</p>
  <div class="hero__keys rv">
    <a class="key key--ink" href="mailto:{EMAIL}?subject=Project%20enquiry">Tell me about your project</a>
    <a class="key" href="/#work">See my work</a>
  </div>
  {facts([("4+ years", "building web apps and APIs"), ("A+", "SSL Labs grade on this site"), ("Nairobi", "on-site or remote")])}
</div></section>

<section class="sec"><div class="wrap">
  <h2 class="rv">What I can build for you</h2>
  <div class="cards">{cards}</div>
</div></section>

<section class="sec"><div class="wrap">
  <h2 class="rv">How I work</h2>
  <div class="cards">{step_html}</div>
</div></section>

<section class="sec"><div class="wrap cols">
  <h2 class="rv">Experience you can check</h2>
  <div class="rv">{ticks([
      "<strong>Backend Software Developer, Pointbreak Tech Solutions</strong> (Oct 2025 to now): fast, secure, AI-ready backend services.",
      "<strong>Software Developer, Mihadi Group Ltd</strong> (2025 to 2026): business automation tools and system integrations for clients.",
      "<strong>Full-stack Developer Intern, KCB Bank Group</strong> (2025): API development and integrations.",
      "<strong>Web Developer, Transport Workers Union Kenya</strong> (2022 to 2025): designed, built and maintained the union's web applications.",
      "<strong>BSc Applied Computer Technology, USIU-Africa</strong>, with a focus on software engineering and cybersecurity.",
  ])}<p style="margin-top:20px"><a class="key" href="/cv.pdf">Download my CV</a></p></div>
</div></section>

<section class="sec"><div class="wrap cols">
  <h2 class="rv">Tools I use</h2>
  <div class="rv">{chips(["Python", "Flask", "FastAPI", "Node.js", "PostgreSQL", "MySQL", "Apache Kafka", "Debezium", "dbt", "Docker", "Kubernetes", "Keycloak", "Open Policy Agent", "PyTorch", "Hugging Face", "LlamaIndex", "MLflow", "React", "Caddy", "Nginx"])}</div>
</div></section>

<section class="sec"><div class="wrap cols">
  <h2 class="rv">Questions</h2>
  <div class="faq">{faq_html}</div>
</div></section>
"""
    html += next_links("") + foot()
    return path, html


def main():
    pages = [project_page(p) for p in PROJECTS] + [services_page()]
    for path, html in pages:
        out = path.strip("/") + "/index.html"
        os.makedirs(os.path.dirname(out), exist_ok=True)
        with open(out, "w", encoding="utf-8") as f:
            f.write(html)
        print("wrote", out)
    urls = ["/", "/services/"] + [f"/projects/{p['slug']}/" for p in PROJECTS] + ["/cv.pdf"]
    with open("sitemap.xml", "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
        for u in urls:
            f.write(f"  <url><loc>{SITE}{u}</loc><lastmod>{TODAY}</lastmod></url>\n")
        f.write("</urlset>\n")
    print("wrote sitemap.xml with", len(urls), "URLs")


if __name__ == "__main__":
    main()
