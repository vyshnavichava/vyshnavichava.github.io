(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var PROFILE = data.PROFILE;
  var INTERNSHIP = data.INTERNSHIP;
  var PROJECTS = data.PROJECTS;
  var SKILL_CATEGORIES = data.SKILL_CATEGORIES;

  var state = {
    activeInternTab: INTERNSHIP.tabs[0].id,
    activeCategory: "All",
    searchQuery: "",
    sortMode: "featured", // 'featured' | 'recent'
    activeSkillCat: "all",
    highlightedProjectId: null,
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.hidden = true;
    }, 2600);
  }

  /* ---------------- Hero Stats ---------------- */
  function renderHeroStats() {
    var el = document.getElementById("heroStats");
    if (!el) return;
    el.innerHTML = PROFILE.highlights
      .map(function (h) {
        return (
          '<div class="stat-item">' +
          '<div class="stat-value">' +
          escapeHtml(h.value) +
          "</div>" +
          '<div class="stat-label">' +
          escapeHtml(h.label) +
          "</div>" +
          '<div class="stat-note">' +
          escapeHtml(h.note) +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  /* ---------------- Internship Card ---------------- */
  function renderInternship() {
    var card = document.getElementById("internshipCard");
    if (!card) return;

    var activeTab =
      INTERNSHIP.tabs.find(function (t) {
        return t.id === state.activeInternTab;
      }) || INTERNSHIP.tabs[0];

    var tabsHtml = INTERNSHIP.tabs
      .map(function (tab) {
        var isActive = tab.id === activeTab.id;
        return (
          '<button type="button" class="intern-tab-btn' +
          (isActive ? " active" : "") +
          '" role="tab" aria-selected="' +
          isActive +
          '" data-intern-tab="' +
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
      .map(function (tech) {
        return '<span class="tech-pill">' + escapeHtml(tech) + "</span>";
      })
      .join("");

    card.innerHTML =
      '<div class="internship-top">' +
      "<div>" +
      '<span class="internship-badge">Internship &middot; ' +
      escapeHtml(INTERNSHIP.project) +
      "</span>" +
      '<h3 class="internship-role">' +
      escapeHtml(INTERNSHIP.role) +
      "</h3>" +
      '<p class="internship-subtitle">' +
      escapeHtml(INTERNSHIP.project) +
      " &mdash; " +
      escapeHtml(INTERNSHIP.subtitle) +
      "</p>" +
      "</div>" +
      '<div class="internship-meta">' +
      '<span class="internship-period">' +
      escapeHtml(INTERNSHIP.period) +
      "</span>" +
      '<a class="btn btn-secondary btn-sm" href="' +
      escapeHtml(INTERNSHIP.repoUrl) +
      '" target="_blank" rel="noopener noreferrer">View Edutrack Repository &nearr;</a>' +
      "</div>" +
      "</div>" +
      '<div class="internship-body">' +
      '<div class="internship-tabs" role="tablist" aria-label="Internship details">' +
      tabsHtml +
      "</div>" +
      '<div class="internship-panel" role="tabpanel">' +
      "<h4>" +
      escapeHtml(activeTab.title) +
      "</h4>" +
      "<p>" +
      escapeHtml(activeTab.description) +
      "</p>" +
      '<ul class="internship-bullets">' +
      bulletsHtml +
      "</ul>" +
      "</div>" +
      "</div>" +
      '<div class="internship-stack">' +
      '<span class="stack-label">Azure &amp; Data Stack:</span>' +
      stackHtml +
      "</div>";

    card.querySelectorAll("[data-intern-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeInternTab = btn.getAttribute("data-intern-tab");
        renderInternship();
      });
    });
  }

  /* ---------------- Projects ---------------- */
  function getCategories() {
    var counts = { All: PROJECTS.length };
    PROJECTS.forEach(function (p) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.keys(counts).map(function (cat) {
      return { name: cat, count: counts[cat] };
    });
  }

  function renderProjectFilters() {
    var wrap = document.getElementById("projectFilters");
    if (!wrap) return;
    var cats = getCategories();

    wrap.innerHTML = cats
      .map(function (cat) {
        var active = state.activeCategory === cat.name;
        return (
          '<button type="button" class="filter-pill' +
          (active ? " active" : "") +
          '" role="tab" aria-selected="' +
          active +
          '" data-category="' +
          escapeHtml(cat.name) +
          '">' +
          "<span>" +
          escapeHtml(cat.name) +
          "</span>" +
          '<span class="filter-count">' +
          cat.count +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    wrap.querySelectorAll("[data-category]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeCategory = btn.getAttribute("data-category");
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    var q = state.searchQuery.trim().toLowerCase();
    var list = PROJECTS.filter(function (p) {
      var catMatch =
        state.activeCategory === "All" || p.category === state.activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      var haystack = [p.title, p.subtitle, p.shortDesc, p.category]
        .concat(p.tech)
        .join(" ")
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (state.sortMode === "recent") {
      list = list.slice().sort(function (a, b) {
        return Number(b.year) - Number(a.year);
      });
    } else {
      list = list.slice().sort(function (a, b) {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return Number(b.year) - Number(a.year);
      });
    }
    return list;
  }

  function renderProjects() {
    var grid = document.getElementById("projectsGrid");
    var meta = document.getElementById("projectsMeta");
    if (!grid) return;

    var list = getFilteredProjects();
    if (meta) {
      meta.textContent =
        "Showing " +
        list.length +
        " of " +
        PROJECTS.length +
        " repositories" +
        (state.activeCategory !== "All" ? " in " + state.activeCategory : "") +
        (state.searchQuery.trim()
          ? ' matching "' + state.searchQuery.trim() + '"'
          : "");
    }

    if (list.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
        "<p>No projects matched your current filter.</p>" +
        '<button type="button" class="btn btn-secondary btn-sm" id="resetProjectFiltersBtn">Reset Filters</button>' +
        "</div>";
      var resetBtn = document.getElementById("resetProjectFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          state.activeCategory = "All";
          state.searchQuery = "";
          var searchInput = document.getElementById("projectSearch");
          if (searchInput) searchInput.value = "";
          renderProjectFilters();
          renderProjects();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map(function (p) {
        var visibleTech = p.tech.slice(0, 4);
        var extraCount = p.tech.length - visibleTech.length;
        var techHtml = visibleTech
          .map(function (t) {
            return "<span>" + escapeHtml(t) + "</span>";
          })
          .join("");
        if (extraCount > 0) {
          techHtml += "<span>+" + extraCount + "</span>";
        }

        var isHighlighted = state.highlightedProjectId === p.id;
        return (
          '<article class="project-card' +
          (isHighlighted ? " highlighted" : "") +
          '" data-project-id="' +
          escapeHtml(p.id) +
          '">' +
          '<div class="project-card-top">' +
          '<span class="project-category">' +
          escapeHtml(p.category) +
          "</span>" +
          (p.liveUrl
            ? '<span class="project-live-badge">Live Demo</span>'
            : '<span class="internship-period">' + escapeHtml(p.year) + "</span>") +
          "</div>" +
          '<h3 class="project-title">' +
          escapeHtml(p.title) +
          "</h3>" +
          '<p class="project-subtitle">' +
          escapeHtml(p.subtitle) +
          "</p>" +
          '<p class="project-desc">' +
          escapeHtml(p.shortDesc) +
          "</p>" +
          '<div class="project-tech">' +
          techHtml +
          "</div>" +
          '<div class="project-actions">' +
          '<button type="button" class="text-link" data-open-modal="' +
          escapeHtml(p.id) +
          '">Case Study &rarr;</button>' +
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

    grid.querySelectorAll("[data-open-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openProjectModal(btn.getAttribute("data-open-modal"));
      });
    });
  }

  /* ---------------- Project Modal ---------------- */
  var lastFocusedEl = null;

  function openProjectModal(projectId) {
    var project = PROJECTS.find(function (p) {
      return p.id === projectId;
    });
    if (!project) return;

    var modal = document.getElementById("projectModal");
    var body = document.getElementById("modalBody");
    if (!modal || !body) return;

    lastFocusedEl = document.activeElement;

    var metricsHtml = "";
    if (project.metrics && project.metrics.length) {
      metricsHtml =
        '<div class="modal-metrics">' +
        project.metrics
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

    var highlightsHtml = project.highlights
      .map(function (h) {
        return "<li>" + escapeHtml(h) + "</li>";
      })
      .join("");

    var techHtml = project.tech
      .map(function (t) {
        return '<span class="tech-pill">' + escapeHtml(t) + "</span>";
      })
      .join("");

    body.innerHTML =
      '<span class="modal-kicker">' +
      escapeHtml(project.category) +
      " &middot; " +
      escapeHtml(project.year) +
      "</span>" +
      '<h2 class="modal-title" id="modalTitle">' +
      escapeHtml(project.title) +
      "</h2>" +
      '<p class="modal-subtitle">' +
      escapeHtml(project.subtitle) +
      "</p>" +
      metricsHtml +
      "<p>" +
      escapeHtml(project.fullDesc) +
      "</p>" +
      '<div class="modal-section-title">Key Engineering Highlights</div>' +
      '<ul class="modal-list">' +
      highlightsHtml +
      "</ul>" +
      '<div class="modal-section-title">Technologies</div>' +
      '<div class="project-tech">' +
      techHtml +
      "</div>" +
      '<div class="modal-footer-links">' +
      '<a class="btn btn-primary btn-sm" href="' +
      escapeHtml(project.repoUrl) +
      '" target="_blank" rel="noopener noreferrer">Open GitHub Repository &nearr;</a>' +
      (project.liveUrl
        ? '<a class="btn btn-secondary btn-sm" href="' +
          escapeHtml(project.liveUrl) +
          '" target="_blank" rel="noopener noreferrer">Visit Live Demo &nearr;</a>'
        : "") +
      (project.extraUrl
        ? '<a class="btn btn-ghost btn-sm" href="' +
          escapeHtml(project.extraUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(project.extraLabel || "More") +
          " &nearr;</a>"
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
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  /* ---------------- Skills ---------------- */
  function renderSkillTabs() {
    var wrap = document.getElementById("skillsTabs");
    if (!wrap) return;

    var tabs = [{ id: "all", name: "All Domains" }].concat(
      SKILL_CATEGORIES.map(function (c) {
        return { id: c.id, name: c.name };
      })
    );

    wrap.innerHTML = tabs
      .map(function (t) {
        var active = state.activeSkillCat === t.id;
        return (
          '<button type="button" class="skill-tab' +
          (active ? " active" : "") +
          '" role="tab" aria-selected="' +
          active +
          '" data-skill-cat="' +
          escapeHtml(t.id) +
          '">' +
          escapeHtml(t.name) +
          "</button>"
        );
      })
      .join("");

    wrap.querySelectorAll("[data-skill-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeSkillCat = btn.getAttribute("data-skill-cat");
        renderSkillTabs();
        renderSkills();
      });
    });
  }

  function jumpToProjectByTitle(projectTitle) {
    if (projectTitle === "Edutrack") {
      var internEl = document.getElementById("internship");
      if (internEl) internEl.scrollIntoView({ behavior: "smooth" });
      return;
    }

    var match = PROJECTS.find(function (p) {
      return p.title.toLowerCase() === projectTitle.toLowerCase();
    });
    if (!match) return;

    state.activeCategory = "All";
    state.searchQuery = "";
    state.highlightedProjectId = match.id;
    var searchInput = document.getElementById("projectSearch");
    if (searchInput) searchInput.value = "";
    renderProjectFilters();
    renderProjects();

    var card = document.querySelector('[data-project-id="' + match.id + '"]');
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    openProjectModal(match.id);
  }

  function renderSkills() {
    var grid = document.getElementById("skillsGrid");
    if (!grid) return;

    var groups =
      state.activeSkillCat === "all"
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter(function (c) {
            return c.id === state.activeSkillCat;
          });

    grid.innerHTML = groups
      .map(function (group) {
        var rowsHtml = group.skills
          .map(function (sk) {
            var chips = sk.projects
              .map(function (projTitle) {
                return (
                  '<button type="button" class="skill-proj-chip" data-jump-project="' +
                  escapeHtml(projTitle) +
                  '" title="Inspect ' +
                  escapeHtml(projTitle) +
                  '">' +
                  escapeHtml(projTitle) +
                  "</button>"
                );
              })
              .join("");

            return (
              '<div class="skill-row">' +
              '<span class="skill-name">' +
              escapeHtml(sk.name) +
              "</span>" +
              '<div class="skill-projects">' +
              chips +
              "</div>" +
              "</div>"
            );
          })
          .join("");

        return (
          '<article class="skill-group-card">' +
          "<h3>" +
          escapeHtml(group.name) +
          "</h3>" +
          '<p class="skill-group-summary">' +
          escapeHtml(group.summary) +
          "</p>" +
          '<div class="skill-items">' +
          rowsHtml +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll("[data-jump-project]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        jumpToProjectByTitle(btn.getAttribute("data-jump-project"));
      });
    });
  }

  /* ---------------- Command Palette ---------------- */
  function buildPaletteItems(query) {
    var q = query.trim().toLowerCase();
    var items = [
      { type: "Section", title: "About & Highlights", sub: "Jump to hero", action: "section", target: "#about" },
      { type: "Internship", title: "Edutrack — Azure Cloud & Data Intern", sub: "Azure SQL, AD, Key Vault, Purview, Power BI", action: "section", target: "#internship" },
      { type: "Section", title: "Technical Skills", sub: "Explore stack by domain", action: "section", target: "#skills" },
      { type: "Section", title: "Contact", sub: PROFILE.email, action: "section", target: "#contact" },
    ];

    PROJECTS.forEach(function (p) {
      items.push({
        type: "Project",
        title: p.title,
        sub: p.subtitle + " (" + p.tech.slice(0, 3).join(", ") + ")",
        action: "project",
        target: p.id,
        keywords: p.tech.join(" "),
      });
    });

    if (!q) return items;
    return items.filter(function (it) {
      var text = [it.title, it.sub, it.type, it.keywords || ""].join(" ").toLowerCase();
      return text.indexOf(q) !== -1;
    });
  }

  function openPalette() {
    var modal = document.getElementById("paletteModal");
    var input = document.getElementById("paletteInput");
    if (!modal || !input) return;
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    input.value = "";
    renderPaletteResults("");
    input.focus();
  }

  function closePalette() {
    var modal = document.getElementById("paletteModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function renderPaletteResults(query) {
    var container = document.getElementById("paletteResults");
    if (!container) return;
    var items = buildPaletteItems(query);
    if (!items.length) {
      container.innerHTML =
        '<div style="padding:1rem;text-align:center;color:var(--ink-soft);font-size:0.9rem;">No matching projects or sections.</div>';
      return;
    }

    container.innerHTML = items
      .map(function (it, idx) {
        return (
          '<button type="button" class="palette-item" data-palette-idx="' +
          idx +
          '">' +
          "<div>" +
          '<div class="palette-item-title">' +
          escapeHtml(it.title) +
          "</div>" +
          '<div class="palette-item-sub">' +
          escapeHtml(it.sub) +
          "</div>" +
          "</div>" +
          '<span class="palette-item-type">' +
          escapeHtml(it.type) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    container.querySelectorAll("[data-palette-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-palette-idx"));
        var chosen = items[idx];
        closePalette();
        if (!chosen) return;
        if (chosen.action === "section") {
          var el = document.querySelector(chosen.target);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        } else if (chosen.action === "project") {
          openProjectModal(chosen.target);
        }
      });
    });
  }

  /* ---------------- Theme, Nav, Reveal & Forms ---------------- */
  function initThemeToggle() {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("vc-theme", next);
      } catch (e) {}
    });
  }

  function initMobileNav() {
    var btn = document.getElementById("mobileMenuBtn");
    var nav = document.getElementById("mobileNav");
    if (!btn || !nav) return;

    btn.addEventListener("click", function () {
      var nextOpen = nav.hidden;
      nav.hidden = !nextOpen;
      btn.setAttribute("aria-expanded", String(nextOpen));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initScrollSpyAndReveal() {
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var revealObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach(function (el) {
        revealObs.observe(el);
      });

      var sections = document.querySelectorAll("main section[id]");
      var navLinks = document.querySelectorAll(".main-nav a[data-nav]");
      var spyObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.getAttribute("id");
              navLinks.forEach(function (link) {
                link.classList.toggle(
                  "active",
                  link.getAttribute("data-nav") === id
                );
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach(function (sec) {
        spyObs.observe(sec);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("visible");
      });
    }
  }

  function initContact() {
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

    var form = document.getElementById("contactForm");
    var status = document.getElementById("formStatus");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = document.getElementById("senderName").value.trim();
        var subject = document.getElementById("messageSubject").value.trim();
        var body = document.getElementById("messageBody").value.trim();
        if (!name || !subject || !body) return;

        var mailto =
          "mailto:" +
          encodeURIComponent(PROFILE.email) +
          "?subject=" +
          encodeURIComponent(subject + " — from " + name) +
          "&body=" +
          encodeURIComponent("Hi Vyshnavi,\n\n" + body + "\n\nBest,\n" + name);

        if (status) {
          status.textContent = "Opening your default mail client...";
        }
        window.location.href = mailto;
      });
    }
  }

  function initEventListeners() {
    var searchInput = document.getElementById("projectSearch");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.searchQuery = searchInput.value;
        state.highlightedProjectId = null;
        renderProjects();
      });
    }

    var sortBtn = document.getElementById("sortToggle");
    var sortLabel = document.getElementById("sortLabel");
    if (sortBtn && sortLabel) {
      sortBtn.addEventListener("click", function () {
        state.sortMode = state.sortMode === "featured" ? "recent" : "featured";
        sortLabel.textContent =
          state.sortMode === "featured" ? "Featured First" : "Newest First";
        renderProjects();
      });
    }

    var closeModalBtn = document.getElementById("closeModalBtn");
    var projectModal = document.getElementById("projectModal");
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeProjectModal);
    if (projectModal) {
      projectModal.addEventListener("click", function (e) {
        if (e.target === projectModal) closeProjectModal();
      });
    }

    var openPaletteBtn = document.getElementById("openPaletteBtn");
    var paletteModal = document.getElementById("paletteModal");
    var paletteInput = document.getElementById("paletteInput");
    if (openPaletteBtn) openPaletteBtn.addEventListener("click", openPalette);
    if (paletteModal) {
      paletteModal.addEventListener("click", function (e) {
        if (e.target === paletteModal) closePalette();
      });
    }
    if (paletteInput) {
      paletteInput.addEventListener("input", function () {
        renderPaletteResults(paletteInput.value);
      });
    }

    document.addEventListener("keydown", function (e) {
      var activeTag =
        document.activeElement && document.activeElement.tagName
          ? document.activeElement.tagName.toLowerCase()
          : "";
      var isTyping = activeTag === "input" || activeTag === "textarea";

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openPalette();
      } else if (e.key === "/" && !isTyping) {
        e.preventDefault();
        openPalette();
      } else if (e.key === "Escape") {
        closeProjectModal();
        closePalette();
      }
    });
  }

  /* ---------------- Boot ---------------- */
  var yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderHeroStats();
  renderInternship();
  renderProjectFilters();
  renderProjects();
  renderSkillTabs();
  renderSkills();
  initThemeToggle();
  initMobileNav();
  initScrollSpyAndReveal();
  initContact();
  initEventListeners();
})();
