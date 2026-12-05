/* =========================================================
   Ravi Kumar | Portfolio
   All content that changes often lives in the data below.
   To add a project: add an object to PROJECTS.
   To hide one without deleting it: set show: false.
   ========================================================= */

const GITHUB = "https://github.com/ravikr08";

/**
 * Projects shown on the site, in any order (they are sorted newest first).
 * start / end: "YYYY-MM". level: 1 (low) or 2 (high) label row on the chart.
 * side: which side of the chart point the label sits ("right" or "left").
 */
const PROJECTS = [
  {
    id: "money-manager",
    show: true,
    name: "Money Manager",
    start: "2026-08",
    end: null,
    status: "In progress",
    summary:
      "An offline-first personal finance app for tracking money across bank accounts, wallets and credit cards. All data stays on your device.",
    points: [
      "Accounts with live balances, plus income, expense and transfer transactions.",
      "Categories, a dashboard summary and an analytics page.",
      "Planned domain-first: scope, domain model, business rules and user flows were written before any code.",
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "Dexie (IndexedDB)", "Tailwind CSS", "shadcn/ui", "Vite", "Cloudflare Workers"],
    live: "https://money-manager.ravikr08-in.workers.dev/",
    repo: `${GITHUB}/money_tracker`,
    chart: { level: 2, side: "left" },
  },
  {
    id: "voxtales",
    show: true,
    name: "VoxTales",
    start: "2026-06",
    end: null,
    status: "In progress",
    summary:
      "An AI-powered storytelling and narration app that turns story ideas into long-form audio and shareable videos, with configurable voices and narration styles.",
    points: [
      "Long-form support: handles 10,000+ words through automatic text chunking.",
      "SSML enhancement: automatically inserts pauses and adjusts pacing based on tone presets, with an option for manual SSML editing.",
      "Tone presets: Normal, Horror (slow and deep), and Storytelling (balanced).",
      "Real-time progress tracking for completed audio chunks, with non-blocking asynchronous generation and automatic retry of failed chunks.",
      "Debug mode allows individual audio chunks to be downloaded; the interface uses a minimal dark theme designed for long sessions.",
    ],
    stack: ["Python", "FastAPI", "Gemini / Vertex AI", "Google Cloud Text-to-Speech", "FFmpeg", "HTML", "CSS", "JavaScript", "Docker"],
    repo: `${GITHUB}/voxtales`,
    live: "https://voxtales-210694376316.asia-south2.run.app/",
    chart: { level: 1, side: "right" },
  },
  {
    id: "expense-tracker",
    show: true,
    name: "Expense Tracker",
    start: "2023-03",
    end: null,
    summary:
      "A React app for logging expenses and seeing where the money goes, with a year filter and a month-by-month bar chart.",
    points: [
      "Add an expense with a title, amount and date. Each one shows as a card with the date split into year, month and day.",
      "Filter expenses by year, and compare spending across months in a bar chart.",
      "Component tree planned first (form, filter, chart, expense cards), then built as small reusable components.",
    ],
    stack: ["React", "JavaScript", "CSS", "GitHub Pages"],
    live: "https://ravikr08.github.io/expense_tracker/",
    repo: `${GITHUB}/expense_tracker`,
    chart: { level: 2, side: "left" },
  },
  {
    id: "shop-here",
    show: true,
    name: "Shop Here",
    start: "2025-03",
    end: "2025-05",
    summary:
      "A full-stack online shop: browse and filter products, read reviews, and manage a cart, wishlist and orders, with a seller dashboard.",
    points: [
      "Sign-up and login with hashed passwords and JWT tokens.",
      "Products, categories, reviews, cart, wishlist, orders and payments exposed through a REST API.",
      "Product image uploads handled with Multer, and data stored in MySQL.",
    ],
    stack: ["React", "Zustand", "Tailwind CSS", "Node.js", "Express", "MySQL", "JWT", "Vite"],
    repo: `${GITHUB}/shop-here`,
    chart: { level: 1, side: "left" },
  },
  {
    id: "travel-buddy",
    show: true,
    name: "Travel Buddy",
    start: "2024-10",
    end: "2024-11",
    summary:
      "A responsive website for a travel company, with tour packages, services, a photo gallery and a booking section.",
    points: [
      "Built from small, reusable React components, one per page section.",
      "Touch-friendly image carousels for destinations and the gallery, using Swiper.",
      "Includes a written project report covering the design and build.",
    ],
    stack: ["React", "JavaScript", "Swiper", "CSS", "GitHub Pages"],
    live: "https://ravikr08.github.io/TravelBuddy/",
    repo: `${GITHUB}/TravelBuddy`,
    extra: { label: "Read the project report (PDF)", href: `${GITHUB}/TravelBuddy/blob/main/Travel-buddy-report.pdf` },
    chart: { level: 2, side: "left" },
  },
  {
    id: "chat-messenger",
    show: true,
    name: "Chat Messenger",
    start: "2022-01",
    end: "2022-02",
    summary:
      "A real-time chat app with one-to-one and group conversations. Messages appear instantly for everyone in the chat.",
    points: [
      "Search for people by name and add them to your contacts.",
      "Create group chats with several people.",
      "Unread message counts on each conversation, updated in real time with Firebase Firestore.",
    ],
    stack: ["Angular", "TypeScript", "RxJS", "Firebase Firestore", "Firebase Hosting"],
    live: "https://ravikr08.github.io/chatApp/",
    repo: `${GITHUB}/chatApp`,
    chart: { level: 2, side: "left" },
  },
  {
    id: "busiland",
    show: true,
    name: "Busiland",
    start: "2023-02",
    end: "2023-03",
    summary:
      "A landing page for a business services company, with hero, features, pricing, team, FAQ and footer sections.",
    points: [
      "Planned the component architecture first (sections, containers, cards, buttons, FAQ items), then built to that plan.",
      "Fully responsive, with a collapsible menu on mobile.",
    ],
    stack: ["React", "JavaScript", "CSS", "GitHub Pages"],
    live: "https://ravikr08.github.io/busiland/",
    repo: `${GITHUB}/busiland`,
    chart: { level: 1, side: "left" },
  },
];

