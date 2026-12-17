/* ================================================================
   PORTFOLIO — edit CONFIG to make it yours. Everything else is motion.
   ================================================================ */
const CONFIG = {
  name: "Bruce Omondi",
  email: "bruceomondi960@gmail.com",
  cv: "cv.pdf", // the CV next to index.html
  socials: [
    { k: "GH", n: "GitHub", u: "https://github.com/Tkayops", d: "24 repositories: data platforms, local AI, SaaS and the code behind this site." },
    { k: "in", n: "LinkedIn", u: "https://www.linkedin.com/in/bruce-omondi-", d: "Full experience: Pointbreak Tech Solutions, Mihadi Group, KCB Bank Group and Transport Workers Union Kenya." },
    { k: "@", n: "Email", u: "mailto:bruceomondi960@gmail.com", d: "The fastest way to reach me." },
  ],
  tech: [
    ["Py", "Python", "#3776ab"], ["Fk", "Flask", "#222"], ["FA", "FastAPI", "#059669"], ["Pg", "PostgreSQL", "#336791"],
    ["Kf", "Kafka", "#231f20"], ["db", "dbt", "#ff694b"], ["Dk", "Docker", "#1d63ed"], ["K8", "Kubernetes", "#326ce5"],
    ["OP", "OPA", "#566366"], ["KC", "Keycloak", "#4d4d4d"], ["PT", "PyTorch", "#ee4c2c"], ["HF", "Hugging Face", "#ff9d00"],
    ["Li", "LlamaIndex", "#7c3aed"], ["Ms", "Mistral", "#fa520f"], ["ML", "MLflow", "#0194e2"], ["JS", "JavaScript", "#c9a400"],
    ["TS", "TypeScript", "#3178c6"], ["Re", "React", "#149eca"], ["No", "Node.js", "#3c873a"], ["Fl", "Flutter", "#02569b"],
    ["Sb", "Supabase", "#3ecf8e"], ["My", "MySQL", "#00758f"],
  ],
  chips: ["Popular", "AI", "Data", "Backend", "Web", "Health tech"],
  projects: [
    { n: "Health Data Lakehouse", page: "/projects/health-data-lakehouse/", s: "Governed hospital data platform", tag: "Hot", f: ["Data", "Backend", "Health tech"], a: "#36c267", bg: "linear-gradient(160deg,#0d2016,#123d26 60%,#0a0a0a)", art: "code", tools: ["Pg", "Kf", "Dk"], d: "Clinical, lab, pharmacy, claims and operations data in one governed warehouse. Debezium CDC into Kafka, 52 published tables, 319 data tests and 118 policy tests, OPA access policies, Keycloak SSO, a Data API and an MLflow layer.", stack: ["PostgreSQL", "Kafka + Debezium", "dbt", "OPA", "Keycloak", "Docker"], code: null, private: true },
    { n: "Scrawl OCR", page: "/projects/scrawl-ocr/", s: "Local OCR for handwriting & clinical forms", tag: "Hot", f: ["AI", "Health tech"], a: "#a78bfa", bg: "linear-gradient(160deg,#1a1033,#2c1a5c 55%,#0a0a0a)", art: "orb", tools: ["Py", "PT", "Ox"], d: "Reads messy handwriting and forms fully offline: TrOCR + SimpleHTR + RapidOCR, Bio_ClinicalBERT to rebuild unclear words, and extraction of fields, tables, doses and dates. Web UI, no GPU, nothing uploaded.", stack: ["Python", "PyTorch", "TrOCR", "ONNX Runtime", "ClinicalBERT"], code: "https://github.com/Tkayops/scrawl-ocr" },
    { n: "Gari", page: "/projects/gari/", s: "Garage management SaaS for Nairobi", tag: "Trending", f: ["Web", "Backend"], a: "#f5c542", bg: "linear-gradient(160deg,#2a2005,#3d2f08 55%,#0a0a0a)", art: "ui", tools: ["Fk", "JS", "Dk"], d: "Multi-tenant SaaS researched from real garage pain points: digital job cards, customer quote-approval links, M-Pesa code validation, VAT invoices ready for eTIMS, RBAC with an audit log and tested tenant isolation.", stack: ["Flask", "SQL", "Vanilla JS", "JWT", "Docker", "E2E tests"], code: "https://github.com/Tkayops/gari-garage-saas" },
    { n: "Agent00", page: "/projects/agent00/", s: "AI candidate-ranking agent", tag: "Trending", f: ["AI"], a: "#38bdf8", bg: "linear-gradient(160deg,#071a26,#0b3148 55%,#0a0a0a)", art: "orb", tools: ["Py", "Ms", "AI"], d: "Reads a job description with Mistral, finds matching public profiles through the Brave Search API, and scores each candidate 0–10 with a written reason.", stack: ["Python", "LangChain", "Mistral", "Brave Search API"], code: "https://github.com/Tkayops/Agent00" },
    { n: "UlizaAI", page: "/projects/ulizaai/", s: "Ask the Kenyan Constitution", tag: "Hot", f: ["AI"], a: "#ff7a59", bg: "linear-gradient(160deg,#2b120b,#4a1d10 55%,#0a0a0a)", art: "code", tools: ["Py", "Li", "Ms"], d: "Answers questions about the Constitution of Kenya, 2010: Mistral embeddings and a LlamaIndex vector index find the most relevant passages, then Mistral answers from them.", stack: ["LlamaIndex", "Mistral", "RAG", "Vector search"], code: null, private: true },
    { n: "VOP LMS", page: "/projects/vop-lms/", s: "Learning platform · team project", tag: "Trending", f: ["Web", "Backend"], a: "#f472b6", bg: "linear-gradient(160deg,#2a0b1d,#4a1235 55%,#0a0a0a)", art: "ui", tools: ["Re", "Sb", "Pg"], d: "Backend developer on a bilingual Bible-study platform for the Voice of Prophecy initiative: Supabase data layer, Clerk sign-in, role dashboards, quizzes, progress and certificates.", stack: ["React", "Supabase", "PostgreSQL", "Clerk"], code: null, noCode: true },
  ],
  companies: [ // From the LinkedIn profile, oldest first. One appears per step as the year rolls.
    { y: 2021, k: "US", n: "USIU-Africa", sn: "USIU", r: "BSc Applied Computer Technology", d: "2021–2025", c: "#1e3a8a" },
    { y: 2022, k: "TW", n: "Transport Workers Union Kenya", sn: "TWU Kenya", r: "Web Developer", d: "2022–2025", c: "#ea580c" },
    { y: 2023, k: "MC", n: "Magodo Children Centre", sn: "Magodo CC", r: "Volunteer Teacher", d: "2023–2024", c: "#d97706" },
    { y: 2025, k: "KCB", n: "KCB Bank Group", sn: "KCB", r: "Full-stack Developer Intern", d: "Feb–May 2025", c: "#1a7f37" },
    { y: 2025, k: "MG", n: "Mihadi Group Ltd", sn: "Mihadi", r: "Software Developer", d: "2025–2026", c: "#9333ea" },
    { y: new Date().getFullYear(), now: true, k: "PB", n: "Pointbreak Tech Solutions", sn: "Pointbreak", r: "Software Developer", d: "Oct 2025–now", c: "#0ea5e9" },
  ],
  faq: [
    ["What do you build?", "Data platforms, backends and AI tools — e.g. a governed health data lakehouse, a local clinical OCR engine and a garage-management SaaS."],
    ["Where do you work?", "I'm a backend software developer at Pointbreak Tech Solutions, building secure, AI-ready APIs and microservices. Before that: Mihadi Group, a full-stack internship at KCB Bank Group, and three years as web developer at Transport Workers Union Kenya."],
    ["What did you study?", "BSc in Applied Computer Technology at USIU-Africa (2021–2025), focused on software engineering and cybersecurity. Certifications: Introduction to Cybersecurity, Introduction to Data Science, and the Electronic Arts Software Engineering job simulation."],
    ["Are you open to opportunities?", "I'm happy to talk about roles and projects. Press Start to email me."],
    ["What's your stack?", "Python (Flask, FastAPI, PyTorch) and PostgreSQL at the core; Kafka, dbt, Docker and Kubernetes for data and infra; React and Node on the web; LlamaIndex and Mistral for AI."],
    ["How do you work?", "Security first: access policies, audit logs and tests from day one, then small, reviewed changes shipped in containers."],
    ["Where are you based?", "Nairobi, Kenya (EAT, UTC+3), open to remote work."],
  ],
};

