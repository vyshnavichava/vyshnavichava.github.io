(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var PROFILE = data.PROFILE;
  var INTERNSHIP = data.INTERNSHIP;
  var CERTIFICATIONS = data.CERTIFICATIONS;
  var PROJECTS = data.PROJECTS;
  var SKILL_CATEGORIES = data.SKILL_CATEGORIES;

  var VALID_VIEWS = [
    "home",
    "projects",
    "experience",
    "certifications",
    "skills",
    "contact",
  ];
  var DOMAIN_COLORS = {
    "ai-ml": "var(--accent)",
    fullstack: "var(--sage)",
    "cloud-data": "var(--brass)",
    "languages-tools": "var(--plum)",
  };

  var state = {
    view: "home",
    category: "All",
    certCategory: "All",
    internTab: INTERNSHIP.tabs[0].id,
    activeSkillDomain: "all",
    selectedSkill: null,
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  function getCategoryTone(cat) {
    if (cat === "AI & Research") return "ai";
    if (cat === "Full-Stack & MCP") return "fullstack";
    if (cat === "Machine Learning") return "ml";
    return "web";
  }

  /* ---------------- View Navigation ---------------- */
  function setView(viewName, updateHash) {
    if (VALID_VIEWS.indexOf(viewName) === -1) viewName = "home";
    state.view = viewName;

    VALID_VIEWS.forEach(function (name) {
      var section = document.getElementById("view-" + name);
      if (!section) return;
      var isTarget = name === viewName;
      section.hidden = !isTarget;
      section.classList.toggle("active", isTarget);
    });

    document.querySelectorAll(".nav-link[data-go]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-go") === viewName);
    });

    var drawer = document.getElementById("mobileDrawer");
    var menuBtn = document.getElementById("mobileMenuBtn");
    if (drawer && !drawer.hidden) {
      drawer.hidden = true;
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }

    if (updateHash !== false) {
      var targetHash = "#" + viewName;
      if (window.location.hash !== targetHash) {
        try {
          history.pushState(null, "", targetHash);
        } catch (e) {
          window.location.hash = targetHash;
        }
      }
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function initViewRouting() {
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-go]");
      if (!trigger) return;
      var target = trigger.getAttribute("data-go");
      if (target) setView(target, true);
    });

    window.addEventListener("hashchange", function () {
      var hashView = window.location.hash.replace("#", "");
      if (VALID_VIEWS.indexOf(hashView) !== -1) {
        setView(hashView, false);
      }
    });

    var initial = window.location.hash.replace("#", "");
    setView(VALID_VIEWS.indexOf(initial) !== -1 ? initial : "home", false);
  }

  /* ---------------- Project SVG Visuals ---------------- */
  function renderProjectVisual(p) {
    if (p.id === "scale-former") {
      return (
        '<svg viewBox="0 0 320 90" aria-hidden="true">' +
        '<text x="10" y="20" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" opacity="0.7">BUSI Dice</text>' +
        '<rect class="vis-bar" x="85" y="10" width="165" height="14" rx="4" fill="var(--accent)"></rect>' +
        '<text x="258" y="21" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="var(--accent)">79.85%</text>' +
        '<text x="10" y="47" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" opacity="0.7">UDIAT ZS</text>' +
        '<rect class="vis-bar" x="85" y="37" width="158" height="14" rx="4" fill="var(--sage)"></rect>' +
        '<text x="250" y="48" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="var(--sage)">78.69%</text>' +
        '<text x="10" y="74" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" opacity="0.7">CMUNeXt</text>' +
        '<rect class="vis-bar" x="85" y="64" width="142" height="14" rx="4" fill="var(--border-strong)"></rect>' +
        '<text x="234" y="75" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" opacity="0.75">76.72%</text>' +
        "</svg>"
      );
    }

    if (p.id === "sopflow") {
      return (
        '<svg viewBox="0 0 320 90" aria-hidden="true">' +
        '<rect x="12" y="26" width="76" height="38" rx="8" fill="var(--surface)" stroke="var(--sage)" stroke-width="1.5"></rect>' +
        '<text x="50" y="49" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--sage)" font-weight="600">Claude</text>' +
        '<line x1="88" y1="45" x2="118" y2="45" stroke="var(--sage)" stroke-width="1.8" stroke-dasharray="3 3"></line>' +
        '<rect x="118" y="22" width="84" height="46" rx="8" fill="var(--sage)" ></rect>' +
        '<text x="160" y="42" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#fff" font-weight="600">/mcp</text>' +
        '<text x="160" y="57" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#fff" opacity="0.9">OAuth 2.1</text>' +
        '<line x1="202" y1="45" x2="232" y2="45" stroke="var(--sage)" stroke-width="1.8" stroke-dasharray="3 3"></line>' +
        '<rect x="232" y="26" width="76" height="38" rx="8" fill="var(--surface)" stroke="var(--sage)" stroke-width="1.5"></rect>' +
        '<text x="270" y="49" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--sage)" font-weight="600">SOP UI</text>' +
        "</svg>"
      );
    }

    if (p.id === "edureach-platform") {
      return (
        '<svg viewBox="0 0 320 90" aria-hidden="true">' +
        '<rect x="14" y="26" width="80" height="38" rx="8" fill="var(--surface)" stroke="var(--sage)" stroke-width="1.5"></rect>' +
        '<text x="54" y="49" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--sage)">Admissions</text>' +
        '<path d="M94 45 L118 45" stroke="var(--sage)" stroke-width="1.8"></path>' +
        '<rect x="118" y="20" width="84" height="50" rx="10" fill="var(--sage)"></rect>' +
        '<text x="160" y="42" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#fff" font-weight="600">RAG AI</text>' +
        '<text x="160" y="57" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#fff" opacity="0.9">GenAI + DB</text>' +
        '<path d="M202 45 L226 45" stroke="var(--sage)" stroke-width="1.8"></path>' +
        '<rect x="226" y="26" width="80" height="38" rx="8" fill="var(--surface)" stroke="var(--sage)" stroke-width="1.5"></rect>' +
        '<text x="266" y="49" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--sage)">Vapi Call</text>' +
        "</svg>"
      );
    }

    if (p.id === "medicinal-plant-vit") {
      var cells = "";
      var opacities = [0.25, 0.55, 0.85, 0.4, 0.65, 0.95, 0.75, 0.35, 0.45, 0.8, 0.6, 0.3];
      for (var i = 0; i < 12; i++) {
        var col = i % 4;
        var row = Math.floor(i / 4);
        cells +=
          '<rect x="' +
          (28 + col * 24) +
          '" y="' +
          (12 + row * 22) +
          '" width="20" height="18" rx="3" fill="var(--accent)" opacity="' +
          opacities[i] +
          '"></rect>';
      }
      return (
        '<svg viewBox="0 0 320 90" aria-hidden="true">' +
        cells +
        '<path d="M134 45 L164 45" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="3 3"></path>' +
        '<rect x="170" y="18" width="126" height="54" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.4"></rect>' +
        '<text x="184" y="39" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="var(--accent)">ViT Top-3</text>' +
        '<rect x="184" y="47" width="96" height="6" rx="3" fill="var(--accent)" opacity="0.85"></rect>' +
        '<rect x="184" y="57" width="68" height="6" rx="3" fill="var(--accent)" opacity="0.45"></rect>' +
        "</svg>"
      );
    }

    if (p.id === "fertilizer-recommendation") {
      return (
        '<svg viewBox="0 0 320 90" aria-hidden="true">' +
        '<rect class="vis-bar" x="34" y="14" width="42" height="58" rx="5" fill="var(--brass)"></rect>' +
        '<text x="55" y="84" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="currentColor">DT 100%</text>' +
        '<rect class="vis-bar" x="102" y="20" width="42" height="52" rx="5" fill="var(--brass)" opacity="0.82"></rect>' +
        '<text x="123" y="84" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="currentColor">RF 95%</text>' +
        '<rect class="vis-bar" x="170" y="26" width="42" height="46" rx="5" fill="var(--brass)" opacity="0.65"></rect>' +
        '<text x="191" y="84" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="currentColor">LR 90%</text>' +
        '<rect class="vis-bar" x="238" y="42" width="42" height="30" rx="5" fill="var(--border-strong)"></rect>' +
        '<text x="259" y="84" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="currentColor">KNN 60%</text>' +
        "</svg>"
      );
    }

    if (p.id === "open-webui") {
      return (
        '<svg viewBox="0 0 320 90" aria-hidden="true">' +
        '<rect x="28" y="12" width="264" height="66" rx="9" fill="var(--surface)" stroke="var(--sage)" stroke-width="1.4"></rect>' +
        '<rect x="42" y="23" width="120" height="14" rx="7" fill="var(--sage-soft)"></rect>' +
        '<rect x="130" y="44" width="146" height="22" rx="7" fill="var(--sage)"></rect>' +
        '<text x="203" y="59" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#fff">Next.js 15 + Groq</text>' +
        "</svg>"
      );
    }

    if (p.id === "fraud-detection") {
      return (
        '<svg viewBox="0 0 320 90" aria-hidden="true">' +
        '<polyline points="20,62 65,58 100,60 132,20 165,61 215,59 255,28 298,58" fill="none" stroke="var(--brass)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></polyline>' +
        '<circle cx="132" cy="20" r="6" fill="var(--brass)"></circle>' +
        '<circle cx="255" cy="28" r="5" fill="var(--brass)" opacity="0.75"></circle>' +
        '<text x="144" y="24" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="var(--brass)">Anomaly Flag</text>' +
        "</svg>"
      );
    }

    return (
      '<svg viewBox="0 0 320 90" aria-hidden="true">' +
      '<rect x="34" y="14" width="252" height="62" rx="8" fill="var(--surface)" stroke="var(--plum)" stroke-width="1.4"></rect>' +
      '<circle cx="50" cy="27" r="3.5" fill="var(--plum)"></circle>' +
      '<circle cx="62" cy="27" r="3.5" fill="var(--plum)" opacity="0.55"></circle>' +
      '<circle cx="74" cy="27" r="3.5" fill="var(--plum)" opacity="0.3"></circle>' +
      '<rect x="46" y="40" width="140" height="8" rx="4" fill="var(--plum)" opacity="0.75"></rect>' +
      '<rect x="46" y="54" width="96" height="8" rx="4" fill="var(--plum)" opacity="0.35"></rect>' +
      '<rect x="206" y="40" width="64" height="22" rx="5" fill="var(--plum-soft)"></rect>' +
      "</svg>"
    );
  }

  /* ---------------- Projects ---------------- */
  function renderProjectFilters() {
    var wrap = document.getElementById("projectFilters");
    if (!wrap) return;

    var counts = { All: PROJECTS.length };
    PROJECTS.forEach(function (p) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    wrap.innerHTML = Object.keys(counts)
      .map(function (cat) {
        var active = state.category === cat;
        return (
          '<button type="button" class="filter-pill' +
          (active ? " active" : "") +
          '" role="tab" aria-selected="' +
          active +
          '" data-cat="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          " (" +
          counts[cat] +
          ")" +
          "</button>"
        );
      })
      .join("");

    wrap.querySelectorAll("[data-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.category = btn.getAttribute("data-cat");
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    var grid = document.getElementById("projectsGrid");
    if (!grid) return;

    var list = PROJECTS.filter(function (p) {
      return state.category === "All" || p.category === state.category;
    });

    grid.innerHTML = list
      .map(function (p) {
        var tags = p.tech
          .slice(0, 3)
          .map(function (t) {
            return "<span>" + escapeHtml(t) + "</span>";
          })
          .join("");

        return (
          '<article class="project-card" data-cat-tone="' +
          getCategoryTone(p.category) +
          '">' +
          '<div class="project-visual">' +
          renderProjectVisual(p) +
          "</div>" +
          '<div class="project-body">' +
          '<div class="project-top">' +
          '<span class="project-cat">' +
          escapeHtml(p.category) +
          "</span>" +
          (p.liveUrl ? '<span class="project-live">Live</span>' : "") +
          "</div>" +
          '<h3 class="project-title">' +
          escapeHtml(p.title) +
          "</h3>" +
          '<p class="project-tagline">' +
          escapeHtml(p.tagline || p.subtitle) +
          "</p>" +
          '<p class="project-desc">' +
          escapeHtml(p.shortDesc) +
          "</p>" +
          '<div class="project-tags">' +
          tags +
          "</div>" +
          '<div class="project-actions">' +
          '<button type="button" class="text-link" data-open="' +
          escapeHtml(p.id) +
          '">Inspect Details &rarr;</button>' +
          '<div class="project-links">' +
          (p.liveUrl
            ? '<a class="text-link" href="' +
              escapeHtml(p.liveUrl) +
              '" target="_blank" rel="noopener noreferrer">Live &nearr;</a>'
            : "") +
          '<a class="text-link" href="' +
          escapeHtml(p.repoUrl) +
          '" target="_blank" rel="noopener noreferrer">GitHub &nearr;</a>' +
          "</div>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll("[data-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openProjectModal(btn.getAttribute("data-open"));
      });
    });
  }

  /* ---------------- Project Modal ---------------- */
  var lastFocused = null;

  function openProjectModal(projectId) {
    var p = PROJECTS.find(function (item) {
      return item.id === projectId;
    });
    if (!p) return;

    var modal = document.getElementById("projectModal");
    var body = document.getElementById("modalBody");
    if (!modal || !body) return;

    lastFocused = document.activeElement;

    var metricsHtml = "";
    if (p.metrics && p.metrics.length) {
      metricsHtml =
        '<div class="modal-metrics">' +
        p.metrics
          .map(function (m) {
            return (
              '<div class="modal-metric">' +
              '<div class="modal-metric-val">' +
              escapeHtml(m.value) +
              "</div>" +
              '<div class="modal-metric-lbl">' +
              escapeHtml(m.label) +
              "</div>" +
              "</div>"
            );
          })
          .join("") +
        "</div>";
    }

    var listHtml = p.highlights
      .map(function (h) {
        return "<li>" + escapeHtml(h) + "</li>";
      })
      .join("");

    var techHtml = p.tech
      .map(function (t) {
        return '<span class="tech-pill">' + escapeHtml(t) + "</span>";
      })
      .join("");

    body.innerHTML =
      '<span class="modal-kicker">' +
      escapeHtml(p.category) +
      " &middot; " +
      escapeHtml(p.year) +
      "</span>" +
      '<h2 class="modal-title" id="modalTitle">' +
      escapeHtml(p.title) +
      "</h2>" +
      '<p class="modal-sub">' +
      escapeHtml(p.subtitle) +
      "</p>" +
      metricsHtml +
      "<p>" +
      escapeHtml(p.fullDesc) +
      "</p>" +
      '<ul class="modal-list">' +
      listHtml +
      "</ul>" +
      '<div class="project-tags">' +
      techHtml +
      "</div>" +
      '<div class="modal-footer">' +
      '<a class="btn btn-primary btn-sm" href="' +
      escapeHtml(p.repoUrl) +
      '" target="_blank" rel="noopener noreferrer">GitHub Repository &nearr;</a>' +
      (p.liveUrl
        ? '<a class="btn btn-secondary btn-sm" href="' +
          escapeHtml(p.liveUrl) +
          '" target="_blank" rel="noopener noreferrer">Live Demo &nearr;</a>'
        : "") +
      "</div>";

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = document.getElementById("closeModalBtn");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    var modal = document.getElementById("projectModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  /* ---------------- Work Experience ---------------- */
  function renderExperience() {
    var card = document.getElementById("experienceCard");
    if (!card) return;

    var activeTab =
      INTERNSHIP.tabs.find(function (t) {
        return t.id === state.internTab;
      }) || INTERNSHIP.tabs[0];

    var tabsHtml = INTERNSHIP.tabs
      .map(function (tab) {
        var active = tab.id === activeTab.id;
        return (
          '<button type="button" class="exp-tab' +
          (active ? " active" : "") +
          '" data-exp-tab="' +
          escapeHtml(tab.id) +
          '">' +
          escapeHtml(tab.label) +
          "</button>"
        );
      })
      .join("");

    var bulletsHtml = activeTab.bullets
      .map(function (b) {
        return "<li>" + escapeHtml(b) + "</li>";
      })
      .join("");

    var stackHtml = INTERNSHIP.technologies
      .map(function (t) {
        return '<span class="tech-pill">' + escapeHtml(t) + "</span>";
      })
      .join("");

    card.innerHTML =
      '<div class="exp-header">' +
      "<div>" +
      '<span class="exp-badge">' +
      escapeHtml((INTERNSHIP.company ? INTERNSHIP.company + " · " : "") + INTERNSHIP.project) +
      "</span>" +
      '<h3 class="exp-role">' +
      escapeHtml(INTERNSHIP.role) +
      "</h3>" +
      '<p class="exp-sub">' +
      escapeHtml(INTERNSHIP.tagline) +
      "</p>" +
      "</div>" +
      '<div class="exp-meta">' +
      '<span class="exp-period">' +
      escapeHtml(INTERNSHIP.period) +
      "</span>" +
      '<div style="display:flex;gap:0.5rem;flex-wrap:wrap">' +
      (INTERNSHIP.certUrl
        ? '<a class="btn btn-accent-soft btn-sm" href="' +
          escapeHtml(INTERNSHIP.certUrl) +
          '" target="_blank" rel="noopener noreferrer">Internship Certificate &nearr;</a>'
        : "") +
      '<a class="btn btn-secondary btn-sm" href="' +
      escapeHtml(INTERNSHIP.repoUrl) +
      '" target="_blank" rel="noopener noreferrer">Edutrack Repository &nearr;</a>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="exp-body">' +
      '<p class="exp-summary">' +
      escapeHtml(INTERNSHIP.summary) +
      "</p>" +
      '<div class="exp-tabs">' +
      tabsHtml +
      "</div>" +
      '<div class="exp-panel">' +
      "<h4>" +
      escapeHtml(activeTab.title) +
      "</h4>" +
      "<p>" +
      escapeHtml(activeTab.description) +
      "</p>" +
      "<ul>" +
      bulletsHtml +
      "</ul>" +
      "</div>" +
      "</div>" +
      '<div class="exp-stack">' +
      stackHtml +
      "</div>";

    card.querySelectorAll("[data-exp-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.internTab = btn.getAttribute("data-exp-tab");
        renderExperience();
      });
    });
  }

  /* ---------------- Certifications ---------------- */
  function getCertTone(cat) {
    if (cat === "Cloud & Data") return "cloud";
    if (cat === "Security & Cloud") return "sec";
    if (cat === "Web Development") return "web";
    return "dsa";
  }

  function renderCertifications() {
    var wrap = document.getElementById("certificationsContainer");
    if (!wrap || !CERTIFICATIONS) return;

    var items = CERTIFICATIONS.items || [];
    var counts = { All: items.length };
    items.forEach(function (c) {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });

    var filtersHtml =
      '<div class="filter-bar" role="tablist" aria-label="Certification categories">' +
      Object.keys(counts)
        .map(function (cat) {
          var active = state.certCategory === cat;
          return (
            '<button type="button" class="filter-pill' +
            (active ? " active" : "") +
            '" data-cert-cat="' +
            escapeHtml(cat) +
            '">' +
            escapeHtml(cat) +
            " (" +
            counts[cat] +
            ")</button>"
          );
        })
        .join("") +
      "</div>";

    var filtered = items.filter(function (c) {
      return state.certCategory === "All" || c.category === state.certCategory;
    });

    var cardsHtml =
      '<div class="certs-grid">' +
      filtered
        .map(function (c) {
          var skillsHtml = (c.skills || [])
            .map(function (s) {
              return "<span>" + escapeHtml(s) + "</span>";
            })
            .join("");
          return (
            '<article class="cert-item" data-cert-tone="' +
            getCertTone(c.category) +
            '">' +
            "<div>" +
            '<div class="cert-top">' +
            '<span class="cert-issuer">' +
            escapeHtml(c.issuer) +
            "</span>" +
            '<span class="cert-date">Issued ' +
            escapeHtml(c.date) +
            "</span>" +
            "</div>" +
            '<h3 class="cert-title">' +
            escapeHtml(c.title) +
            "</h3>" +
            (skillsHtml || c.credentialId
              ? '<div class="cert-meta-row">' +
                skillsHtml +
                (c.credentialId
                  ? "<span>ID: " + escapeHtml(c.credentialId) + "</span>"
                  : "") +
                "</div>"
              : "") +
            "</div>" +
            '<div class="cert-footer">' +
            '<span class="cert-date">' +
            escapeHtml(c.category) +
            "</span>" +
            (c.credentialUrl
              ? '<a class="text-link" href="' +
                escapeHtml(c.credentialUrl) +
                '" target="_blank" rel="noopener noreferrer">View Credential &nearr;</a>'
              : "") +
            "</div>" +
            "</article>"
          );
        })
        .join("") +
      "</div>";

    wrap.innerHTML = filtersHtml + cardsHtml;

    wrap.querySelectorAll("[data-cert-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.certCategory = btn.getAttribute("data-cert-cat");
        renderCertifications();
      });
    });
  }

  /* ---------------- Skills Explorer (Interactive Donut + Spotlight) ---------------- */
  function renderSkillsExplorer() {
    var wrap = document.getElementById("skillsExplorer");
    if (!wrap) return;

    var totalSkills = SKILL_CATEGORIES.reduce(function (acc, g) {
      return acc + g.skills.length;
    }, 0);

    var r = 74;
    var circumference = 2 * Math.PI * r;
    var offset = 0;

    var slicesHtml = SKILL_CATEGORIES.map(function (g) {
      var frac = g.skills.length / totalSkills;
      var len = frac * circumference;
      var gap = 4;
      var dash = Math.max(4, len - gap);
      var isActive = state.activeSkillDomain === g.id;
      var opacity =
        state.activeSkillDomain === "all" || isActive ? "1" : "0.35";
      var html =
        '<circle class="donut-slice' +
        (isActive ? " active" : "") +
        '" cx="98" cy="98" r="' +
        r +
        '" stroke="' +
        (DOMAIN_COLORS[g.id] || "var(--accent)") +
        '" stroke-dasharray="' +
        dash.toFixed(2) +
        " " +
        circumference.toFixed(2) +
        '" stroke-dashoffset="' +
        (-offset).toFixed(2) +
        '" opacity="' +
        opacity +
        '" data-domain-slice="' +
        escapeHtml(g.id) +
        '"></circle>';
      offset += len;
      return html;
    }).join("");

    var activeDomainObj = SKILL_CATEGORIES.find(function (g) {
      return g.id === state.activeSkillDomain;
    });
    var centerNum = activeDomainObj ? activeDomainObj.skills.length : totalSkills;
    var centerLbl = activeDomainObj ? activeDomainObj.name.split("&")[0].trim() : "Total Skills";

    var legendHtml =
      '<button type="button" class="legend-btn' +
      (state.activeSkillDomain === "all" ? " active" : "") +
      '" data-domain-slice="all">' +
      '<span class="legend-dot" style="background:var(--ink)"></span>' +
      "<span>All (" +
      totalSkills +
      ")</span></button>" +
      SKILL_CATEGORIES.map(function (g) {
        var active = state.activeSkillDomain === g.id;
        return (
          '<button type="button" class="legend-btn' +
          (active ? " active" : "") +
          '" data-domain-slice="' +
          escapeHtml(g.id) +
          '">' +
          '<span class="legend-dot" style="background:' +
          (DOMAIN_COLORS[g.id] || "var(--accent)") +
          '"></span>' +
          "<span>" +
          escapeHtml(g.name.split(",")[0].split("&")[0].trim()) +
          " (" +
          g.skills.length +
          ")</span></button>"
        );
      }).join("");

    var spotlightHtml = "";
    if (state.selectedSkill) {
      var sk = state.selectedSkill;
      var linksHtml =
        sk.projects && sk.projects.length
          ? sk.projects
              .map(function (projName) {
                return (
                  '<button type="button" class="spotlight-proj-btn" data-jump-proj="' +
                  escapeHtml(projName) +
                  '">Open ' +
                  escapeHtml(projName) +
                  " &rarr;</button>"
                );
              })
              .join("")
          : '<a class="spotlight-proj-btn" href="' +
            escapeHtml(PROFILE.leetcode) +
            '" target="_blank" rel="noopener noreferrer">View LeetCode Profile &nearr;</a>';

      spotlightHtml =
        '<div>' +
        '<span class="spotlight-kicker">' +
        escapeHtml(sk.domain) +
        "</span>" +
        '<h3 class="spotlight-title">' +
        escapeHtml(sk.name) +
        "</h3>" +
        '<p class="spotlight-desc">' +
        (sk.projects && sk.projects.length
          ? "Applied directly in " +
            sk.projects.length +
            " shipped " +
            (sk.projects.length === 1 ? "project" : "projects") +
            ". Select any link below to inspect the work."
          : "Practiced through algorithmic problem solving and coding challenges on LeetCode.") +
        "</p>" +
        "</div>" +
        '<div class="spotlight-links">' +
        linksHtml +
        "</div>";
    } else {
      spotlightHtml =
        '<div>' +
        '<span class="spotlight-kicker">Interactive Skill Inspector</span>' +
        '<h3 class="spotlight-title">' +
        (activeDomainObj ? escapeHtml(activeDomainObj.name) : "4 Core Engineering Pillars") +
        "</h3>" +
        '<p class="spotlight-desc">' +
        (activeDomainObj
          ? escapeHtml(activeDomainObj.summary) + " Click any technology pill below to see matching projects."
          : "Click a slice on the chart to focus on a domain, or select any skill pill below to trace where it was applied across your repositories and Edutrack internship.") +
        "</p>" +
        "</div>" +
        '<div class="spotlight-links">' +
        '<button type="button" class="spotlight-proj-btn" data-go="projects">Explore ' +
        PROJECTS.length +
        " Projects &rarr;</button>" +
        '<button type="button" class="spotlight-proj-btn" data-go="experience">Edutrack Internship &rarr;</button>' +
        "</div>";
    }

    wrap.innerHTML =
      '<div class="skills-chart-card">' +
      '<div class="donut-wrap">' +
      '<svg class="donut-svg" viewBox="0 0 196 196">' +
      slicesHtml +
      "</svg>" +
      '<div class="donut-center">' +
      '<div class="donut-num">' +
      centerNum +
      "</div>" +
      '<div class="donut-label">' +
      escapeHtml(centerLbl) +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="donut-legend">' +
      legendHtml +
      "</div>" +
      "</div>" +
      '<div class="skills-spotlight-card">' +
      spotlightHtml +
      "</div>";

    wrap.querySelectorAll("[data-domain-slice]").forEach(function (el) {
      el.addEventListener("click", function () {
        var id = el.getAttribute("data-domain-slice");
        state.activeSkillDomain =
          state.activeSkillDomain === id && id !== "all" ? "all" : id;
        state.selectedSkill = null;
        renderSkillsExplorer();
        renderSkills();
      });
    });

    wrap.querySelectorAll("[data-jump-proj]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetName = btn.getAttribute("data-jump-proj");
        if (targetName === "Edutrack") {
          setView("experience", true);
          return;
        }
        var found = PROJECTS.find(function (p) {
          return p.title.toLowerCase() === targetName.toLowerCase();
        });
        if (found) {
          setView("projects", true);
          openProjectModal(found.id);
        }
      });
    });
  }

  function renderSkills() {
    var grid = document.getElementById("skillsGrid");
    if (!grid) return;

    var groups =
      state.activeSkillDomain === "all"
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter(function (g) {
            return g.id === state.activeSkillDomain;
          });

    grid.innerHTML = groups
      .map(function (group) {
        var color = DOMAIN_COLORS[group.id] || "var(--accent)";
        var pills = group.skills
          .map(function (sk) {
            var selected =
              state.selectedSkill && state.selectedSkill.name === sk.name;
            return (
              '<button type="button" class="skill-pill' +
              (selected ? " selected" : "") +
              '" data-skill-name="' +
              escapeHtml(sk.name) +
              '" data-skill-domain="' +
              escapeHtml(group.name) +
              '">' +
              escapeHtml(sk.name) +
              "</button>"
            );
          })
          .join("");

        return (
          '<article class="skill-card' +
          (state.activeSkillDomain === group.id ? " active-domain" : "") +
          '" style="border-top-color:' +
          color +
          '">' +
          '<div class="skill-card-head">' +
          "<h3>" +
          escapeHtml(group.name) +
          "</h3>" +
          '<span class="skill-count">' +
          group.skills.length +
          " skills</span>" +
          "</div>" +
          "<p>" +
          escapeHtml(group.summary) +
          "</p>" +
          '<div class="skill-pills">' +
          pills +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll("[data-skill-name]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-skill-name");
        var domain = btn.getAttribute("data-skill-domain");
        var foundSkill = null;
        SKILL_CATEGORIES.forEach(function (g) {
          g.skills.forEach(function (s) {
            if (s.name === name) foundSkill = s;
          });
        });
        if (!foundSkill) return;
        state.selectedSkill = {
          name: foundSkill.name,
          domain: domain,
          projects: foundSkill.projects,
        };
        renderSkillsExplorer();
        renderSkills();
      });
    });
  }

  /* ---------------- Utilities ---------------- */
  function initUtilities() {
    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme");
        var next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("vc-theme", next);
        } catch (e) {}
      });
    }

    var menuBtn = document.getElementById("mobileMenuBtn");
    var drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        var open = drawer.hidden;
        drawer.hidden = !open;
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    var copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(PROFILE.email)
            .then(function () {
              showToast("Copied " + PROFILE.email);
            })
            .catch(function () {
              showToast(PROFILE.email);
            });
        } else {
          showToast(PROFILE.email);
        }
      });
    }

    var modal = document.getElementById("projectModal");
    var closeBtn = document.getElementById("closeModalBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeProjectModal();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  /* ---------------- Boot ---------------- */
  renderProjectFilters();
  renderProjects();
  renderExperience();
  renderCertifications();
  renderSkillsExplorer();
  renderSkills();
  initUtilities();
  initViewRouting();
})();