/** Jobs drawn as bars under the chart axis. end: null means "present". label = short name used on the chart. */
const JOBS = [
  { name: "Bitpastel Solution Private Limited", short: "SDE Intern", target: "job-bitpastel", label: "Bitpastel", inside: true, datesLow: true, intern: true, role: "Software Engineer Intern", start: "2021-11", end: "2022-04" },
  { name: "AVRL Inc.", short: "SDE I", target: "job-avrl", label: "AVRL Inc.", role: "Software Development Engineer", start: "2022-05", end: "2023-04" },
  { name: "Vitara LLC", short: "Software Engineer", target: "job-vitara", label: "Vitara LLC", role: "Software Engineer", start: "2023-05", end: null },
  { name: "Cuemath (CueLearn Pvt. Ltd.)", short: "Intern", label: "Cuemath", inside: true, minWidth: 72, intern: true, target: "job-cuemath", role: "Programming Instructor (Intern)", start: "2021-04", end: "2021-06" },
];

/** Degrees drawn as points on the chart. Only the year is known, so they sit mid-year.
 *  The chart starts in 2021, so XII and X (2017, 2015) are listed in the Education section only. */
const EDUCATION = [
  { id: "bsc", name: "BSc Physics", sub: "2021, 70%", year: 2021, chart: { level: 1, side: "right" } },
  { id: "mca", name: "MCA, JAIN", sub: "2025, CGPA 9.4", year: 2025, chart: { level: 2, side: "right" } },
];

/* ---------- helpers ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// In-page jumps use native scrolling, so the CSS property scroll-behavior: smooth controls the motion.
function smoothScrollToEl(el) {
  el?.scrollIntoView({ block: "start" });
}

function toDecimalYear(ym) {
  const [y, m] = ym.split("-").map(Number);
  return y + (m - 1) / 12;
}
function nowDecimalYear() {
  const d = new Date();
  return d.getFullYear() + d.getMonth() / 12;
}
function formatMonth(ym) {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}
function formatRange(start, end) {
  if (!end || end === start) return formatMonth(start);
  const [sy] = start.split("-");
  const [ey, em] = end.split("-").map(Number);
  if (sy === String(ey)) return `${MONTHS[Number(start.split("-")[1]) - 1]} to ${MONTHS[em - 1]} ${ey}`;
  return `${formatMonth(start)} to ${formatMonth(end)}`;
}
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) if (c) node.append(c);
  return node;
}
const SVG_NS = "http://www.w3.org/2000/svg";
function svg(tag, attrs = {}, text) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text != null) node.textContent = text;
  return node;
}

const visibleProjects = PROJECTS.filter((p) => p.show).sort((a, b) => toDecimalYear(b.start) - toDecimalYear(a.start));

/* ---------- project list ---------- */
const ICON_LIVE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>';
const ICON_GH = '<svg class="gh-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>';
const ICON_DOC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>';