/* ================================================================ */
gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("zero", "0.625,0.05,0,1");
CustomEase.create("zeroOut", "0.16,1,0.3,1");

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DPR = Math.min(1.5, devicePixelRatio || 1); // the map canvases are decorative: 1.5x is sharp enough and far cheaper than 2x
const smooth = (t) => t * t * (3 - 2 * t);

document.body.classList.add("is-loading");

/* ---------- smooth scroll (same settings as the reference) ---------- */
const lenis = new Lenis({ lerp: 0.105, wheelMultiplier: 1, smoothWheel: true, gestureOrientation: "both" }); // "both": sideways trackpad swipes scroll too
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();
let lastScroll = performance.now();
lenis.on("scroll", () => { lastScroll = performance.now(); nudge.classList.remove("is-on"); });

/* ---------- fill content ---------- */
$$("[data-mail]").forEach((a) => { a.textContent = CONFIG.email; a.href = "mailto:" + CONFIG.email; });
$$("[data-mail-btn]").forEach((a) => (a.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Hello Bruce")));
$$("[data-cv]").forEach((a) => { a.href = CONFIG.cv; a.setAttribute("download", "Bruce-Omondi-CV.pdf"); });
$$("[data-social]").forEach((n) => (n.innerHTML = CONFIG.socials.map((s) => `<a href="${s.u}" target="_blank" rel="noopener"><span aria-hidden="true">${s.k}</span><span class="sr-only">${s.n}</span></a>`).join("")));

/* ================================================================
   GREEN WAVE — split headings into letters; they rise through green
   ================================================================ */
function split(el) {
  let i = 0;
  (function walk(node) {
    Array.from(node.childNodes).forEach((c) => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.nodeValue.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) return frag.appendChild(document.createTextNode(" "));
          const wd = document.createElement("span");
          wd.className = "wd";
          for (const ch of w) {
            const lt = document.createElement("span");
            lt.className = "lt"; lt.textContent = ch; lt.style.setProperty("--i", i++);
            wd.appendChild(lt);
          }
          frag.appendChild(wd);
        });
        node.replaceChild(frag, c);
      } else if (c.nodeType === 1 && !c.classList.contains("nvw") && !c.classList.contains("sr-only")) walk(c);
    });
  })(el);
  const c = el.cloneNode(true);
  c.querySelectorAll(".nvw").forEach((n) => n.remove());
  el.setAttribute("aria-label", c.textContent.replace(/\s+/g, " ").trim());
}
$$("[data-wave]").forEach(split);
const waveIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("is-waved"); waveIO.unobserve(e.target); }
}), { threshold: 0.5 });
$$("[data-wave]:not([data-wave-now])").forEach((el) => waveIO.observe(el));

/* ---------- reveal break titles (clip-rise per word) ---------- */
const inIO = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")), { threshold: 0.35 });
$$("[data-brk],[data-hire]").forEach((el) => inIO.observe(el));

/* ================================================================
   CITY — one procedural isometric map, drawn twice (pale + colour).
   Used by the hero (pulse rings) and the foot (colour spreads out).
   ================================================================ */
