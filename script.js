/* ==========================================================================
   Tarun Tripathi — Portfolio Interactions
   Pure Vanilla JS · Zero Build Tools · Accessible Modals & Tabs
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Project Data (verified from GitHub repositories & Resume)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: "unisum",
      title: "UniSum — Multi-Source RAG",
      category: "ai",
      categoryLabel: "AI & RAG",
      metric: "B.Tech Major",
      desc: "Team-built multi-source RAG assistant for PDFs, public webpages and YouTube captions, with a hosted Streamlit demo.",
      summary:
        "B.Tech (AI & ML) major project at LNCT Bhopal (2025–26), built by a team of 3. My documented contribution covers the RAG pipeline: text chunking, embeddings, vector retrieval and grounded prompting. The repository retains the original local FastAPI + ChromaDB path and adds a separate cloud Streamlit path using Supabase PostgreSQL with pgvector and Gemini.",
      highlights: [
        "RAG pipeline contribution: RecursiveCharacterTextSplitter with 450-character chunks and 50-character overlap.",
        "Shared embedding model: all-MiniLM-L6-v2 (384 dimensions); the cloud path generates embeddings with FastEmbed/ONNX.",
        "Cloud deployment path: redesigned light-mode Streamlit workspace (Enter-to-submit queries, per-source Q&A history, live session sources sidebar), Supabase PostgreSQL + pgvector similarity retrieval, and Gemini answer generation.",
        "Original local path remains available separately: FastAPI + ChromaDB with DeepSeek-R1 through Hugging Face.",
        "Includes an interactive GitHub Pages showcase site; public demo has usage limits and is intended for non-confidential sample material."
      ],
      tags: ["Python", "Streamlit", "Supabase", "pgvector", "PostgreSQL", "FastEmbed", "Gemini", "FastAPI (local)", "ChromaDB (local)", "DeepSeek-R1 (local)", "LangChain", "PyMuPDF"],
      repo: "https://github.com/tarun-tripathi/UniSum",
      demo: "https://unisum.streamlit.app/",
      showcase: "https://tarun-tripathi.github.io/UniSum/"
    },
    {
      id: "simplifiq",
      title: "SimplifIQ Lead Automation",
      category: "systems",
      categoryLabel: "Automation",
      metric: "End-to-End",
      desc: "Automated lead pipeline that scrapes a prospect's site, generates a structured Gemini audit PDF, and emails it automatically.",
      summary:
        "Built as a technical assessment for SimplifIQ. Submitting the FastAPI form validates input via Pydantic, scrapes homepage/about/services metadata, prompts Gemini 2.5 Flash for a structured JSON audit, renders a multi-page PDF via WeasyPrint, and delivers it over Gmail SMTP.",
      highlights: [
        "Scrapes company tech stack, social links, and founding details using requests and BeautifulSoup4.",
        "Generates structured executive summaries, pain points, five prioritised recommendations, and quick wins.",
        "Renders styled Jinja2 HTML templates into PDF reports with WeasyPrint and optional Google Drive archiving.",
        "Logs submission timestamps and report delivery status optionally to Google Sheets."
      ],
      tags: ["Python", "FastAPI", "BeautifulSoup4", "Gemini 2.5 Flash", "Jinja2", "WeasyPrint"],
      repo: "https://github.com/tarun-tripathi/simplifiq-lead-automation",
      demo: null
    },
    {
      id: "house-price",
      title: "House Price Prediction (ML)",
      category: "data",
      categoryLabel: "Data & ML",
      metric: "R² 0.805",
      desc: "Supervised regression study on 20,640 California Housing districts comparing Linear Regression, Decision Tree, and Random Forest.",
      summary:
        "End-to-end regression workflow comparing linear and tree-based models on the California Housing dataset (8 features, 80/20 split, random_state=42). Random Forest reduced RMSE to 0.505 (~$50k error) and explained roughly 80.5% of target variance.",
      highlights: [
        "Performed exploratory data analysis with summary statistics, distributions, and correlation heatmaps.",
        "Applied StandardScaler for Linear Regression and evaluated all three models on identical held-out test splits.",
        "Random Forest (100 trees) outperformed Decision Tree (RMSE 0.704, R² 0.622) and Linear Regression (RMSE 0.746, R² 0.576).",
        "Notebook runs cleanly locally or directly inside Google Colab."
      ],
      tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      repo: "https://github.com/tarun-tripathi/house-price-prediction-ml",
      demo: null
    },
    {
      id: "student-perf",
      title: "Student Performance Analysis",
      category: "data",
      categoryLabel: "Data & ML",
      metric: "RMSE ~1.15",
      desc: "Exploratory analysis and explainable Linear Regression model predicting final student grades (G3) on the UCI dataset.",
      summary:
        "Implements a transparent, interpretable machine learning workflow on the Portuguese student performance dataset (`student-por.csv`) covering study time, absences, past failures, and prior exam grades (G1, G2).",
      highlights: [
        "Checked missing values, analysed grade distributions, and selected key numerical predictors.",
        "Trained a Linear Regression model achieving ~1.15 RMSE on predicting final grade G3.",
        "Examined model coefficients to explain feature impact, highlighting prior grade G2 as the strongest signal."
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Jupyter"],
      repo: "https://github.com/tarun-tripathi/student-performance-analysis",
      demo: null
    },
    {
      id: "dominos",
      title: "Domino's Ordering System",
      category: "oop",
      categoryLabel: "Python OOP",
      metric: "OOP + SQLite",
      desc: "Complete CLI ordering workflow with OOP domain classes, normalised 4-table SQLite schema, 5% GST billing, and file receipts.",
      summary:
        "An educational food-ordering system combining object-oriented architecture with relational database transactions. Reads the menu from CSV into SQLite, validates customer details, writes orders atomically, and outputs formatted receipt text files.",
      highlights: [
        "Separated responsibilities across MenuItem, Customer, Order (pricing rules), and Database (SQLite persistence).",
        "Normalised schema with 4 related tables (menu, customers, orders, order_items), foreign keys, and JOIN history queries.",
        "Custom exception hierarchy (OrderError, MenuItemNotFound, InvalidQuantity, EmptyOrder) and unit test coverage."
      ],
      tags: ["Python", "OOP", "SQLite", "CSV I/O", "Transactions", "unittest"],
      repo: "https://github.com/tarun-tripathi/dominos-ordering-system",
      demo: null
    },
    {
      id: "banking",
      title: "Banking System",
      category: "oop",
      categoryLabel: "Python OOP",
      metric: "4 OOP Pillars",
      desc: "Object-oriented account management demonstrating abstraction, encapsulation, inheritance, and polymorphism with unit tests.",
      summary:
        "Models savings and current accounts inside a Bank coordinator using Python's abstract base classes, private state exposed via read-only properties, custom exceptions, and per-account transaction histories.",
      highlights: [
        "Abstract Account base class with SavingsAccount (Rs 500 min balance, 4% annual interest) and CurrentAccount (Rs -10,000 overdraft, Rs 100 fee).",
        "Polymorphic withdraw() and month_end() methods enforce account-specific business rules cleanly.",
        "Verified with unittest covering transfers, overdrafts, fees, interest, and validation failures."
      ],
      tags: ["Python", "OOP", "ABC", "Custom Exceptions", "unittest"],
      repo: "https://github.com/tarun-tripathi/banking-system",
      demo: null
    },
    {
      id: "finance",
      title: "Personal Finance Tracker",
      category: "oop",
      categoryLabel: "Python OOP",
      metric: "Zero Deps",
      desc: "CLI income and expense tracker using Decimal for exact money arithmetic, CSV persistence, and deep-copy what-if simulations.",
      summary:
        "A dependency-free Python finance utility that eliminates floating-point rounding bugs using Decimal, validates dates and amounts strictly, summarises spending by category, and lets users test hypothetical expenses safely.",
      highlights: [
        "Uses Decimal arithmetic (0.1 + 0.2 === 0.30) with strict to_money() and to_date() parsers.",
        "Contrasts shallow copy (Tracker.view) vs deep copy (Tracker.simulate_expense) so simulations never mutate saved records.",
        "Persists data cleanly via csv.DictWriter and csv.DictReader with accompanying unittest suite."
      ],
      tags: ["Python", "Decimal", "CSV", "Deep Copy", "unittest"],
      repo: "https://github.com/tarun-tripathi/personal-finance-tracker",
      demo: null
    },
    {
      id: "atm",
      title: "ATM System",
      category: "oop",
      categoryLabel: "Python OOP",
      metric: "Modular CLI",
      desc: "Modular ATM simulator with 3-attempt PIN lockout, daily withdrawal limits, mini statements, and dependency injection for tests.",
      summary:
        "Refactors banking workflows into focused, pure-logic functions decoupled from terminal I/O so business rules (PIN lockout, daily limit, overdraft checks) are straightforward to verify with automated tests.",
      highlights: [
        "PIN authentication locks the card after 3 failed attempts; supports 4-digit PIN updates.",
        "Enforces a Rs 20,000 daily withdrawal limit, rejects negative inputs, and tracks last 5 transactions.",
        "Uses dependency injection (passing read_pin) inside authenticate() for deterministic unit testing."
      ],
      tags: ["Python", "Modular Design", "Exception Handling", "unittest"],
      repo: "https://github.com/tarun-tripathi/atm-system",
      demo: null
    },
    {
      id: "marks",
      title: "Student Marks Manager",
      category: "oop",
      categoryLabel: "Python OOP",
      metric: "CLI Utility",
      desc: "Academic record manager with input validation, nested dictionary storage, subject updates, grade bands, and topper reports.",
      summary:
        "Command-line tool tracking marks across Maths, Science, English, and Computer with strict 0–100 validation, duplicate-name checks, and formatted grade summaries separated from I/O loops.",
      highlights: [
        "Stores records as dictionaries of dictionaries with safe update flows for individual subjects.",
        "Computes averages, assigns grade bands from A+ (≥90) to F (<50), and identifies the class topper.",
        "Backed by unit tests covering validation boundaries and report formatting."
      ],
      tags: ["Python", "Functions", "Data Structures", "unittest"],
      repo: "https://github.com/tarun-tripathi/student-marks-manager",
      demo: null
    },
    {
      id: "practice-hub",
      title: "Practice Hub (30 Programs)",
      category: "data",
      categoryLabel: "Data & ML",
      metric: "3 Levels",
      desc: "Curated progression of 30 standalone Python exercises from core fundamentals to Pandas, SQLite, Flask, NLP, CV, and RAG.",
      summary:
        "Three-tier self-contained practice collection designed to build muscle memory across core Python, data libraries, APIs, and applied AI prototypes.",
      highlights: [
        "Level 1 (Basics): calculators, CSV sorters, loggers, JSON contact book, and bank account classes.",
        "Level 2 (Intermediate): Pandas dashboards, data cleaning, SQLite registration, Flask REST API, Matplotlib viz, and multithreaded downloads.",
        "Level 3 (Advanced): scikit-learn classifier, spaCy resume parser, OpenCV attendance, LangChain PDF RAG, and LSTM forecasting."
      ],
      tags: ["Python", "Pandas", "SQLite", "Flask", "scikit-learn", "NLP"],
      repo: "https://github.com/tarun-tripathi/practice-hub",
      demo: null
    },
    {
      id: "python-projects",
      title: "Maze Path Finder & Mini Games",
      category: "oop",
      categoryLabel: "Python OOP",
      metric: "BFS + curses",
      desc: "Algorithmic mini-projects featuring a terminal-animated BFS shortest-path maze solver and Snake Water Gun game.",
      summary:
        "Collection of smaller exploratory Python scripts focused on graph traversal and control-flow logic, alongside links to the five larger standalone OOP repositories.",
      highlights: [
        "Path Finder in a Maze implements Breadth-First Search (BFS) shortest path with live terminal animation via curses.",
        "Snake Water Gun implements clean numerical outcome mapping for rock-paper-scissors gameplay."
      ],
      tags: ["Python", "BFS Algorithm", "curses", "CLI"],
      repo: "https://github.com/tarun-tripathi/Python-projects",
      demo: null
    },
    {
      id: "python-mastery",
      title: "Python Mastery Practice",
      category: "oop",
      categoryLabel: "Python",
      metric: "605 Questions",
      desc: "Question bank in 30 sections, from Python fundamentals to interview-style coding, with automatic tests and answers.",
      summary:
        "A structured Python practice repository that can be used in Google Colab or locally. Learners fill in empty functions, run pytest to check them, and compare with the provided solutions.",
      highlights: [
        "605 questions across 30 sections, 401 of them with automatic pytest checks.",
        "Covers fundamentals, data structures, OOP, decorators, generators, file and exception handling, and SQL connectivity.",
        "Includes a Colab notebook, separate question and solution files, and theory questions."
      ],
      tags: ["Python", "pytest", "Google Colab", "Jupyter"],
      repo: "https://github.com/tarun-tripathi/python-mastery-practice",
      demo: null
    }
  ];

  /* ------------------------------------------------------------------------
     2. Render Projects Grid + Filter Counts
     ------------------------------------------------------------------------ */
  const grid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  const counts = { all: PROJECTS.length, ai: 0, data: 0, oop: 0, systems: 0 };
  PROJECTS.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  document.querySelectorAll("[data-count]").forEach((el) => {
    const key = el.getAttribute("data-count");
    el.textContent = counts[key] ?? 0;
  });

  function renderProjects(filter = "all") {
    if (!grid) return;
    grid.innerHTML = PROJECTS.map((p) => {
      const hidden = filter !== "all" && p.category !== filter;
      const tagsHtml = p.tags
        .slice(0, 4)
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join("");

      return `
        <article class="project-card${hidden ? " hidden" : ""}" data-category="${escapeHtml(p.category)}">
          <div>
            <div class="project-card-top">
              <span class="project-category">${escapeHtml(p.categoryLabel)}</span>
              <span class="project-metric tabular">${escapeHtml(p.metric)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-desc">${escapeHtml(p.desc)}</p>
          </div>

          <div class="project-footer">
            <div class="case-tags">${tagsHtml}</div>
            <div class="project-links">
              <button class="detail-trigger" type="button" data-project-id="${escapeHtml(p.id)}">
                Details →
              </button>
              ${p.demo ? `<a href="${escapeHtml(p.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
              <a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener">
                GitHub ↗
              </a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  renderProjects("all");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      grid.querySelectorAll(".project-card").forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. Project Detail Modal (accessible, Escape closes, restores focus)
     ------------------------------------------------------------------------ */
  const backdrop = document.getElementById("project-modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalActions = document.getElementById("modal-actions");
  let lastTrigger = null;

  function openModal(projectId, triggerEl) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !backdrop) return;
    lastTrigger = triggerEl || null;

    modalCategory.textContent = `${project.categoryLabel} · ${project.metric}`;
    if (project.showcase) {
      modalTitle.innerHTML = `<span class="modal-title-text">${escapeHtml(project.title)}</span><a class="btn btn-secondary btn-sm modal-title-showcase" href="${escapeHtml(project.showcase)}" target="_blank" rel="noopener">Showcase ↗</a>`;
    } else {
      modalTitle.textContent = project.title;
    }
    modalSummary.textContent = project.summary;
    modalHighlights.innerHTML = project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    modalTags.innerHTML = project.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

    const actions = [];
    if (project.id === "unisum" && project.demo) {
      actions.push(`<a class="btn btn-primary btn-sm" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>`);
      actions.push(`<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener">View Repository on GitHub ↗</a>`);
    } else {
      actions.push(`<a class="btn btn-primary btn-sm" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener">View Repository on GitHub ↗</a>`);
      if (project.demo) {
        actions.push(`<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>`);
      }
    }
    actions.push(`<button class="btn btn-secondary btn-sm" type="button" id="modal-dismiss-btn">Close</button>`);
    modalActions.innerHTML = actions.join("");

    document.getElementById("modal-dismiss-btn")?.addEventListener("click", closeModal);

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  grid?.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-project-id]");
    if (!trigger) return;
    openModal(trigger.getAttribute("data-project-id"), trigger);
  });

  modalClose?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop?.classList.contains("open")) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     4. MTSL Intel Screenshot Switcher (preloaded crossfade)
     ------------------------------------------------------------------------ */
  const SHOTS = {
    dashboard: {
      el: document.getElementById("mtsl-shot-dashboard"),
      caption: "Budget breakdowns by company, region, fiscal year, and investment category (illustrative data)."
    },
    chatbot: {
      el: document.getElementById("mtsl-shot-chatbot"),
      caption: "Multilingual conversational interface translating natural-language prompts into read-only SQL."
    }
  };

  const shotCaption = document.getElementById("mtsl-caption");
  const viewTabs = document.querySelectorAll(".view-tab");

  viewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-shot");
      const data = SHOTS[key];
      if (!data || !data.el) return;

      viewTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      Object.entries(SHOTS).forEach(([k, item]) => {
        if (item.el) item.el.classList.toggle("active", k === key);
      });
      if (shotCaption) shotCaption.textContent = data.caption;
    });
  });

  /* ------------------------------------------------------------------------
     5. Multilingual NLP-to-SQL Illustrative Preview
     ------------------------------------------------------------------------ */
  const SQL_EXAMPLES = {
    en: {
      question: "“Top 5 plants by total budget in FY 2025/26”",
      route: "Route: Rule-based intent parser → PostgreSQL read-only",
      sql: `<span class="cm">-- Illustrative SQL preview (English)</span>
<span class="kw">SELECT</span> i.plant_name,
       <span class="kw">SUM</span>(b.budget_amount) <span class="kw">AS</span> total_budget
<span class="kw">FROM</span> investments i
<span class="kw">JOIN</span> investment_budget b <span class="kw">ON</span> b.investment_id = i.id
<span class="kw">WHERE</span> b.fiscal_year = <span class="str">'FY 2025/26'</span>
<span class="kw">GROUP BY</span> i.plant_name
<span class="kw">ORDER BY</span> total_budget <span class="kw">DESC</span>
<span class="kw">LIMIT</span> 5;`
    },
    hi: {
      question: "“FY 2025/26 में हर क्षेत्र का कुल बजट बताएं”",
      route: "Route: Rule-based intent parser / Gemini fallback → read-only SQL",
      sql: `<span class="cm">-- Illustrative SQL preview (Hindi)</span>
<span class="kw">SELECT</span> i.region,
       <span class="kw">SUM</span>(b.budget_amount) <span class="kw">AS</span> total_budget
<span class="kw">FROM</span> investments i
<span class="kw">JOIN</span> investment_budget b <span class="kw">ON</span> b.investment_id = i.id
<span class="kw">WHERE</span> b.fiscal_year = <span class="str">'FY 2025/26'</span>
<span class="kw">GROUP BY</span> i.region
<span class="kw">ORDER BY</span> total_budget <span class="kw">DESC</span>;`
    },
    hinglish: {
      question: "“Category aur funding source ka cross-tab dikhao”",
      route: "Route: Deterministic cross-tab SQL (no fiscal year required)",
      sql: `<span class="cm">-- Illustrative SQL preview (Hinglish)</span>
<span class="kw">SELECT</span> category,
       funding_source,
       <span class="kw">COUNT</span>(*) <span class="kw">AS</span> project_count
<span class="kw">FROM</span> investments
<span class="kw">GROUP BY</span> category, funding_source
<span class="kw">ORDER BY</span> category, project_count <span class="kw">DESC</span>;`
    },
    de: {
      question: "“Gesamtbudget pro Unternehmen für FY 2025/26”",
      route: "Route: Multilingual parser / Gemini fallback → read-only SQL",
      sql: `<span class="cm">-- Illustrative SQL preview (German)</span>
<span class="kw">SELECT</span> i.company,
       <span class="kw">SUM</span>(b.budget_amount) <span class="kw">AS</span> total_budget
<span class="kw">FROM</span> investments i
<span class="kw">JOIN</span> investment_budget b <span class="kw">ON</span> b.investment_id = i.id
<span class="kw">WHERE</span> b.fiscal_year = <span class="str">'FY 2025/26'</span>
<span class="kw">GROUP BY</span> i.company
<span class="kw">ORDER BY</span> total_budget <span class="kw">DESC</span>;`
    }
  };

  const langPills = document.querySelectorAll(".lang-pill");
  const sqlQuestion = document.getElementById("sql-question");
  const sqlRoute = document.getElementById("sql-route");
  const sqlOutput = document.getElementById("sql-output");

  langPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const lang = pill.getAttribute("data-lang");
      const ex = SQL_EXAMPLES[lang];
      if (!ex) return;

      langPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });

      if (sqlQuestion) sqlQuestion.textContent = ex.question;
      if (sqlRoute) sqlRoute.textContent = ex.route;
      if (sqlOutput) sqlOutput.innerHTML = `<code>${ex.sql}</code>`;
    });
  });

  /* ------------------------------------------------------------------------
     6. ML Benchmark Metric Toggle (R² vs RMSE)
     ------------------------------------------------------------------------ */
  const ML_DATA = {
    r2: {
      values: { lr: "0.576", dt: "0.622", rf: "0.805" },
      widths: { lr: "57.6%", dt: "62.2%", rf: "80.5%" },
      caption: "Explains ~80.5% of variance in median house value on the test set (random_state=42)."
    },
    rmse: {
      values: { lr: "0.746", dt: "0.704", rf: "0.505" },
      widths: { lr: "92%", dt: "86.8%", rf: "62.3%" },
      caption: "Target MedHouseVal is in $100,000 units — Random Forest averages ~$50,500 error (lower is better)."
    }
  };

  const metricBtns = document.querySelectorAll(".metric-btn");
  const chartCaption = document.getElementById("chart-caption");

  metricBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const metric = btn.getAttribute("data-metric");
      const data = ML_DATA[metric];
      if (!data) return;

      metricBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      ["lr", "dt", "rf"].forEach((k) => {
        const v = document.getElementById(`val-${k}`);
        const bar = document.getElementById(`bar-${k}`);
        if (v) v.textContent = data.values[k];
        if (bar) bar.style.width = data.widths[k];
      });
      if (chartCaption) chartCaption.textContent = data.caption;
    });
  });

  /* ------------------------------------------------------------------------
     7. Theme Toggle (localStorage persisted)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("tt-theme", next);
    } catch (e) {}
  });

  /* ------------------------------------------------------------------------
     8. Mobile Menu Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  navToggle?.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* ------------------------------------------------------------------------
     9. Sticky Header Border + Active Section Scroll Spy
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navAnchors = document.querySelectorAll(".nav-links a");
  const sections = [...navAnchors]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateHeader() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  function updateActiveNav() {
    if (!sections.length) return;
    const probeY = window.scrollY + Math.min(window.innerHeight * 0.32, 240);
    let currentId = "";

    for (const sec of sections) {
      if (sec.offsetTop <= probeY) {
        currentId = `#${sec.id}`;
      }
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      currentId = `#${sections[sections.length - 1].id}`;
    }

    navAnchors.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === currentId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ------------------------------------------------------------------------
     10. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* ------------------------------------------------------------------------
     11. Copy Email + Toast
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  copyBtn?.addEventListener("click", async () => {
    const email = "taruntripathi7654@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied to clipboard");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("Email copied to clipboard");
    }
  });

  /* ------------------------------------------------------------------------
     12. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     13. Live Public Repository Count (static number stays if the API fails)
     ------------------------------------------------------------------------ */
  fetch("https://api.github.com/users/tarun-tripathi")
    .then((res) => (res.ok ? res.json() : null))
    .then((user) => {
      if (!user || !Number.isInteger(user.public_repos)) return;
      document.querySelectorAll("[data-repo-count]").forEach((el) => {
        el.textContent = String(user.public_repos);
      });
    })
    .catch(() => {});
})();