function linkWithIcon(href, label, icon) {
  const a = el("a", { href, target: "_blank", rel: "noopener" });
  a.innerHTML = icon; // static, trusted SVG markup
  a.append(document.createTextNode(label));
  return a;
}

function renderProjects() {
  const list = document.getElementById("projectList");
  if (!list) return;
  list.textContent = "";

  if (!visibleProjects.length) {
    list.append(el("li", { class: "empty-note", text: "New projects are on the way. Meanwhile, browse my repositories on GitHub." }));
    return;
  }

  for (const p of visibleProjects) {
    const titleRow = el("div", { class: "project-title-row" }, [
      el("h3", { class: "project-title", text: p.name }),
      p.status ? el("span", { class: `project-status${p.status.toLowerCase() === "in progress" ? " is-in-progress" : ""}`, text: p.status }) : null,
    ]);

    const points = p.points?.length
      ? el("ul", { class: "project-points" }, p.points.map((t) => el("li", { text: t })))
      : null;

    const stack = el("p", { class: "project-stack" }, [el("b", { text: "Built with " }), document.createTextNode(p.stack.join(", "))]);

    const links = el("div", { class: "project-links" }, [
      p.live ? linkWithIcon(p.live, "Open live site", ICON_LIVE) : null,
      p.repo ? linkWithIcon(p.repo, "View code on GitHub", ICON_GH) : null,
      p.extra ? linkWithIcon(p.extra.href, p.extra.label, ICON_DOC) : null,
    ]);

    const item = el("li", { class: "project", id: `project-${p.id}` }, [
      el("div", { class: "project-year", text: p.start.slice(0, 4) }),
      el("div", { class: "project-main" }, [titleRow, el("p", { class: "project-desc", text: p.summary }), points, stack, links]),
    ]);
    list.append(item);
  }
}