function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }
function buildCity(N = 64, seed = 7) {
  const TW = 48, TH = 24, top = 150, w = N * TW, h = N * TH + top + 20, cx = w / 2, c = (N / 2) | 0;
  const r = rng(seed), tiles = [];
  const hues = [[38, 80, 86], [12, 85, 80], [205, 75, 80], [150, 45, 80], [265, 60, 85], [0, 0, 97], [48, 90, 72], [190, 60, 70], [6, 78, 62], [222, 70, 64]];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const d = Math.hypot(i - c, j - c) / (N / 2);
    let t = "b";
    if (i - j + Math.sin(j * 0.45) * 2.2 > N * 0.62) t = "w";
    else if (Math.abs(i - c) <= 1 && Math.abs(j - c) <= 1) t = "hq";
    else if (i % 5 === 0 || j % 5 === 0) t = "r";
    else if (r() < 0.09) t = "p";
    const hgt = 6 + Math.pow(r(), 2.3) * 75 * Math.max(0.15, 1.1 - d) + (r() < 0.04 ? 50 : 0);
    const kind = hgt > 48 ? (r() < 0.45 ? "step" : "tower") : hgt > 22 ? (r() < 0.5 ? "band" : "tower") : "low";
    tiles.push({ i, j, t, hgt: Math.max(6, hgt), kind, hue: hues[(r() * hues.length) | 0], tr: r(), seed: (r() * 1e9) | 0, roadI: i % 5 === 0, roadJ: j % 5 === 0 });
  }
  const at = (i, j) => tiles[i * N + j];
  function paint(color) {
    const cv = typeof document === "undefined" ? new OffscreenCanvas(w, h) : Object.assign(document.createElement("canvas"), { width: w, height: h });
    const x = cv.getContext("2d");
    x.fillStyle = color ? "#e6e9e3" : "#f3f3f2"; x.fillRect(0, 0, w, h);
    const hsl = (hh, s, l, a = 1) => `hsla(${hh},${s}%,${l}%,${a})`;
    const m = TH / 2;
    const poly = (pts, fill) => { x.beginPath(); pts.forEach((p, k) => (k ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); } };
    const dia = (X, Y, s, lift = 0) => [[X, Y + m - m * s - lift], [X + (TW / 2) * s, Y + m - lift], [X, Y + m + m * s - lift], [X - (TW / 2) * s, Y + m - lift]];
    // one face from P1→P2 between heights h0 and h1, shaded darker toward the ground, with windows
    function face(P1, P2, h0, h1, base, dark, T, rr, kind) {
      const g = x.createLinearGradient(0, P1[1] - h1, 0, P1[1] - h0);
      g.addColorStop(0, base); g.addColorStop(1, dark);
      poly([[P1[0], P1[1] - h0], [P2[0], P2[1] - h0], [P2[0], P2[1] - h1], [P1[0], P1[1] - h1]], g);
      const pt = (u, v) => [P1[0] + (P2[0] - P1[0]) * u, P1[1] + (P2[1] - P1[1]) * u - v];
      if (kind === "band") { // glass bands
        for (let v = h0 + 5; v < h1 - 4; v += 7) poly([pt(0.06, v), pt(0.94, v), pt(0.94, v + 3.2), pt(0.06, v + 3.2)], color ? "rgba(40,70,100,.32)" : "rgba(0,0,0,.05)");
        return;
      }
      const cols = kind === "low" ? 2 : 3;
      for (let v = h0 + 4; v < h1 - 4; v += 6.5) for (let k = 0; k < cols; k++) {
        const u0 = 0.12 + k * (0.8 / cols), u1 = u0 + 0.8 / cols - 0.1;
        const lit = rr() < 0.07;
        poly([pt(u0, v), pt(u1, v), pt(u1, v + 3.4), pt(u0, v + 3.4)],
          color ? (lit ? "rgba(255,214,120,.95)" : rr() < 0.5 ? "rgba(30,55,80,.34)" : "rgba(255,255,255,.42)") : (rr() < 0.5 ? "rgba(0,0,0,.055)" : "rgba(255,255,255,.7)"));
      }
      // light edge on the near corner
      x.beginPath(); x.moveTo(P2[0], P2[1] - h0); x.lineTo(P2[0], P2[1] - h1); x.strokeStyle = color ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.8)"; x.lineWidth = 1; x.stroke();
    }
    function box(X, Y, s, h0, h1, T, rr, kind, roof) {
      const [hh, ss0, ll0] = T.hue, ss = color ? ss0 * 0.62 : 0, ll = color ? Math.min(93, ll0 + 5) : 96;
      const L = [X - (TW / 2) * s, Y + m], B = [X, Y + m + m * s], R = [X + (TW / 2) * s, Y + m];
      face(L, B, h0, h1, hsl(hh, ss, ll - (color ? 9 : 6)), hsl(hh, ss, ll - (color ? 20 : 12)), T, rr, kind);
      face(B, R, h0, h1, hsl(hh, ss, ll - (color ? 17 : 11)), hsl(hh, ss, ll - (color ? 28 : 17)), T, rr, kind);
      poly(dia(X, Y, s, h1), hsl(hh, ss, ll));
      if (!roof) return;
      poly(dia(X, Y, s * 0.78, h1), hsl(hh, ss, ll - (color ? 6 : 3))); // parapet
      if (rr() < 0.55) { // rooftop unit
        const k = 0.22, ox = (rr() - 0.5) * TW * 0.2, oy = (rr() - 0.5) * TH * 0.2, uh = 3 + rr() * 3;
        const X2 = X + ox, Y2 = Y + oy;
        const L2 = [X2 - (TW / 2) * k, Y2 + m], B2 = [X2, Y2 + m + m * k], R2 = [X2 + (TW / 2) * k, Y2 + m];
        poly([[L2[0], L2[1] - h1], [B2[0], B2[1] - h1], [B2[0], B2[1] - h1 - uh], [L2[0], L2[1] - h1 - uh]], color ? "#9aa1a8" : "#dedede");
        poly([[B2[0], B2[1] - h1], [R2[0], R2[1] - h1], [R2[0], R2[1] - h1 - uh], [B2[0], B2[1] - h1 - uh]], color ? "#80878e" : "#d2d2d2");
        poly(dia(X2, Y2, k, h1 + uh), color ? "#c4c9ce" : "#ececec");
      } else if (rr() < 0.5) { // water tank
        x.beginPath(); x.ellipse(X, Y + m - h1 - 4, 4, 2, 0, 0, 7); x.fillStyle = color ? "#b98b5e" : "#dcdcdc"; x.fill();
        x.fillRect(X - 4, Y + m - h1 - 4, 8, 4);
      }
    }
    for (let sd = 0; sd <= 2 * N - 2; sd++) {
      for (let i = Math.max(0, sd - N + 1); i <= Math.min(sd, N - 1); i++) {
        const T = at(i, sd - i), X = cx + (T.i - T.j) * (TW / 2), Y = top + (T.i + T.j) * (TH / 2);
        const rr = rng(T.seed || 1);
        if (T.t === "w") {
          poly(dia(X, Y, 1.02), color ? hsl(199, 62, 62 + T.tr * 6) : hsl(205, 18, 93));
          if (rr() < 0.35) { x.beginPath(); x.moveTo(X - 8, Y + m); x.quadraticCurveTo(X, Y + m - 3, X + 8, Y + m); x.strokeStyle = color ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.8)"; x.lineWidth = 1; x.stroke(); }
          continue;
        }
        if (T.t === "r" || T.t === "hq") {
          poly(dia(X, Y, 1.02), color ? (T.t === "hq" ? "#dfe6dc" : "#c9ccd1") : (T.t === "hq" ? "#f2f2f2" : "#e8e8e8"));
          if (T.t === "r") {
            // centre line + the odd car
            x.strokeStyle = color ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.9)"; x.lineWidth = 1; x.setLineDash([3, 4]); x.beginPath();
            if (T.roadI && !T.roadJ) { x.moveTo(X - TW / 4, Y + m * 1.5); x.lineTo(X + TW / 4, Y + m * 0.5); }
            else if (T.roadJ && !T.roadI) { x.moveTo(X - TW / 4, Y + m * 0.5); x.lineTo(X + TW / 4, Y + m * 1.5); }
            x.stroke(); x.setLineDash([]);
            if (rr() < 0.3 && !(T.roadI && T.roadJ)) {
              const cc = color ? ["#e63946", "#f1faee", "#1d3557", "#ffb703", "#2a9d8f"][(rr() * 5) | 0] : "#d9d9d9";
              const ox = (rr() - 0.5) * 10;
              x.fillStyle = "rgba(0,0,0,.12)"; x.fillRect(X + ox - 4, Y + m + 1, 9, 3);
              x.fillStyle = cc; x.fillRect(X + ox - 4.5, Y + m - 2.5, 9, 4.5);
              x.fillStyle = color ? "rgba(255,255,255,.6)" : "rgba(255,255,255,.8)"; x.fillRect(X + ox - 1.5, Y + m - 2.5, 3, 2);
            }
          }
          continue;
        }
        if (T.t === "p") {
          poly(dia(X, Y, 1.02), color ? hsl(105, 40, 58) : "#ececec");
          for (let k = 0; k < 4; k++) {
            const tx = X + (rr() - 0.5) * TW * 0.55, ty = Y + m + (rr() - 0.5) * TH * 0.5, tr = 3.5 + rr() * 2.5;
            x.beginPath(); x.ellipse(tx + 2, ty + 2, tr, tr * 0.5, 0, 0, 7); x.fillStyle = "rgba(0,0,0,.1)"; x.fill();
            x.beginPath(); x.arc(tx, ty - tr * 0.6, tr, 0, 7); x.fillStyle = color ? hsl(130, 42, 34 + rr() * 10) : "#dcdcdc"; x.fill();
            x.beginPath(); x.arc(tx - tr * 0.3, ty - tr, tr * 0.4, 0, 7); x.fillStyle = color ? "rgba(255,255,255,.25)" : "rgba(255,255,255,.6)"; x.fill();
          }
          continue;
        }
        // ground plot + soft shadow cast toward the lower left
        poly(dia(X, Y, 1.02), color ? "#d8dbd6" : "#eeeeee");
        const H = T.hgt, s = 0.78;
        poly([[X - (TW / 2) * s, Y + m], [X, Y + m + m * s], [X - H * 0.55, Y + m + m * s + H * 0.12], [X - (TW / 2) * s - H * 0.55, Y + m + H * 0.12]], color ? "rgba(20,30,40,.10)" : "rgba(0,0,0,.035)");
        if (T.kind === "step") { box(X, Y, s, 0, H * 0.62, T, rr, "tower", false); box(X, Y, s * 0.62, H * 0.62, H, T, rr, "tower", true); }
        else box(X, Y, s, 0, H, T, rr, T.kind, true);
      }
      if (sd === 2 * c + 1) { // the dome (HQ)
        const X = cx, Y = top + c * TH + TH / 2;
        x.beginPath(); x.ellipse(X, Y, TW * 1.25, TH * 1.25, 0, 0, 7); x.fillStyle = color ? "#d5dfd2" : "#ededed"; x.fill();
        x.beginPath(); x.ellipse(X, Y, TW * 0.95, TH * 0.95, 0, Math.PI, 0); x.ellipse(X, Y - 2, TW * 0.95, 52, 0, 0, Math.PI, true); x.closePath();
        const g = x.createLinearGradient(X - TW, Y - 70, X + TW, Y);
        if (color) { g.addColorStop(0, "#f4fff6"); g.addColorStop(0.5, "#9ff0b6"); g.addColorStop(1, "#2a9d55"); } else { g.addColorStop(0, "#fff"); g.addColorStop(1, "#d8d8d8"); }
        x.fillStyle = g; x.fill();
        x.strokeStyle = color ? "rgba(255,255,255,.6)" : "rgba(255,255,255,.8)"; x.lineWidth = 1.2;
        for (let k = 1; k < 5; k++) { x.beginPath(); x.ellipse(X, Y - 2, TW * 0.95 * (k / 5), 52, 0, Math.PI, 0); x.stroke(); }
      }
    }
    return cv;
  }
  return { pale: paint(false), col: paint(true), w, h, hq: { x: cx, y: top + c * TH + TH / 2 - 20 }, tile: (i, j) => ({ x: cx + (i - j) * (TW / 2), y: top + (i + j) * (TH / 2) + TH / 2 }), c };
}

function mapView(canvas, city, anchor, zoom = 1.3) {
  const ctx = canvas.getContext("2d");
  const v = { ctx, s: 1, ox: 0, oy: 0, cw: 0, ch: 0 };
  v.resize = () => {
    const r = canvas.getBoundingClientRect(); // includes transforms; use offset sizes instead
    v.cw = canvas.offsetWidth; v.ch = canvas.offsetHeight;
    v.dpr = innerWidth < 860 ? 1 : DPR; // phones: 1x pixels for a decorative background
    canvas.width = v.cw * v.dpr; canvas.height = v.ch * v.dpr;
    v.s = Math.max(v.cw / city.w, v.ch / city.h) * zoom;
    const a = anchor(v.cw, v.ch);
    v.ox = a.x - city.hq.x * v.s; v.oy = a.y - city.hq.y * v.s;
  };
  v.pt = (x, y) => ({ x: v.ox + x * v.s, y: v.oy + y * v.s });
  v.base = (img) => { ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0); ctx.drawImage(img, v.ox, v.oy, city.w * v.s, city.h * v.s); };
  return v;
}

