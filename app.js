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
  var state = {
    view: "home",
    category: "All",
    internTab: INTERNSHIP.tabs[0].id,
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
          .slice(0, 4)
          .map(function (t) {
            return "<span>" + escapeHtml(t) + "</span>";
          })
          .join("");

        return (
          '<article class="project-card" data-cat-tone="' +
          getCategoryTone(p.category) +
          '">' +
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
          '">Details &rarr;</button>' +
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
      '<span class="exp-badge">Internship &middot; ' +
      escapeHtml(INTERNSHIP.project) +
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
      '<a class="btn btn-secondary btn-sm" href="' +
      escapeHtml(INTERNSHIP.repoUrl) +
      '" target="_blank" rel="noopener noreferrer">Edutrack Repository &nearr;</a>' +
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
  function renderCertifications() {
    var wrap = document.getElementById("certificationsContainer");
    if (!wrap || !CERTIFICATIONS) return;

    if (!CERTIFICATIONS.items || CERTIFICATIONS.items.length === 0) {
      wrap.innerHTML =
        '<div class="cert-card-banner">' +
        "<div>" +
        "<h3>LinkedIn Licenses &amp; Certifications</h3>" +
        "<p>" +
        escapeHtml(CERTIFICATIONS.summary) +
        " LinkedIn requires sign-in to view individual certificates automatically—open the live LinkedIn certifications page to inspect every credential.</p>" +
        "</div>" +
        '<a class="btn btn-primary" href="' +
        escapeHtml(CERTIFICATIONS.linkedinUrl) +
        '" target="_blank" rel="noopener noreferrer">View on LinkedIn &nearr;</a>' +
        "</div>";
      return;
    }

    wrap.innerHTML =
      '<div class="certs-grid">' +
      CERTIFICATIONS.items
        .map(function (c) {
          return (
            '<article class="cert-item">' +
            "<h3>" +
            escapeHtml(c.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(c.issuer) +
            (c.date ? " &middot; " + escapeHtml(c.date) : "") +
            "</p>" +
            "</article>"
          );
        })
        .join("") +
      "</div>";
  }

  /* ---------------- Skills ---------------- */
  function renderSkills() {
    var grid = document.getElementById("skillsGrid");
    if (!grid) return;

    grid.innerHTML = SKILL_CATEGORIES.map(function (group) {
      var pills = group.skills
        .map(function (sk) {
          return '<span class="skill-pill">' + escapeHtml(sk.name) + "</span>";
        })
        .join("");

      return (
        '<article class="skill-card">' +
        "<h3>" +
        escapeHtml(group.name) +
        "</h3>" +
        "<p>" +
        escapeHtml(group.summary) +
        "</p>" +
        '<div class="skill-pills">' +
        pills +
        "</div>" +
        "</article>"
      );
    }).join("");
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
  renderSkills();
  initUtilities();
  initViewRouting();
})();