/* ---------- journey chart ---------- */
function renderJourneyHorizontal() {
  const chart = document.getElementById("journeyChart");
  const figure = chart?.closest(".journey");
  const tip = document.getElementById("journeyTip");
  if (!chart) return;

  const W = 1000;
  const H = 320;
  const PAD_L = 24;
  const PAD_R = 24;
  const AXIS_Y = 200;
  const LEVEL_Y = { 1: 138, 2: 76 };
  const startYear = 2021;
  const endYear = Math.max(2027, Math.floor(nowDecimalYear()) + 1);
  const now = nowDecimalYear();
  const x = (t) => PAD_L + ((t - startYear) / (endYear - startYear)) * (W - PAD_L - PAD_R);

  chart.setAttribute("viewBox", `0 0 ${W} ${H}`);
  chart.textContent = "";

  // year gridlines and labels
  for (let y = startYear; y < endYear; y++) {
    chart.append(svg("line", { class: "jc-grid", x1: x(y), x2: x(y), y1: 30, y2: AXIS_Y }));
    const anchor = y === startYear ? "start" : "middle";
    chart.append(svg("text", { class: "jc-tick-label", x: x(y), y: 304, "text-anchor": anchor }, String(y)));
  }

  // axis: from the first year to today
  const axis = svg("line", { class: "jc-axis", x1: x(startYear), x2: x(now), y1: AXIS_Y, y2: AXIS_Y });
  axis.style.setProperty("--len", String(x(now) - x(startYear)));
  chart.append(axis);
  chart.append(svg("circle", { cx: x(now), cy: AXIS_Y, r: 4, fill: "currentColor", class: "jc-now-dot" }));
  chart.append(svg("text", { class: "jc-now", x: x(now), y: 304, "text-anchor": "end" }, "Now"));

  // jobs as bars below the axis
  JOBS.forEach((job, i) => {
    const s = toDecimalYear(job.start);
    const e = job.end ? toDecimalYear(job.end) + 1 / 12 : now;
    const x1 = x(s);
    const width = Math.max(job.minWidth || 4, x(e) - x1 - 3);
    const g = svg("g", { class: job.intern ? "jc-job jc-intern" : "jc-job" });
    if (job.target) {
      g.classList.add("jc-clickable");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "link");
      g.setAttribute("aria-label", `${job.role}, ${job.name}. Go to details.`);
      const goJob = () => smoothScrollToEl(document.getElementById(job.target));
      const flashJob = () => {
        const target = document.getElementById(job.target);
        if (!target) return;
        target.classList.add("is-flash");
        setTimeout(() => target.classList.remove("is-flash"), 1600);
      };
      g.addEventListener("click", () => { goJob(); flashJob(); });
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goJob();
          flashJob();
        }
      });
    }
    g.style.setProperty("--delay", `${0.35 + i * 0.15}s`);
    g.append(svg("title", {}, `${job.role}, ${job.name}: ${formatRange(job.start, job.end || "")}${job.end ? "" : " to present"}`));
    g.append(svg("rect", { class: "jc-job-bar", x: x1, y: AXIS_Y + 16, width, height: 24, rx: 4 }));
    const text = job.label || job.name;
    const dates = `${formatRange(job.start, job.end || "")}${job.end ? "" : " to present"}`;
    const fitsInside = job.inside || width > text.length * 8 + 20;
    if (fitsInside) {
      g.append(svg("text", { class: "jc-job-label", x: x1 + 10, y: AXIS_Y + 32.5 }, text));
      g.append(svg("text", { class: "jc-job-dates", x: x1, y: AXIS_Y + (job.datesLow ? 71 : 56) }, dates));
    } else {
      const ox = job.labelEnd ? x1 + width : x1; // short bars next to a neighbour: right-align the label
      const oa = job.labelEnd ? "end" : "start";
      g.append(svg("text", { class: "jc-job-label-out", x: ox, y: AXIS_Y + 56, "text-anchor": oa }, text));
      g.append(svg("text", { class: "jc-job-dates", x: ox, y: AXIS_Y + 71, "text-anchor": oa }, dates));
    }
    chart.append(g);
  });

  // points: projects and education, sorted by time for the load sequence
  const points = [
    ...visibleProjects.filter((p) => p.chart !== null).map((p) => ({
      kind: "project",
      t: toDecimalYear(p.start),
      name: p.name,
      sub: formatRange(p.start, p.end),
      target: `project-${p.id}`,
      detail: p.summary,
      chart: p.chart || { level: 1, side: "right" },
    })),
    ...EDUCATION.map((ed) => ({
      kind: "edu",
      t: ed.year + 0.45,
      name: ed.name,
      sub: ed.sub,
      target: "education",
      detail: "Read more in the Education section.",
      chart: ed.chart,
    })),
  ].sort((a, b) => a.t - b.t);

  points.forEach((pt, i) => {
    const px = x(pt.t);
    const py = LEVEL_Y[pt.chart.level] || LEVEL_Y[1];
    // titles sit above the dot, centred on it, so neighbouring labels stay apart
    const tx = px;
    const anchor = "middle";

    const g = svg("g", {
      class: "jc-point",
      tabindex: "0",
      role: "link",
      "aria-label": `${pt.name}, ${pt.sub}. Go to details.`,
    });
    g.style.setProperty("--delay", `${0.6 + i * 0.12}s`);

    const labelWidth = Math.max(pt.name.length * 8.4, pt.sub.length * 6.6) + 24;
    g.append(svg("rect", {
      class: "jc-hit",
      x: px - labelWidth / 2,
      y: py - 44,
      width: labelWidth,
      height: 56,
    }));
    g.append(svg("line", { class: `jc-stem jc-${pt.kind}`, x1: px, x2: px, y1: AXIS_Y, y2: py }));
    g.append(svg("circle", { class: `jc-dot jc-${pt.kind}`, cx: px, cy: py, r: 7 }));
    g.append(svg("text", { class: "jc-label", x: tx, y: py - 28, "text-anchor": anchor }, pt.name));
    g.append(svg("text", { class: "jc-sub", x: tx, y: py - 13, "text-anchor": anchor }, pt.sub));

    const showTip = () => {
      if (!tip) return;
      tip.textContent = "";
      tip.append(el("strong", { text: pt.name }), document.createTextNode(`, ${pt.sub}. ${pt.detail}`));
    };
    const go = () => {
      const target = document.getElementById(pt.target);
      if (!target) return;
      smoothScrollToEl(target);
      if (target.classList.contains("project")) {
        target.classList.add("is-flash");
        setTimeout(() => target.classList.remove("is-flash"), 1600);
      }
    };

    g.addEventListener("mouseenter", showTip);
    g.addEventListener("focus", showTip);
    g.addEventListener("click", go);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
    chart.append(g);
  });

  // default hint: phones get a swipe hint because the chart scrolls sideways there
  const scroller = chart.parentElement;
  const setHint = () => {
    if (!tip) return;
    tip.textContent = scroller.scrollWidth > scroller.clientWidth + 1
      ? "Swipe sideways to see the whole timeline. Tap a point to jump to it."
      : "Tip: hover or tab through the points for a short summary.";
  };
  setHint();
  window.addEventListener("resize", setHint, { passive: true });

  // one orchestrated load moment
  if (figure && !reduceMotion) {
    figure.classList.add("is-animating");
    const total = 0.6 + points.length * 0.12 + 0.6;
    setTimeout(() => figure.classList.remove("is-animating"), total * 1000);
  }
}