let city;

// paint the city in a worker so the page never freezes while it's drawn; fall back to the page if workers can't draw
function cityInWorker() {
  return new Promise((resolve, reject) => {
    if (typeof OffscreenCanvas === "undefined" || !window.Worker) return reject(new Error("no OffscreenCanvas"));
    const src = `${rng}\n${buildCity}\nconst c = buildCity();
      const pale = c.pale.transferToImageBitmap(), col = c.col.transferToImageBitmap();
      postMessage({ pale, col, w: c.w, h: c.h, hq: c.hq, c: c.c }, [pale, col]);`;
    const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
    const wk = new Worker(url);
    const done = () => { wk.terminate(); URL.revokeObjectURL(url); };
    wk.onmessage = (e) => {
      // copy onto canvases the page owns before the worker goes away (some browsers drop its bitmaps with it)
      const d = e.data, own = (b) => { const c = Object.assign(document.createElement("canvas"), { width: b.width, height: b.height }); c.getContext("2d").drawImage(b, 0, 0); b.close && b.close(); return c; };
      const out = { ...d, pale: own(d.pale), col: own(d.col) };
      done();
      // an empty result means the worker couldn't really draw: let the caller paint on the page instead
      const px = out.pale.getContext("2d").getImageData(out.w >> 1, out.h >> 1, 1, 1).data;
      px[3] ? resolve(out) : reject(new Error("blank worker canvas"));
    };
    wk.onerror = (e) => { done(); reject(e); };
  });
}

/* ================================================================
   1. HERO — pulse rings on a pale city; the mark zooms to black
   ================================================================ */
const hero = $("[data-hero]"), heroCopy = $("[data-hero-copy]"), mark = $("[data-mark]"), slot = $("[data-slot]");
const heroMap = $("[data-hero-map]"), heroCv = $("[data-hero-gl]"), scout = $("[data-scout]");
const markState = { slit: 5 };
let heroV, markC = { x: 0, y: 0 };

function placeMark() {
  const sz = slot.offsetWidth;
  markC = { x: slot.offsetLeft + sz / 2, y: slot.offsetTop + sz / 2 };
  gsap.set(mark, { left: slot.offsetLeft, top: slot.offsetTop });
  heroMap.style.transformOrigin = `${markC.x}px ${markC.y}px`;
}

const rings = [];
let nextBeat = 0;
function heroFrame(t) {
  if (!heroV) return;
  const ctx = heroV.ctx, hq = heroV.pt(city.hq.x, city.hq.y);
  heroV.base(city.pale);
  // the colour that lives around the HQ
  ctx.save(); ctx.beginPath(); ctx.ellipse(hq.x, hq.y, 150 * heroV.s, 75 * heroV.s, 0, 0, 7); ctx.clip();
  ctx.globalAlpha = 0.55; heroV.base(city.col); ctx.restore();
  // drum, ting, ting
  if (t > nextBeat) { rings.push({ b: t }, { b: t + 260 }); nextBeat = t + 2600; }
  const maxR = Math.hypot(heroV.cw, heroV.ch) * 0.9;
  for (let k = rings.length - 1; k >= 0; k--) {
    const a = (t - rings[k].b) / 3200;
    if (a < 0) continue;
    if (a > 1) { rings.splice(k, 1); continue; }
    const R = 40 + smooth(Math.min(1, a * 1.1)) * maxR, th = 14 + a * 40, al = (1 - a) * 0.8;
    ctx.save(); ctx.beginPath();
    ctx.ellipse(hq.x, hq.y, R + th, (R + th) * 0.5, 0, 0, 7);
    ctx.ellipse(hq.x, hq.y, Math.max(1, R - th), Math.max(1, R - th) * 0.5, 0, 0, 7, true);
    ctx.clip(); ctx.globalAlpha = al; heroV.base(city.col); ctx.restore();
    ctx.setTransform(heroV.dpr, 0, 0, heroV.dpr, 0, 0);
    ctx.beginPath(); ctx.ellipse(hq.x, hq.y, R, R * 0.5, 0, 0, 7);
    ctx.strokeStyle = `rgba(54,194,103,${al * 0.7})`; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // the mark's own slow beat: its slits open and close
  const beat = 1 + 0.45 * Math.sin(t / 380) * Math.max(0, Math.sin(t / 1200));
  mark.style.setProperty("--slit", (markState.slit * beat).toFixed(2));
}

function heroScroll() {
  const S = () => (Math.hypot(innerWidth, innerHeight) * 2.4) / slot.offsetWidth;
  const tl = gsap.timeline({
    scrollTrigger: {
      id: "hero", trigger: hero, start: "top top", end: "bottom bottom", scrub: true,
      onUpdate: (st) => {
        scout.classList.toggle("is-head", st.progress > 0.5);
        heroActive = st.progress < 0.97;
      },
      onLeave: () => (heroActive = false), onEnterBack: () => (heroActive = true),
    },
  });
  tl.to(heroCopy, { y: () => -innerHeight * 0.32, autoAlpha: 0, ease: "power1.in", duration: 0.3 }, 0)
    .to(heroMap, { scale: 2.8, ease: "power2.in", duration: 0.44 }, 0)
    .to(mark, { scale: S, ease: "power3.in", duration: 0.44 }, 0.03)
    .to(markState, { slit: 0, ease: "power1.in", duration: 0.34 }, 0.03)
    .set(scout, { autoAlpha: 1 }, 0.47)
    .to({}, { duration: 0.53 }, 0.47);
}
let heroActive = true;

// the scout: digits rise through their own masks; two rows bend like a wide lens
const scoutN = $("[data-scout-n]");
scoutN.innerHTML = [...scoutN.textContent].map((c, i) => `<span class="scout__d"><span style="--i:${i}">${c}</span></span>`).join("");
const rowsEl = $("[data-scout-rows]");
const rows = [0, 1].map((r) => {
  const row = document.createElement("div"); row.className = "row"; rowsEl.appendChild(row);
  const list = r ? [...CONFIG.tech].reverse() : CONFIG.tech;
  const items = [...list, ...list].map(([k, n, c]) => {
    const el = document.createElement("span"); el.className = "chipx"; el.style.setProperty("--c", c);
    el.innerHTML = `<b>${k}</b>${n}`; row.appendChild(el); return { el, w: 0, x: 0 };
  });
  return { row, items, off: 0, dir: r ? 1 : -1, total: 0 };
});
function measureRows() {
  rows.forEach((R) => { let x = 0; R.items.forEach((it) => { it.w = it.el.offsetWidth + 18; it.x = x; x += it.w; }); R.total = x; });
}
function rowsFrame(dt) {
  if (!heroActive || !scout.classList.contains("is-head")) return;
  const vw = innerWidth;
  rows.forEach((R) => {
    R.off = (R.off + R.dir * dt * 0.035) % R.total;
    R.items.forEach((it) => {
      let x = (((it.x + R.off) % R.total) + R.total) % R.total - it.w;
      const dx = clamp((x + it.w / 2 - vw / 2) / (vw * 0.6), -1.4, 1.4);
      it.el.style.transform = `translate3d(${x.toFixed(1)}px,${(-dx * dx * 46).toFixed(1)}px,0) rotate(${(-dx * 9).toFixed(2)}deg) scale(${(1 - dx * dx * 0.28).toFixed(3)})`;
      it.el.style.opacity = clamp(1 - dx * dx * 0.55, 0, 1).toFixed(2);
    });
  });
}

/* ================================================================
   2. WORK — cards, chips, the sideways run, flip on click
   ================================================================ */
const track = $("[data-track]"), band = $("[data-band]"), chipsEl = $("[data-chips]");
const icons = { Hot: "🔥", Trending: "📈" };
function art(p) {
  if (p.art === "ui") return `<div class="card__art"><i class="art-grid"></i><div class="art-ui"><i></i><i></i><i></i><span>${"<b></b>".repeat(9)}</span></div></div>`;
  if (p.art === "orb") return `<div class="card__art"><i class="art-orb"></i><i class="art-grid" style="opacity:.5"></i></div>`;
  return `<div class="card__art"><i class="art-grid" style="opacity:.4"></i><div class="art-code"><b>$</b> ${p.n.toLowerCase().replace(/\s/g, "")} deploy
<span style="opacity:.5">→ building image…</span>
<span style="opacity:.5">→ pushing layers  ▓▓▓▓▓▓░░</span>
<b>✓</b> live in 41s

<b>export</b> function ship() {
  return <b>run</b>(plan, { safe: true })
}</div></div>`;
}
track.innerHTML = CONFIG.projects.map((p, i) => `
  <article class="card" data-card="${i}" style="--d:${i * 0.07}s" data-f="${p.f.join("|")}" data-st="--a:${p.a};--bg:${p.bg}">
    <div class="card__in">
      <div class="card__f">${art(p)}
        <span class="card__tag"><i>${icons[p.tag]}</i>${p.tag}</span>
        <p class="card__name">${p.n}<small>${p.s}</small></p>
        <div class="card__tools">${p.tools.map((t) => `<b>${t}</b>`).join("")}</div>
      </div>
      <div class="card__b">
        <span class="k">${p.s}</span><h3>${p.n}</h3><p>${p.d}</p>
        <span class="k">Stack</span><ul>${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
        <div class="card__go">${p.page ? `<a class="key key--ink" href="${p.page}">Case study</a>` : ""}${p.live ? `<a class="key" href="${p.live}" target="_blank" rel="noopener">Live ↗</a>` : ""}${codeLink(p, "key" + (p.page ? "" : " key--ink"), "Code ↗")}</div>
      </div>
    </div>
  </article>`).join("");
// private repos get an email link instead of a GitHub link that would 404
function codeLink(p, cls, label) {
  if (p.noCode) return "";  // no code link at all for this project
  if (p.private) return `<a class="${cls}" href="mailto:${CONFIG.email}?subject=${encodeURIComponent("Code request: " + p.n)}" title="The repository is private">Code on request</a>`;
  return `<a class="${cls}" href="${p.code}" target="_blank" rel="noopener">${label}</a>`;
}
$$(".card", track).forEach((c) => c.setAttribute("style", c.getAttribute("style") + ";" + c.dataset.st));
$$(".card", track).forEach((c) => c.addEventListener("click", (e) => {
  if (e.target.closest("a")) return;
  $$(".card.is-open", track).forEach((o) => o !== c && o.classList.remove("is-open"));
  c.classList.toggle("is-open");
}));
chipsEl.innerHTML = CONFIG.chips.map((c, i) => `<button type="button" class="${i ? "" : "is-on"}">${c}</button>`).join("");
chipsEl.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("button", chipsEl).forEach((x) => x.classList.toggle("is-on", x === b));
  const f = b.textContent, cards = $$(".card", track);
  gsap.to(cards, { opacity: 0, y: 20, duration: 0.25, ease: "power2.in", onComplete: () => {
    cards.forEach((c) => c.classList.toggle("is-hide", f !== "Popular" && !c.dataset.f.split("|").includes(f)));
    ScrollTrigger.refresh();
    gsap.fromTo(cards.filter((c) => !c.classList.contains("is-hide")), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05, ease: "zeroOut" });
  } });
});
let workST;
function workScroll() {
  // the band has side padding, so the visible width is its content box: run until the last card is fully in
  const run = () => { const cs = getComputedStyle(band); return Math.max(0, track.scrollWidth - (band.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight))); };
  const tw = gsap.to(track, {
    x: () => -run(), ease: "none",
    scrollTrigger: { id: "work", trigger: "[data-work]", start: "top top", end: () => "+=" + (run() + innerHeight * 0.5), pin: "[data-work-stick]", scrub: true, invalidateOnRefresh: true },
  });
  workST = tw.scrollTrigger;
  // the cards come up as the section arrives
  ScrollTrigger.create({ trigger: "[data-work]", start: "top 75%", onEnter: () => $("[data-work]").classList.add("is-in") });
}