/** Phone: a vertical timeline. Years sit on a central axis; jobs are thick bars on the left with
 *  their details beside them; projects and degrees branch right with a dotted connector, and their
 *  titles sit under the dot. Dots move down where needed so titles never collide, and year pills
 *  are drawn last so they sit over any dotted lines. */
function renderJourneyVertical() {
  const chart = document.getElementById("journeyChart");
  const figure = chart?.closest(".journey");
  const tip = document.getElementById("journeyTip");
  if (!chart) return;

  const W = 380;
  const TOP = 26;
  const BOTTOM = 26;
  const PPY = 120;           // pixels per year
  const BAR_X = 110;         // job bars, 35px thick
  const BAR_W = 35;
  const AXIS_X = 182;        // the central axis
  const PILL_W = 48;
  const DOT_NEAR = 222;      // how far a point sits from the axis: a near and a far column
  const DOT_FAR = 246;
  const startYear = 2021;
  const endYear = Math.max(2027, Math.floor(nowDecimalYear()) + 1);
  const now = nowDecimalYear();
  const y = (t) => TOP + (t - startYear) * PPY;
  const H = TOP + (endYear - startYear) * PPY + BOTTOM;
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const short = (ym) => {
    const [yr, mo] = ym.split("-").map(Number);
    return `${MON[mo - 1]} '${String(yr).slice(2)}`;
  };

  chart.setAttribute("viewBox", `0 0 ${W} ${H}`);
  chart.textContent = "";

  // the axis and dotted year lines (pills are drawn last, on top of everything)
  chart.append(svg("line", { class: "jc-axis", x1: AXIS_X, x2: AXIS_X, y1: TOP, y2: y(now) }));
  for (let yr = startYear; yr < endYear; yr++) {
    chart.append(svg("line", { class: "jc-grid jc-grid-dash", x1: AXIS_X + PILL_W / 2, x2: W, y1: y(yr), y2: y(yr) }));
  }

  // jobs: thick bars with their details to the left
  JOBS.forEach((job, i) => {
    const s0 = toDecimalYear(job.start);
    const e0 = job.end ? toDecimalYear(job.end) + 1 / 12 : now;
    const y1 = y(s0);
    const h = Math.max(50, y(e0) - y1 - 3);
    const g = svg("g", { class: job.intern ? "jc-job jc-intern" : "jc-job" });
    g.style.setProperty("--delay", `${0.35 + i * 0.15}s`);
    g.append(svg("title", {}, `${job.role}, ${job.name}: ${formatRange(job.start, job.end || "")}${job.end ? "" : " to present"}`));
    g.append(svg("rect", { class: "jc-job-bar", x: BAR_X, y: y1, width: BAR_W, height: h, rx: 4 }));

    const dates = job.end ? `${short(job.start)} – ${short(job.end)}` : `${short(job.start)} – Present`;
    const lines = [
      ["jc-job-role", job.short || job.role],
      ["jc-job-co", job.label || job.name],
      ["jc-job-when", dates],
    ];
    const top = y1 + Math.max(12, (h - 26) / 2 + 11);
    lines.forEach(([cls, text], k) => {
      g.append(svg("text", { class: cls, x: 0, y: top + k * 13 }, text));
    });

    if (job.target) {
      g.classList.add("jc-clickable");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "link");
      g.setAttribute("aria-label", `${job.role}, ${job.name}. Go to details.`);
      const go = () => document.getElementById(job.target)?.scrollIntoView({ block: "start" });
      g.addEventListener("click", go);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    }
    chart.append(g);
  });

  // points: projects and degrees to the right of the axis
  const points = [
    ...visibleProjects.map((p) => ({
      kind: "project",
      t: toDecimalYear(p.start),
      name: p.name,
      sub: formatRange(p.start, p.end),
      target: `project-${p.id}`,
      detail: p.summary,
    })),
    ...EDUCATION.map((ed) => ({
      kind: "edu",
      t: ed.year + 0.45,
      name: ed.name,
      sub: ed.sub,
      target: "education",
      detail: "Read more in the Education section.",
    })),
  ].sort((a, b) => a.t - b.t);

  // Every dot sits at its true year. Where two points are close in time, one moves out to the far
  // column and/or its title moves above the dot, so no title, dot or connector collides.
  const textW = (pt) => Math.max(pt.name.length * 7.8, pt.sub.length * 6.6) + 4;
  const placed = []; // boxes already on the chart: { x1, x2, y1, y2 } and connectors { x1, x2, y }
  const hits = (box, pad = 2) => placed.some((p) => {
    if (p.dot) {
      // a dot is a small square around its centre
      return !(box.x2 + pad < p.dot.x - 7 || box.x1 - pad > p.dot.x + 7 || box.y2 + pad < p.dot.y - 7 || box.y1 - pad > p.dot.y + 7);
    }
    if (p.connector) {
      // a horizontal connector: crossing a label box is a clash
      return p.connector.y >= box.y1 - pad && p.connector.y <= box.y2 + pad && p.connector.x2 >= box.x1 - pad && p.connector.x1 <= box.x2 + pad;
    }
    return !(box.x2 + pad < p.x1 || box.x1 - pad > p.x2 || box.y2 + pad < p.y1 || box.y1 - pad > p.y2);
  });

  const placements = points.map((pt, i) => {
    const trueY = y(pt.t);
    const w = textW(pt);
    const options = [
      { dx: DOT_NEAR, side: "above" },
      { dx: DOT_NEAR, side: "below" },
      { dx: DOT_FAR, side: "above" },
      { dx: DOT_FAR, side: "below" },
    ];
    let chosen = null;
    for (const o of options) {
      const lx = o.dx + 8;
      const box = o.side === "above"
        ? { x1: lx, x2: lx + w, y1: trueY - 26, y2: trueY - 6 }
        : { x1: lx, x2: lx + w, y1: trueY + 8, y2: trueY + 38 };
      const dot = { x: o.dx, y: trueY };
      const conn = { x1: AXIS_X, x2: o.dx, y: trueY };
      const clash = hits(box) || hits({ x1: o.dx - 7, x2: o.dx + 7, y1: trueY - 7, y2: trueY + 7 }) ||
        placed.some((p) => p.connector && p.connector.y >= box.y1 - 2 && p.connector.y <= box.y2 + 2 && p.connector.x2 >= box.x1 - 2 && p.connector.x1 <= box.x2 + 2);
      if (!clash) {
        chosen = { ...o, box, dot, conn };
        break;
      }
    }
    if (!chosen) {
      const o = options[options.length - 1];
      const lx = o.dx + 8;
      chosen = { ...o, box: { x1: lx, x2: lx + w, y1: trueY + 8, y2: trueY + 38 }, dot: { x: o.dx, y: trueY }, conn: { x1: AXIS_X, x2: o.dx, y: trueY } };
    }
    placed.push({ ...chosen.box }, { dot: chosen.dot }, { connector: chosen.conn });
    return { pt, i, trueY, ...chosen };
  });

  placements.forEach(({ pt, i, trueY, dx, side, box }) => {
    const lx = box.x1;
    const titleY = side === "above" ? trueY - 19 : trueY + 20;
    const subY = side === "above" ? trueY - 7 : trueY + 35;
    const g = svg("g", { class: "jc-point", tabindex: "0", role: "link", "aria-label": `${pt.name}, ${pt.sub}. Go to details.` });
    g.style.setProperty("--delay", `${0.6 + i * 0.12}s`);
    g.append(svg("rect", { class: "jc-hit", x: box.x1 - 4, y: box.y1 - 2, width: box.x2 - box.x1 + 8, height: box.y2 - box.y1 + 4 }));
    g.append(svg("path", {
      class: `jc-stem jc-${pt.kind}`,
      fill: "none",
      d: `M ${AXIS_X} ${trueY} H ${dx}`,
    }));
    g.append(svg("circle", { class: `jc-dot jc-${pt.kind}`, cx: dx, cy: trueY, r: 6 }));
    g.append(svg("text", { class: "jc-label", x: lx, y: titleY }, pt.name));
    g.append(svg("text", { class: "jc-sub", x: lx, y: subY }, pt.sub));

    const showTip = () => {
      if (!tip) return;
      tip.textContent = "";
      tip.append(el("strong", { text: pt.name }), document.createTextNode(`, ${pt.sub}. ${pt.detail}`));
    };
    const go = () => {
      const target = document.getElementById(pt.target);
      if (!target) return;
      target.scrollIntoView({ block: "start" });
      if (target.classList.contains("project")) {
        target.classList.add("is-flash");
        setTimeout(() => target.classList.remove("is-flash"), 1600);
      }
    };
    g.addEventListener("mouseenter", showTip);
    g.addEventListener("focus", showTip);
    g.addEventListener("click", go);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
    chart.append(g);
  });

  // year pills last, so they sit over any dotted line that crosses them
  const pill = (yy, text) => {
    chart.append(svg("rect", { class: "jc-pill", x: AXIS_X - PILL_W / 2, y: yy - 11, width: PILL_W, height: 22, rx: 11 }));
    chart.append(svg("text", { class: "jc-pill-text", x: AXIS_X, y: yy + 4, "text-anchor": "middle" }, text));
  };
  for (let yr = startYear; yr < endYear; yr++) pill(y(yr), String(yr));
  pill(y(now), "Now");

  if (tip) tip.textContent = "Tap a point or a bar to jump to it.";
  if (figure && !reduceMotion) {
    figure.classList.add("is-animating");
    const total = 0.6 + points.length * 0.12 + 0.6;
    setTimeout(() => figure.classList.remove("is-animating"), total * 1000);
  }
}