/* ================================================================
   3. PROCESS — words light up, sticky title, the thread is drawn
   ================================================================ */
const learn = $("[data-learn]"), brkLearn = $(".brk--learn"), how = $("[data-how]"), chs = $$("[data-ch]");
const threadSvg = $("[data-thread]"), tBg = $(".thread__bg"), tFg = $(".thread__fg");
let tLen = 1, nodeL = [];
function threadGeo() {
  const W = how.clientWidth, H = how.offsetHeight, hr = how.getBoundingClientRect();
  const nodes = chs.map((ch) => { const r = $(".ch__node", ch).getBoundingClientRect(); return { x: r.left - hr.left + r.width / 2, y: r.top - hr.top + r.height / 2 }; });
  const rx = nodes[0].x, n0 = nodes[0].y, nl = nodes[nodes.length - 1].y, mid = W / 2;
  const d = `M ${mid} 0 C ${mid} ${n0 * 0.55} ${rx} ${n0 * 0.35} ${rx} ${n0} L ${rx} ${nl} C ${rx} ${nl + (H - nl) * 0.6} ${mid} ${nl + (H - nl) * 0.4} ${mid} ${H}`;
  threadSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  tBg.setAttribute("d", d); tFg.setAttribute("d", d);
  tLen = tFg.getTotalLength();
  tFg.style.strokeDasharray = tLen;
  nodeL = nodes.map((n) => { let lo = 0, hi = tLen; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; tFg.getPointAtLength(m).y < n.y ? (lo = m) : (hi = m); } return lo; });
}
function processScroll() {
  const words = $$(".w", brkLearn);
  ScrollTrigger.create({
    trigger: learn, start: "top 75%", end: "top -10%", scrub: true,
    onUpdate: (st) => {
      const k = st.progress * (words.length + 1);
      words.forEach((w, i) => { w.classList.toggle("is-on", i < k - 1); w.classList.toggle("is-wave", i >= k - 1 && i < k); });
      brkLearn.style.setProperty("--lk", clamp((st.progress - 0.85) / 0.15, 0, 1));
    },
  });
  // on laptops and desktops each chapter is held under the sticky title while its window plays
  gsap.matchMedia().add("(min-width: 861px) and (min-height: 600px)", () => {
    chs.forEach((ch) => ScrollTrigger.create({
      trigger: ch, pin: true, pinSpacing: true, anticipatePin: 1,
      start: () => "top " + (brkLearn.offsetHeight + 12) + "px",
      end: () => "+=" + Math.round(innerHeight * 0.75),
    }));
  });
  ScrollTrigger.create({
    trigger: how, start: "top 62%", end: "bottom 62%", scrub: true,
    refreshPriority: -1, // measure after the chapter pins have added their space
    onRefresh: threadGeo,
    onUpdate: (st) => {
      const len = st.progress * tLen;
      tFg.style.strokeDashoffset = tLen - len;
      chs.forEach((ch, i) => { const on = len >= nodeL[i] - 2; if (on && !ch.classList.contains("is-on")) play(ch); ch.classList.toggle("is-on", on); });
    },
  });
}

/* ---------- the four living windows ---------- */
const protos = {};
// each living window only does work while it is on screen
const seen = new WeakMap();
const winIO = new IntersectionObserver((es) => es.forEach((e) => seen.set(e.target.closest(".proto") || e.target, e.isIntersecting)));
$$(".proto").forEach((p) => winIO.observe(p));
const onScreen = (el) => seen.get(el) !== false;
function play(ch) { const w = $(".win", ch).dataset.win; protos[w] && protos[w].start(); }

// plan: boxes appear, connectors draw, two cursors move around
(function plan() {
  const el = $(".proto--plan");
  const N = [["Web app", "Next.js", 6, 14], ["API gateway", "Node · REST", 38, 14, 1], ["Orders", "service", 72, 6], ["Auth", "OIDC", 72, 36], ["Postgres", "primary", 70, 70], ["Queue", "SQS", 38, 64], ["Worker", "Go", 6, 64]];
  const E = [[0, 1], [1, 2], [1, 3], [2, 4], [2, 5], [5, 6]];
  el.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${E.map(() => `<path class="d" pathLength="1" vector-effect="non-scaling-stroke" style="--L:1"/>`).join("")}</svg>` +
    N.map((n, i) => `<div class="pn ${n[4] ? "pn--g" : ""}" style="left:${n[2]}%;top:${n[3]}%;transition-delay:${i * 0.12}s">${n[0]}<small>${n[1]}</small></div>`).join("") +
    `<div class="cursor" data-n="Amina" style="left:60%;top:50%"><svg viewBox="0 0 16 16"><path d="M1 1l5 14 2-6 6-2z" fill="#1d9e4b"/></svg></div>` +
    `<div class="cursor cursor--me" data-n="You" style="left:20%;top:40%"><svg viewBox="0 0 16 16"><path d="M1 1l5 14 2-6 6-2z" fill="#0f0f0f"/></svg></div>`;
  let started = false, tm;
  function layout() {
    const paths = $$("path", el), pns = $$(".pn", el), W = el.clientWidth, H = el.clientHeight;
    E.forEach(([a, b], i) => {
      const A = pns[a], B = pns[b];
      const ax = (A.offsetLeft + A.offsetWidth / 2) / W * 100, ay = (A.offsetTop + A.offsetHeight / 2) / H * 100;
      const bx = (B.offsetLeft + B.offsetWidth / 2) / W * 100, by = (B.offsetTop + B.offsetHeight / 2) / H * 100;
      paths[i].setAttribute("d", `M ${ax} ${ay} C ${(ax + bx) / 2} ${ay} ${(ax + bx) / 2} ${by} ${bx} ${by}`);
      paths[i].style.transitionDelay = 0.5 + i * 0.15 + "s";
    });
  }
  protos.plan = {
    start() {
      if (started) return; started = true; layout(); el.classList.add("is-play");
      const cs = $$(".cursor", el), spots = [[22, 30], [55, 22], [80, 48], [50, 75], [18, 78], [76, 80]];
      tm = setInterval(() => onScreen(el) && cs.forEach((c, k) => { const s = spots[(Math.random() * spots.length) | 0]; c.style.left = s[0] + "%"; c.style.top = s[1] + "%"; }), 1600);
    },
  };
  addEventListener("resize", () => started && layout());
})();

// code: typed, highlighted, then the tests pass
(function code() {
  const el = $(".proto--code");
  const src = `import { z } from "zod";
import { db } from "../db";

// Create an order, exactly once.
export const Order = z.object({
  sku: z.string(),
  qty: z.number().int().positive(),
});

export async function createOrder(req: Req) {
  const input = Order.parse(req.body);
  const key = req.headers["idempotency-key"];
  return db.tx(async (tx) => {
    const hit = await tx.orders.byKey(key);
    if (hit) return hit;
    return tx.orders.insert({ ...input, key });
  });
}`;
  const lines = src.split("\n").length;
  el.innerHTML = `<div class="ln">${Array.from({ length: lines }, (_, i) => i + 1).join("\n")}</div><pre></pre><div class="term"><span class="c-c">$</span> pnpm test<br><span class="ok">✓</span> orders.idempotency.test.ts <span class="c-c">(12)</span><br><span class="ok">✓ 142 passed</span> <span class="c-c">in 1.84s</span></div>`;
  const pre = $("pre", el), term = $(".term", el);
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const hl = (s) => esc(s)
    .replace(/(\/\/.*)$/gm, "\u0001c$1\u0002")
    .replace(/("[^"\n]*"?)/g, "\u0001s$1\u0002")
    .replace(/\b(import|from|export|const|async|function|return|await|if)\b/g, "\u0001k$1\u0002")
    .replace(/\b([A-Z][A-Za-z]+)\b/g, "\u0001t$1\u0002")
    .replace(/\b([a-z][A-Za-z]*)(?=\()/g, "\u0001f$1\u0002")
    .replace(/\u0001(\w)/g, '<span class="c-$1">').replace(/\u0002/g, "</span>");
  let n = 0, tm, started = false;
  function tick() {
    if (!onScreen(el)) { tm = setTimeout(tick, 500); return; }
    n += 2;
    pre.innerHTML = hl(src.slice(0, n)) + '<span class="caret"></span>';
    if (n < src.length) tm = setTimeout(tick, 22);
    else { term.classList.add("is-on"); tm = setTimeout(() => { term.classList.remove("is-on"); n = 0; tick(); }, 5200); }
  }
  protos.code = { start() { if (started) return; started = true; tick(); } };
})();

// review: comments arrive, checks go green, merge lights up
(function review() {
  const el = $(".proto--review");
  const C = [["#7c5cff", "AK", "<strong>Amina</strong> Nice. Can we cover the duplicate-key case in a test?"], ["#0f0f0f", "BO", "<strong>You</strong> Added <code>idempotency.test.ts</code> — 12 cases."], ["#ff7a45", "JL", "<strong>Jonas</strong> Looks great. Approving, ship it."]];
  const K = ["Lint", "Typecheck", "Unit tests (142)", "E2E · Playwright", "Preview deploy"];
  el.innerHTML = `<div class="rv">${C.map((c) => `<div class="rv__c" style="--c:${c[0]}"><b>${c[1]}</b><p>${c[2]}</p></div>`).join("")}</div>
    <div class="ck"><p class="ck__h">Checks</p>${K.map((k) => `<div><i></i>${k}</div>`).join("")}<div class="merge">Merge pull request</div></div>`;
  let started = false;
  function cycle() {
    if (!onScreen(el)) return setTimeout(cycle, 600);
    const cs = $$(".rv__c", el), is = $$(".ck i", el), m = $(".merge", el);
    cs.forEach((c) => c.classList.remove("is-on")); is.forEach((i) => i.classList.remove("is-ok")); m.classList.remove("is-on");
    cs.forEach((c, k) => setTimeout(() => c.classList.add("is-on"), 400 + k * 1100));
    is.forEach((i, k) => setTimeout(() => i.classList.add("is-ok"), 900 + k * 650));
    setTimeout(() => m.classList.add("is-on"), 4600);
    setTimeout(cycle, 8500);
  }
  protos.review = { start() { if (started) return; started = true; cycle(); } };
})();

// ship: numbers count, the line draws, the flag pops
(function ship() {
  const el = $(".proto--ship");
  let d = "M 0 80", a = "";
  const pts = []; for (let i = 0; i <= 24; i++) { const y = 78 - i * 2.2 - Math.sin(i * 0.9) * 6 - (i > 15 ? (i - 15) * 2.5 : 0); pts.push([i * (200 / 24), Math.max(8, y)]); }
  d = "M " + pts.map((p) => p.join(" ")).join(" L "); a = d + " L 200 100 L 0 100 Z";
  el.innerHTML = `<div class="kp"><div><small>p95 latency</small><b data-c="182" data-u="ms">0</b><em>−38%</em></div><div><small>Conversion</small><b data-c="4.7" data-u="%">0</b><em>+0.8</em></div><div><small>Uptime</small><b data-c="99.98" data-u="%">0</b></div></div>
    <div class="chart"><svg viewBox="0 0 200 100" preserveAspectRatio="none"><defs><linearGradient id="g-ship" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#36c267" stop-opacity=".28"/><stop offset="1" stop-color="#36c267" stop-opacity="0"/></linearGradient></defs><path class="ar" d="${a}"/><path class="ln" d="${d}" pathLength="1" style="--L:1" vector-effect="non-scaling-stroke"/></svg><span class="flag">v2.4 live</span></div>`;
  let started = false;
  protos.ship = { start() {
    if (started) return; started = true; el.classList.add("is-play");
    $$("[data-c]", el).forEach((b) => { const to = +b.dataset.c, dec = (b.dataset.c.split(".")[1] || "").length, o = { v: 0 };
      gsap.to(o, { v: to, duration: 2, ease: "zero", onUpdate: () => (b.textContent = o.v.toFixed(dec) + b.dataset.u) }); });
  } };
})();

/* ================================================================
   4. EXPERIENCE — the portfolio settles, years roll, teams connect
   ================================================================ */