/** Desktop gets the horizontal timeline; phones get the same chart turned on its side. */
const phoneQuery = window.matchMedia("(max-width: 600px)");
function renderJourney() {
  if (phoneQuery.matches) renderJourneyVertical();
  else renderJourneyHorizontal();
}
phoneQuery.addEventListener?.("change", renderJourney);


/* ---------- header, menu, active section ---------- */
function initNav() {
  const header = document.getElementById("siteHeader");
  const menuBtn = document.getElementById("menuBtn");
  const links = document.getElementById("navLinks");

  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const closeMenu = () => {
    links?.classList.remove("is-open");
    menuBtn?.setAttribute("aria-expanded", "false");
    menuBtn?.setAttribute("aria-label", "Open menu");
  };
  menuBtn?.addEventListener("click", () => {
    const open = !links.classList.contains("is-open");
    links.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

  // highlight the nav link for the section in view
  const navMap = new Map();
  links?.querySelectorAll('a[href^="#"]').forEach((a) => navMap.set(a.getAttribute("href").slice(1), a));
  // scroll-based, so short sections like Skills still get their turn.
  const order = ["top", "work", "projects", "skills", "education", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.35;
    let current = order[0];
    for (const s of order) if (s.getBoundingClientRect().top <= line) current = s;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = order[order.length - 1];
    navMap.forEach((a, id) => a.classList.toggle("is-active", id === current.id));
  };
  const onSpy = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", onSpy, { passive: true });
  window.addEventListener("resize", onSpy, { passive: true });
  update();
}

/* ---------- theme ---------- */
function initTheme() {
  const btn = document.getElementById("themeToggle");
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const current = () => root.getAttribute("data-theme") || (systemDark.matches ? "dark" : "light");
  const label = () => btn?.setAttribute("aria-label", current() === "dark" ? "Switch to light theme" : "Switch to dark theme");
  label();

  btn?.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage unavailable: theme still changes for this visit */
    }
    label();
  });
  systemDark.addEventListener?.("change", label);
}

/* ---------- copy email ---------- */
function toast(message) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = message;
  t.classList.add("is-shown");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("is-shown"), 2200);
}

function initCopy() {
  const btn = document.getElementById("copyEmail");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      toast("Email copied");
    } catch (e) {
      // fallback for browsers without clipboard access
      const field = el("textarea", { readonly: "" });
      field.value = email;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const ok = document.execCommand && document.execCommand("copy");
      field.remove();
      toast(ok ? "Email copied" : `Copy failed. The address is ${email}`);
    }
  });
}

/* ---------- boot ---------- */
document.getElementById("year").textContent = String(new Date().getFullYear());
renderProjects();
renderJourney();
initNav();
initTheme();
initCopy();