const match = $("[data-match]"), stage = $("[data-match-stage]"), pf = $("[data-pf]"), cosEl = $("[data-cos]"), lines = $("[data-match-lines]"), lvlN = $("[data-lvl-n]");
cosEl.innerHTML = CONFIG.companies.map((c) => `<li class="co" style="--c:${c.c}" title="${c.n} — ${c.r}"><b>${c.k}</b><span><i class="co__n">${c.n}</i><small>${c.r} · ${c.d}</small></span></li>`).join("");
const cos = $$(".co", cosEl);
lvlN.innerHTML = String(CONFIG.companies[0].y).split("").map(() => `<span class="odo">${"0123456789".split("").map((d) => `<span>${d}</span>`).join("")}</span>`).join("");
const odos = $$(".odo", lvlN), lvlK = $(".lvl__k");
function setYear(y) { String(y).split("").forEach((d, i) => (odos[i].style.transform = `translateY(${-d}em)`)); }
setYear(CONFIG.companies[0].y);
function matchGeo() {
  const W = stage.clientWidth, H = stage.clientHeight;
  lines.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const pr = { l: pf.offsetLeft, r: pf.offsetLeft + pf.offsetWidth, t: pf.offsetTop, b: pf.offsetTop + pf.offsetHeight };
  const side = pr.l, short = side < 240, n = cos.length, perSide = Math.ceil(n / 2);
  lines.innerHTML = cos.map((c, i) => {
    const data = CONFIG.companies[i], left = i % 2 === 0, row = Math.floor(i / 2);
    $(".co__n", c).textContent = short ? data.sn || data.n : data.n;
    c.style.maxWidth = Math.max(60, side - 20) + "px";
    const w = c.offsetWidth;
    // spread each side's pills over the card's height, staggered between left and right
    const span = pr.b - pr.t, y = pr.t + span * ((row + (left ? 0.3 : 0.7)) / perSide);
    let x = left ? side / 2 : W - side / 2;
    x = clamp(x, w / 2 + 8, W - w / 2 - 8);
    c.style.left = x + "px"; c.style.top = y + "px";
    const sx = left ? x + w / 2 : x - w / 2, ex = left ? pr.l : pr.r;
    return `<path pathLength="1" d="M ${sx} ${y} C ${(sx + ex) / 2} ${y} ${(sx + ex) / 2} ${y} ${ex} ${y}" style="stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .8s var(--ease)"/><circle cx="${ex}" cy="${y}" r="3" style="opacity:0;transition:opacity .3s .6s"/>`;
  }).join("");
}
function matchScroll() {
  const tl = gsap.timeline({ scrollTrigger: { id: "match", trigger: match, start: "top top", end: "bottom bottom", scrub: true,
    onRefresh: matchGeo,
    onUpdate: (st) => {
      const p = st.progress, n = clamp(Math.floor((p - 0.14) / 0.72 * CONFIG.companies.length), -1, CONFIG.companies.length - 1);
      const paths = $$("path", lines), dots = $$("circle", lines);
      cos.forEach((c, i) => { const on = i <= n; c.classList.toggle("is-on", on); if (paths[i]) { paths[i].style.strokeDashoffset = on ? 0 : 1; dots[i].style.opacity = on ? 1 : 0; } });
      const cur = CONFIG.companies[Math.max(0, n)];
      setYear(cur.y);
      lvlK.textContent = cur.now ? "Now ·" : "Year";
    } } });
  tl.fromTo(pf, { y: 60, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: "zeroOut", duration: 0.14 }, 0).to({}, { duration: 0.86 });
  gsap.from(".lvl", { opacity: 0, y: 20, duration: 0.8, scrollTrigger: { trigger: match, start: "top top", toggleActions: "play none none reverse" } });
}

/* ================================================================
   5. HIRE — the wave runs, the contract opens and gets signed
   ================================================================ */
const hire = $("[data-hire]");
function hireScroll() {
  const words = $$(".w", hire);
  ScrollTrigger.create({ id: "hire", trigger: hire, start: "top top", end: "bottom bottom", scrub: true,
    onUpdate: (st) => {
      const k = (st.progress / 0.72) * (words.length + 1);
      words.forEach((w, i) => { w.classList.toggle("is-on", i < k - 1); w.classList.toggle("is-wave", i >= k - 1 && i < k); });
      hire.classList.toggle("is-gap", k > 4.2);
      hire.classList.toggle("is-signed", k > words.length + 0.6);
      hire.classList.toggle("is-price", st.progress > 0.8);
      $(".nvw", hire).classList.toggle("is-on", k > words.length + 0.6);
    } });
}

/* ================================================================
   6. FOOT — tipped back and pale; colour spreads from the dome
   ================================================================ */
const foot = $("[data-foot]"), footMap = $("[data-foot-map]"), footCv = $("[data-foot-gl]"), dome = $("[data-dome]"), pinsEl = $("[data-pins]"), pcard = $("[data-pcard]"), ring = $("[data-ring]");
let footV, footP = 0, footVis = false;
// each pin is a project, standing on the map; fractions of the map box
const PINS = [[0.14, 0.42], [0.86, 0.36], [0.3, 0.02], [0.7, 0.0], [0.33, 0.95], [0.67, 0.9]];
const badge = (n) => { const w = n.split(/\s+/); return w.length > 1 ? w.map((x) => x[0]).join("").slice(0, 2) : n[0] + n[1].toLowerCase(); };
pinsEl.innerHTML = CONFIG.projects.slice(0, PINS.length).map((p, i) => `<button class="pin" type="button" data-pin="${i}" style="transition-delay:${0.1 * i}s;--a:${p.a};--bob:${(i * 0.45).toFixed(2)}s" ><span class="pin__tag"><b aria-hidden="true">${badge(p.n)}</b><span class="pin__t">${p.n}<small>Open project</small></span><em aria-hidden="true">↗</em></span><i class="pin__beam"></i><i class="pin__pad"></i></button>`).join("");
const RING = "SAY HELLO · SAY HELLO · ".split("");
ring.innerHTML = RING.map((c) => `<b>${c}</b>`).join("");
const ringB = $$("b", ring);
pinsEl.addEventListener("click", (e) => {
  const b = e.target.closest(".pin"); if (!b) return;
  const p = CONFIG.projects[+b.dataset.pin];
  $$(".pin", pinsEl).forEach((x) => x.classList.toggle("is-sel", x === b));
  pcard.innerHTML = `<span class="pcard__k">${p.s}</span><h3>${p.n}</h3><p>${p.d}</p><ul>${p.stack.map((t) => `<li>${t}</li>`).join("")}</ul>${p.page ? `<a class="key key--ink" href="${p.page}">Read the case study</a> ` : ""}${codeLink(p, "key" + (p.page ? "" : " key--ink"), "View code ↗")}<button type="button" class="help__x pcard__x" aria-label="Close">×</button>`;
  pcard.classList.add("is-on"); pcard.setAttribute("aria-hidden", "false");
});
foot.addEventListener("click", (e) => { if (!e.target.closest(".pin") && (!e.target.closest(".pcard") || e.target.closest(".pcard__x"))) { pcard.classList.remove("is-on"); $$(".pin.is-sel").forEach((x) => x.classList.remove("is-sel")); } });
function footBand() {
  const mt = footMap.offsetTop, H = foot.querySelector(".foot__stick").offsetHeight, hb = $("[data-foot-head]").offsetHeight;
  return { top: hb - mt + 64, bot: H - mt - 140 };
}
function footPlace() {
  const hq = footV.pt(city.hq.x, city.hq.y);
  dome.style.left = hq.x + "px"; dome.style.top = hq.y + "px";
  // pins live in the band between the headline and the dock, whatever the screen height
  const { top, bot } = footBand();
  $$(".pin", pinsEl).forEach((p, i) => { p.style.left = PINS[i][0] * 100 + "%"; p.style.top = top + PINS[i][1] * (bot - top) + 40 + "px"; });
}
function footFrame(t) {
  if (!footV || !footVis) return;
  const ctx = footV.ctx, hq = footV.pt(city.hq.x, city.hq.y), p = smooth(clamp((footP - 0.08) / 0.8, 0, 1));
  footV.base(city.pale);
  if (p > 0.001) {
    const R = 30 + p * p * Math.hypot(footV.cw, footV.ch) * 1.9;
    ctx.save(); ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.05) {
      const rr = R * (1 + 0.07 * Math.sin(a * 5 + t / 700) + 0.045 * Math.sin(a * 13 - t / 420));
      const x = hq.x + Math.cos(a) * rr, y = hq.y + Math.sin(a) * rr * 0.56;
      a ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath(); ctx.save(); ctx.clip(); footV.base(city.col); ctx.restore();
    ctx.setTransform(footV.dpr, 0, 0, footV.dpr, 0, 0);
    ctx.shadowColor = "rgba(125,255,162,.95)"; ctx.shadowBlur = 24; ctx.strokeStyle = `rgba(200,255,215,${0.9 * (1 - p * 0.6)})`; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
  }
  // the ring of letters turning on the dome
  const rr = 92, n = ringB.length;
  ringB.forEach((b, i) => {
    const a = (i / n) * Math.PI * 2 + t / 2600, z = Math.cos(a);
    b.style.transform = `translate(${(Math.sin(a) * rr).toFixed(1)}px,${(z * rr * 0.26).toFixed(1)}px) scale(${(0.75 + (z + 1) * 0.2).toFixed(2)})`;
    b.classList.toggle("is-back", z < 0);
  });
}
function footScroll() {
  gsap.fromTo(footMap, { rotateX: 42, scale: 1.12, y: 40 }, { rotateX: 0, scale: 1, y: 0, ease: "none",
    scrollTrigger: { trigger: foot, start: "top bottom", end: "bottom bottom", scrub: true } });
  ScrollTrigger.create({ id: "foot", trigger: foot, start: "top top", end: "bottom bottom", scrub: true,
    onUpdate: (st) => { footP = st.progress; foot.classList.toggle("is-live", st.progress > 0.62); if (st.progress > 0.62) $(".foot__t").classList.add("is-waved"); } });
  new IntersectionObserver(([e]) => (footVis = e.isIntersecting)).observe(foot);
}

/* ================================================================
   DOCK + SHEETS + ASK + VOICE CAPTIONS + NUDGE
   ================================================================ */
let openSheet = null;
function sheet(name) {
  if (openSheet) { openSheet.classList.remove("is-open"); openSheet.inert = true; }
  const s = name && $(`[data-sheet="${name}"]`);
  if (!s || s === openSheet) { openSheet = null; document.body.classList.remove("is-menu"); return; }
  s.classList.add("is-open"); s.inert = false; openSheet = s;
  document.body.classList.toggle("is-menu", name === "menu");
  if (name === "help" && !$("[data-help-log]").children.length) say("Hi! Ask me anything about my work, stack or availability.");
}
document.addEventListener("click", (e) => {
  const o = e.target.closest("[data-open]");
  if (o) { e.preventDefault(); sheet(openSheet && openSheet.dataset.sheet === o.dataset.open ? null : o.dataset.open); return; }
  if (e.target.closest("[data-close]")) return sheet(null);
  const g = e.target.closest("[data-go]");
  if (g) { e.preventDefault(); sheet(null); const id = g.getAttribute("href"); lenis.scrollTo(id === "#top" ? 0 : $(id), { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) }); return; }
  if (openSheet && !e.target.closest(".sheet,.dock")) sheet(null);
});
addEventListener("keydown", (e) => e.key === "Escape" && sheet(null));
$$("[data-copy]").forEach((b) => b.addEventListener("click", () => {
  navigator.clipboard && navigator.clipboard.writeText(CONFIG.email);
  b.textContent = "Copied ✓"; setTimeout(() => (b.textContent = "Copy email"), 1600);
}));

const log = $("[data-help-log]"), chipsH = $("[data-help-chips]");
chipsH.innerHTML = CONFIG.faq.map((f, i) => `<button type="button" data-q="${i}">${f[0]}</button>`).join("");
function bubble(t, q) { const m = document.createElement("div"); m.className = "msg " + (q ? "msg--q" : "msg--a"); log.appendChild(m); if (q) m.textContent = t; else typeInto(m, t); log.scrollTop = log.scrollHeight; }
function typeInto(el, t) { let i = 0; (function k() { el.textContent = t.slice(0, (i += 2)); log.scrollTop = log.scrollHeight; if (i < t.length) setTimeout(k, 14); })(); }
function say(t) { bubble(t, false); }
function ask(q) {
  bubble(q, true);
  const w = q.toLowerCase(), hit = CONFIG.faq.find((f) => f[0].toLowerCase().split(/\W+/).filter((x) => x.length > 3).some((x) => w.includes(x)));
  setTimeout(() => say(hit ? hit[1] : `Good question — email me at ${CONFIG.email} and I'll answer properly.`), 350);
}
chipsH.addEventListener("click", (e) => { const b = e.target.closest("button"); b && ask(CONFIG.faq[+b.dataset.q][0]); });
$("[data-help-form]").addEventListener("submit", (e) => { e.preventDefault(); const i = $("[data-help-input]"); i.value.trim() && ask(i.value.trim()); i.value = ""; });

const cap = $("[data-cap]"), capP = $("p", cap);
let capTm;
document.addEventListener("click", (e) => {
  const v = e.target.closest(".nvw"); if (!v) return;
  e.stopPropagation(); $$(".nvw.is-talk").forEach((x) => x.classList.remove("is-talk"));
  v.classList.add("is-talk"); cap.classList.add("is-on");
  const t = v.dataset.say; let i = 0; clearTimeout(capTm);
  (function k() { capP.textContent = t.slice(0, ++i); if (i < t.length) capTm = setTimeout(k, 26); else capTm = setTimeout(() => { cap.classList.remove("is-on"); v.classList.remove("is-talk"); }, 2600); })();
});

const nudge = $("[data-nudge]");
setInterval(() => {
  if (performance.now() - lastScroll < 1000 || openSheet || document.body.classList.contains("is-loading")) return;
  const held = ["hero", "work", "match", "hire"].some((id) => { const s = ScrollTrigger.getById(id); return s && s.isActive && s.progress < 0.97; }) || (window.scrollY < 10);
  nudge.classList.toggle("is-dark", (ScrollTrigger.getById("hero").progress > 0.46 && ScrollTrigger.getById("hero").isActive) || !!(workST && workST.isActive));
  nudge.classList.toggle("is-on", held);
}, 250);

/* ================================================================
   BOOT — loader counts while the city is painted, then everything arrives
   ================================================================ */
function resizeMaps() {
  heroV && heroV.resize(); footV && footV.resize(); footV && footPlace();
}
let lastT = performance.now();
let lastDraw = 0;
function loop(t) {
  const dt = Math.min(64, t - lastT); lastT = t;
  rowsFrame(dt);
  // the map canvases are slow ambient motion: 30 frames a second is plenty and halves the work
  if (t - lastDraw >= 32) {
    lastDraw = t;
    if (heroActive) heroFrame(t);
    footFrame(t);
  }
  requestAnimationFrame(loop);
}

(async function boot() {
  // the city is drawn in a worker while the page comes up; it fades in when it's ready
  const cityReady = new Promise((r) => setTimeout(r, 0)).then(() => cityInWorker().catch(() => buildCity()));
  const n = $("[data-loader-n]"), bar = $("[data-loader-bar]"), o = { v: 0 };
  const count = gsap.to(o, { v: 100, duration: RM ? 0.2 : 0.8, ease: "zero", onUpdate: () => { n.textContent = Math.round(o.v); bar.style.transform = `scaleX(${o.v / 100})`; } });
  const fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve();
  await Promise.all([fonts, count.then()]);

  placeMark();
  measureRows();
  heroScroll(); workScroll(); processScroll(); matchScroll(); hireScroll(); footScroll();
  requestAnimationFrame(loop);

  $(".loader").classList.add("is-out");
  document.body.classList.remove("is-loading");
  document.body.classList.add("is-ready");
  $(".hero__t").classList.add("is-waved");
  lenis.start();
  ScrollTrigger.refresh();
  lastScroll = performance.now();

  cityReady.then((c) => {
    city = c;
    heroV = mapView(heroCv, city, () => markC, 2.0);
    footV = mapView(footCv, city, (w, h) => { const b = footBand(); return { x: w / 2, y: Math.max(h * 0.52, b.top + (b.bot - b.top) * 0.45 + 60) }; }, 1.9);
    resizeMaps();
    heroCv.classList.add("is-drawn"); footCv.classList.add("is-drawn");
  });

  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { placeMark(); resizeMaps(); measureRows(); ScrollTrigger.refresh(); }, 150); });
})();
