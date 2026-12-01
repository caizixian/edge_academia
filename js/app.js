/* ==========================================================================
   The PhD Power Trio — Application Router & View Renderer (js/app.js)
   ========================================================================== */

(function () {
  "use strict";

  var PowerTrio = (window.PowerTrio = window.PowerTrio || {});

  var expandedCourses = { "course-1": true, "course-2": true, "course-3": true };
  var collapsedModules = {};
  var refFilterPillar = "All";
  var refFilterType = "All";
  var refSearchQuery = "";

  var lessonScrollObserver = null;
  var activeTocIds = {};
  var progressRafPending = false;
  var lastScrolledLessonId = null;

  var SECTION_TYPE_LABELS = {
    reality: "Academic Reality",
    science: "Behavioral Science",
    protocol: "The Protocol",
    example: "In Practice",
    pitfalls: "Common Pitfalls",
    core: "Core Principle"
  };

  function parseRoute() {
    var raw = (window.location.hash || "#overview").replace(/^#/, "");
    if (!raw || raw === "/") return { view: "overview", param: null };
    var parts = raw.split("/");
    var head = parts[0];
    var rest = parts.slice(1).join("/");
    if (head === "overview" || head === "quick-start" || head === "lesson" || head === "tools" || head === "references") {
      return { view: head, param: rest ? decodeURIComponent(rest) : null };
    }
    return { view: "overview", param: null };
  }

  function parseProtocolStep(title, fallbackNum) {
    if (PowerTrio.Utils && typeof PowerTrio.Utils.parseProtocolStep === "function") {
      return PowerTrio.Utils.parseProtocolStep(title, fallbackNum);
    }
    var raw = String(title || "").trim();
    var m = raw.match(/^(?:Step\s+)?(\d+)\s*[.):—–-]\s+(.+)$/i);
    if (m) return { num: parseInt(m[1], 10), title: m[2].trim() };
    var mLetter = raw.match(/^Step\s+[A-Z]\s*[.):—–-]\s+(.+)$/i);
    if (mLetter) return { num: fallbackNum, title: mLetter[1].trim() };
    return { num: fallbackNum, title: raw };
  }

  function isTypingTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (el.isContentEditable) return true;
    return Boolean(el.closest && el.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']"));
  }

  function hasOpenDialog() {
    return Boolean(document.querySelector("dialog[open]"));
  }

  function toggleSidebar() {
    var shell = document.getElementById("app-shell");
    if (window.matchMedia("(max-width: 980px)").matches) {
      if (shell) shell.classList.toggle("is-mobile-open");
    } else {
      PowerTrio.Store.toggleSidebarCollapsed();
    }
  }

  /* ---------- Topbar Breadcrumb, Scroll Progress & Appearance Sync ---------- */
  function syncAppearanceControls() {
    var state = PowerTrio.Store.getState();
    var activeTheme = state.theme || document.documentElement.getAttribute("data-theme") || "paper";
    var activeFont = state.fontPreset || document.documentElement.getAttribute("data-font-preset") || "equity";
    var activeSize = state.fontSize || document.documentElement.getAttribute("data-font-size") || "default";

    var themeBtns = document.querySelectorAll("button[data-theme-choice]");
    for (var i = 0; i < themeBtns.length; i++) {
      var isThemeActive = themeBtns[i].getAttribute("data-theme-choice") === activeTheme;
      themeBtns[i].setAttribute("aria-pressed", String(isThemeActive));
      themeBtns[i].classList.toggle("is-active", isThemeActive);
    }

    var fontBtns = document.querySelectorAll("button[data-font-preset]");
    for (var f = 0; f < fontBtns.length; f++) {
      var isFontActive = fontBtns[f].getAttribute("data-font-preset") === activeFont;
      fontBtns[f].setAttribute("aria-pressed", String(isFontActive));
      fontBtns[f].classList.toggle("is-active", isFontActive);
    }

    var sizeBtns = document.querySelectorAll("button[data-font-size]");
    for (var s = 0; s < sizeBtns.length; s++) {
      var isSizeActive = sizeBtns[s].getAttribute("data-font-size") === activeSize;
      sizeBtns[s].setAttribute("aria-pressed", String(isSizeActive));
      sizeBtns[s].classList.toggle("is-active", isSizeActive);
    }
  }

  function alignPopoverToTrigger(popoverEl, triggerEl) {
    if (!popoverEl || !triggerEl) return;
    var rect = triggerEl.getBoundingClientRect();
    var rightGap = Math.max(12, Math.round(window.innerWidth - rect.right));
    var maxRight = Math.max(12, window.innerWidth - popoverEl.offsetWidth - 12);
    popoverEl.style.right = Math.min(rightGap, maxRight) + "px";
  }

  function syncHeaderControls() {
    var state = PowerTrio.Store.getState();
    var shell = document.getElementById("app-shell");
    if (shell) {
      shell.classList.toggle("is-sidebar-collapsed", Boolean(state.sidebarCollapsed));
    }

    syncAppearanceControls();

    var custBtn = document.getElementById("btn-customize-toggle");
    if (custBtn) {
      custBtn.classList.toggle("is-active", Boolean(state.customizeMode));
      custBtn.setAttribute("aria-pressed", state.customizeMode ? "true" : "false");
      custBtn.textContent = state.customizeMode ? "Done Customizing" : "Customize";
    }
  }

  function updateTopbarBreadcrumb(route) {
    var nav = document.getElementById("topbar-breadcrumb");
    if (!nav) return;

    var utils = PowerTrio.Utils;
    var sep = '<span class="breadcrumb-sep" aria-hidden="true">›</span>';
    var r = route || parseRoute();

    if (r.view === "lesson" && r.param) {
      var found = utils.findLessonById(r.param, { includeArchived: true });
      if (found) {
        var lessonLabel = found.lesson.number ? ("Lesson " + found.lesson.number) : found.lesson.title;
        nav.innerHTML =
          '<a href="#overview">Overview</a>' +
          sep +
          "<span>" + utils.escapeHtml(found.course.title) + "</span>" +
          sep +
          '<span class="breadcrumb-current" aria-current="page">' + utils.escapeHtml(lessonLabel) + "</span>";
        return;
      }
      nav.innerHTML = '<a href="#overview">Overview</a>' + sep + '<span class="breadcrumb-current" aria-current="page">Lesson</span>';
      return;
    }

    if (r.view === "quick-start") {
      nav.innerHTML = '<a href="#overview">Overview</a>' + sep + '<span class="breadcrumb-current" aria-current="page">Quick Start</span>';
      return;
    }

    if (r.view === "tools") {
      var catalog = (PowerTrio.DATA && PowerTrio.DATA.meta && PowerTrio.DATA.meta.toolsCatalog) || [];
      var activeToolId = r.param || "power-audit";
      var toolObj = catalog.find(function (t) { return t.id === activeToolId; });
      nav.innerHTML =
        '<a href="#overview">Overview</a>' +
        sep +
        '<a href="#tools">Portal Tools</a>' +
        (toolObj ? (sep + '<span class="breadcrumb-current" aria-current="page">' + utils.escapeHtml(toolObj.name) + "</span>") : "");
      return;
    }

    if (r.view === "references") {
      nav.innerHTML = '<a href="#overview">Overview</a>' + sep + '<span class="breadcrumb-current" aria-current="page">Academic References</span>';
      return;
    }

    nav.innerHTML = '<span class="breadcrumb-current" aria-current="page">Overview</span>';
  }

  function updateReadingProgress() {
    var bar = document.getElementById("reading-progress-bar");
    if (!bar) return;

    var route = parseRoute();
    if (route.view !== "lesson") {
      bar.style.width = "0%";
      bar.classList.remove("is-visible");
      return;
    }

    var scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    var pct = scrollMax > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollMax) * 100)) : 0;
    bar.style.width = pct.toFixed(2) + "%";
    bar.classList.add("is-visible");
  }

  function scheduleReadingProgressUpdate() {
    if (progressRafPending) return;
    progressRafPending = true;
    window.requestAnimationFrame(function () {
      progressRafPending = false;
      updateReadingProgress();
    });
  }

  /* ---------- Lesson Scroll-Spy ("On This Page" Jump Rail) ---------- */
  function teardownLessonScrollSpy() {
    if (lessonScrollObserver) {
      lessonScrollObserver.disconnect();
      lessonScrollObserver = null;
    }
    activeTocIds = {};
  }

  function setActiveTocLink(targetId) {
    if (!targetId) return;
    var links = document.querySelectorAll(".lesson-toc-rail .toc-rail-link[data-toc-target]");
    for (var i = 0; i < links.length; i++) {
      var isMatch = links[i].getAttribute("data-toc-target") === targetId;
      links[i].classList.toggle("is-active", isMatch);
      if (isMatch) {
        links[i].setAttribute("aria-current", "location");
      } else {
        links[i].removeAttribute("aria-current");
      }
    }
  }

  function setupLessonScrollSpy(container) {
    teardownLessonScrollSpy();
    if (!container) return;

    var anchors = Array.prototype.slice.call(container.querySelectorAll("[data-toc-anchor]"));
    if (anchors.length === 0) return;

    setActiveTocLink(anchors[0].id);

    if (typeof window.IntersectionObserver !== "function") return;

    lessonScrollObserver = new window.IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          var id = entries[i].target.id;
          if (entries[i].isIntersecting) {
            activeTocIds[id] = true;
          } else {
            delete activeTocIds[id];
          }
        }

        // Pick first visible anchor in document order
        for (var a = 0; a < anchors.length; a++) {
          if (activeTocIds[anchors[a].id]) {
            setActiveTocLink(anchors[a].id);
            return;
          }
        }

        // Fallback: pick last anchor whose top scrolled above the reading threshold
        var threshold = 110;
        var chosen = anchors[0].id;
        for (var b = 0; b < anchors.length; b++) {
          var rect = anchors[b].getBoundingClientRect();
          if (rect.top <= threshold) {
            chosen = anchors[b].id;
          }
        }
        setActiveTocLink(chosen);
      },
      {
        rootMargin: "-84px 0px -65% 0px",
        threshold: [0, 0.1]
      }
    );

    for (var k = 0; k < anchors.length; k++) {
      lessonScrollObserver.observe(anchors[k]);
    }
  }

  /* ---------- Sidebar TOC ---------- */
  function renderSidebar() {
    var sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    var state = PowerTrio.Store.getState();
    var utils = PowerTrio.Utils;
    var route = parseRoute();
    var courses = PowerTrio.Store.getMergedCurriculum({
      includeArchived: Boolean(state.customizeMode && state.showArchived)
    });

    // Auto-expand active lesson's course & module
    if (route.view === "lesson" && route.param) {
      var activeFound = utils.findLessonById(route.param, { includeArchived: true });
      if (activeFound) {
        expandedCourses[activeFound.course.id] = true;
        delete collapsedModules[activeFound.module.id];
      }
    } else {
      lastScrolledLessonId = null;
    }

    var activeFlat = utils.getFlatLessons({ includeArchived: false });
    var totalLessons = activeFlat.length;
    var doneCount = 0;
    for (var i = 0; i < activeFlat.length; i++) {
      if (state.completedLessons[activeFlat[i].lesson.id]) doneCount++;
    }
    var pct = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;
    var refCount = (PowerTrio.DATA && Array.isArray(PowerTrio.DATA.references)) ? PowerTrio.DATA.references.length : 0;
    var toolCount = (PowerTrio.DATA && PowerTrio.DATA.meta && Array.isArray(PowerTrio.DATA.meta.toolsCatalog))
      ? PowerTrio.DATA.meta.toolsCatalog.length
      : 9;

    var allCoursesExpanded = courses.length > 0 && courses.every(function (c) {
      return expandedCourses[c.id] !== false;
    });

    var html = [];

    // Overall Progress
    html.push(
      '<div class="sidebar-progress">' +
      '<div class="sidebar-progress-top"><strong>OS Progress</strong><span>' +
      doneCount + " / " + totalLessons + " · " + pct + "%</span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      "</div>"
    );

    // Quick Nav Links
    html.push('<nav class="sidebar-nav-group" aria-label="Primary sections">');
    html.push('<div class="sidebar-section-label">Operating System</div>');
    html.push(navLinkHtml("#overview", "Overview & OS Map", route.view === "overview", ""));
    html.push(navLinkHtml("#quick-start", "Quick Start (Walk · Work · Win)", route.view === "quick-start", "3 moves"));
    html.push(navLinkHtml("#tools", "Portal Tools", route.view === "tools", String(toolCount)));
    html.push(navLinkHtml("#references", "Academic References", route.view === "references", String(refCount)));
    html.push("</nav>");

    // Curriculum Tree
    html.push("<div>");
    html.push(
      '<div class="sidebar-section-head">' +
      '<div class="sidebar-section-label">Curriculum</div>' +
      '<button type="button" class="sidebar-expand-btn" data-toggle-all-courses aria-label="' +
      (allCoursesExpanded ? "Collapse all courses" : "Expand all courses") +
      '">' +
      (allCoursesExpanded ? "Collapse all" : "Expand all") +
      "</button>" +
      "</div>"
    );

    courses.forEach(function (course) {
      var cTotal = 0;
      var cDone = 0;
      (course.modules || []).forEach(function (mod) {
        (mod.lessons || []).forEach(function (les) {
          if (!les.isArchived) {
            cTotal++;
            if (state.completedLessons[les.id]) cDone++;
          }
        });
      });
      var isExpanded = expandedCourses[course.id] !== false;

      html.push('<div class="toc-course">');
      html.push(
        '<button type="button" class="toc-course-header" data-toggle-course="' +
          utils.escapeHtml(course.id) +
          '" aria-expanded="' +
          (isExpanded ? "true" : "false") +
          '">' +
          '<div class="toc-course-meta">' +
          '<span class="toc-course-pillar" data-pillar="' + utils.escapeHtml(course.pillar) + '">' +
          "Course " + utils.escapeHtml(course.order) + " · " + utils.escapeHtml(course.pillar) +
          "</span>" +
          '<span class="toc-course-title">' + utils.escapeHtml(course.title) + "</span>" +
          "</div>" +
          '<span class="toc-course-progress">' + cDone + "/" + cTotal + "</span>" +
          "</button>"
      );

      if (isExpanded) {
        html.push('<div class="toc-modules">');
        (course.modules || []).forEach(function (mod) {
          var isModCollapsed = Boolean(collapsedModules[mod.id]);
          html.push('<div class="toc-module">');
          html.push(
            '<button type="button" class="toc-module-header" data-toggle-module="' +
              utils.escapeHtml(mod.id) +
              '">' +
              "<span>" +
              (mod.number ? utils.escapeHtml(mod.number) + " · " : "") +
              utils.escapeHtml(mod.title) +
              (mod.isArchived ? " (Archived)" : "") +
              "</span>" +
              "<span>" + (isModCollapsed ? "+" : "–") + "</span>" +
              "</button>"
          );

          if (!isModCollapsed) {
            html.push('<div class="toc-lessons">');
            (mod.lessons || []).forEach(function (lesson) {
              var isCurrent = route.view === "lesson" && route.param === lesson.id;
              var isChecked = Boolean(state.completedLessons[lesson.id]);
              html.push(
                '<div class="toc-lesson-row' +
                  (isCurrent ? " is-active" : "") +
                  (lesson.isArchived ? " is-archived" : "") +
                  '">' +
                  '<input type="checkbox" class="toc-check" data-check-lesson="' +
                  utils.escapeHtml(lesson.id) +
                  '"' +
                  (isChecked ? " checked" : "") +
                  ' aria-label="Mark ' + utils.escapeHtml(lesson.title) + ' complete">' +
                  '<a class="toc-lesson-link" href="#lesson/' + encodeURIComponent(lesson.id) + '"' +
                  (isCurrent ? ' aria-current="page"' : "") + ">" +
                  "<span>" +
                  (lesson.number ? '<span class="toc-lesson-num">' + utils.escapeHtml(lesson.number) + "</span> " : "") +
                  utils.escapeHtml(lesson.title) +
                  "</span>" +
                  '<span class="toc-lesson-sub">' +
                  (lesson.duration ? "<span>" + utils.escapeHtml(lesson.duration) + "</span>" : "") +
                  (lesson.isCustom ? '<span class="status-pill is-custom">Custom</span>' : "") +
                  (lesson.isEdited && !lesson.isCustom ? '<span class="status-pill is-edited">Edited</span>' : "") +
                  (lesson.isArchived ? '<span class="status-pill is-archived">Archived</span>' : "") +
                  "</span>" +
                  "</a>" +
                  "</div>"
              );
            });

            if (state.customizeMode) {
              html.push(
                '<button type="button" class="btn btn-xs btn-soft" style="margin:4px 0 2px 22px;align-self:flex-start;" data-cust-add-lesson="' +
                  utils.escapeHtml(mod.id) +
                  '">+ Add Lesson</button>'
              );
            }
            html.push("</div>");
          }
          html.push("</div>");
        });

        if (state.customizeMode) {
          html.push(
            '<button type="button" class="btn btn-xs btn-soft" style="margin-top:4px;width:100%;" data-cust-add-module="' +
              utils.escapeHtml(course.id) +
              '">+ Add Module to Course ' + utils.escapeHtml(course.order) + "</button>"
          );
        }
        html.push("</div>");
      }
      html.push("</div>");
    });

    html.push("</div>");

    // Subtle Keyboard Shortcut Hint Strip
    html.push(
      '<div class="sidebar-shortcut-strip" aria-label="Keyboard shortcuts">' +
      '<span class="shortcut-item"><kbd>/</kbd> Search</span>' +
      '<span class="shortcut-item"><kbd>[</kbd><kbd>]</kbd> Prev/Next</span>' +
      '<span class="shortcut-item"><kbd>b</kbd> Sidebar</span>' +
      "</div>"
    );

    sidebar.innerHTML = html.join("");

    // Smoothly scroll newly active lesson item into view inside sidebar
    if (route.view === "lesson" && route.param && route.param !== lastScrolledLessonId) {
      lastScrolledLessonId = route.param;
      window.requestAnimationFrame(function () {
        var activeRow = sidebar.querySelector(".toc-lesson-row.is-active");
        if (activeRow && typeof activeRow.scrollIntoView === "function") {
          activeRow.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      });
    }
  }

  function navLinkHtml(href, label, isActive, badge) {
    var utils = PowerTrio.Utils;
    return (
      '<a class="nav-link' + (isActive ? " is-active" : "") + '" href="' + href + '"' +
      (isActive ? ' aria-current="page"' : "") + ">" +
      '<span class="nav-link-left">' + utils.escapeHtml(label) + "</span>" +
      (badge ? '<span class="nav-count">' + utils.escapeHtml(badge) + "</span>" : "") +
      "</a>"
    );
  }

  /* ---------- Customize Studio Banner ---------- */
  function renderCustomizeBanner() {
    var state = PowerTrio.Store.getState();
    if (!state.customizeMode) return "";
    var archivedCount = PowerTrio.Customizer.countArchivedItems();
    return (
      '<div class="customize-banner" role="region" aria-label="Customization Studio controls">' +
      '<div class="customize-banner-copy">' +
      "<strong>Customize Curriculum Mode</strong>" +
      "<span>Edit courses, modules, lessons, sections, exercises, reorder items, or export your customized handbook.</span>" +
      "</div>" +
      '<div class="customize-banner-actions">' +
      '<button type="button" class="btn btn-sm' + (state.showArchived ? " is-active" : "") + '" data-toggle-archived>' +
      (state.showArchived ? "Hide Archived (" + archivedCount + ")" : "Show Archived (" + archivedCount + ")") +
      "</button>" +
      '<button type="button" class="btn btn-sm" data-export-md>Export .md</button>' +
      '<button type="button" class="btn btn-sm" data-export-json>Export .json</button>' +
      '<button type="button" class="btn btn-sm btn-danger-soft" data-reset-all>Reset All</button>' +
      '<button type="button" class="btn btn-sm btn-primary" data-exit-customize>Done</button>' +
      "</div>" +
      "</div>"
    );
  }

  /* ---------- Overview View ---------- */
  function renderOverview(container) {
    var data = PowerTrio.DATA || {};
    var meta = data.meta || {};
    var state = PowerTrio.Store.getState();
    var utils = PowerTrio.Utils;
    var courses = PowerTrio.Store.getMergedCurriculum({
      includeArchived: Boolean(state.customizeMode && state.showArchived)
    });
    var flat = utils.getFlatLessons({ includeArchived: false });
    var completedCount = 0;
    for (var ci = 0; ci < flat.length; ci++) {
      if (state.completedLessons[flat[ci].lesson.id]) completedCount++;
    }
    var nextUnfinished = flat.find(function (item) { return !state.completedLessons[item.lesson.id]; }) || flat[0];
    var lastLessonId = typeof PowerTrio.Store.getLastLesson === "function"
      ? PowerTrio.Store.getLastLesson()
      : (state.lastVisitedLessonId || null);
    var lastFound = lastLessonId
      ? flat.find(function (item) { return item.lesson.id === lastLessonId; })
      : null;

    var isFreshStart = !lastFound && completedCount === 0;
    var resumeTarget = isFreshStart
      ? flat[0]
      : ((lastFound && !state.completedLessons[lastFound.lesson.id]) ? lastFound : (nextUnfinished || lastFound || flat[0]));

    var html = [];
    html.push('<div class="view-container">');
    html.push(renderCustomizeBanner());

    // Hero
    html.push('<section class="hero-card">');
    html.push('<div class="hero-kicker">Academic Operating System · PhD Power Trio</div>');
    html.push('<h1 class="hero-title">' + utils.escapeHtml(meta.title || "The PhD Power Trio") + "</h1>");
    if (meta.tagline) {
      html.push('<p class="hero-tagline">“' + utils.escapeHtml(meta.tagline) + "”</p>");
    }
    if (meta.heroSummary) {
      html.push('<p class="hero-summary overview-prose">' + utils.formatInlineText(meta.heroSummary) + "</p>");
    }
    var refTotal = Array.isArray(data.references) ? data.references.length : 0;
    var toolTotal = Array.isArray(meta.toolsCatalog) ? meta.toolsCatalog.length : 9;
    html.push('<div class="hero-meta-row">');
    if (meta.author) {
      var cleanAuthor = String(meta.author).replace(/\s*\(Practical Local Synthesis\)\s*/i, "").trim();
      html.push("<span><strong>Curriculum by:</strong> " + utils.escapeHtml(cleanAuthor) + "</span>");
    }
    html.push('<span class="hero-stats">' + courses.length + " Subsystems · " + flat.length + " Lessons · " + toolTotal + " Interactive Tools · " + refTotal + " Peer-Reviewed References</span>");
    html.push("</div>");

    // Smart Resume CTA Strip
    if (resumeTarget) {
      var resumeNum = resumeTarget.lesson.number ? ("Lesson " + resumeTarget.lesson.number) : "Lesson";
      var primaryCtaLabel = isFreshStart
        ? ("Start " + resumeNum)
        : ("Continue: " + resumeNum + " — " + resumeTarget.lesson.title);
      var resumeKicker = isFreshStart
        ? "Start Your Academic OS"
        : (completedCount > 0
          ? ("Up Next · " + completedCount + " of " + flat.length + " lessons complete")
          : "Resume Where You Left Off");

      html.push('<div class="resume-cta-strip">');
      html.push('<div class="resume-cta-meta">');
      html.push('<span class="resume-kicker">' + utils.escapeHtml(resumeKicker) + "</span>");
      html.push(
        '<div class="resume-cta-detail">' +
        utils.escapeHtml(resumeTarget.course.title) +
        " · " +
        utils.escapeHtml(resumeTarget.lesson.title) +
        "</div>"
      );
      html.push("</div>");
      html.push('<div class="resume-cta-buttons">');
      html.push(
        '<a class="btn btn-primary" href="#lesson/' + encodeURIComponent(resumeTarget.lesson.id) + '">' +
        utils.escapeHtml(primaryCtaLabel) +
        " →</a>"
      );
      html.push('<a class="btn btn-soft" href="#quick-start">Quick Start (Walk · Work · Win)</a>');
      html.push("</div>");
      html.push("</div>");
    }

    html.push('<div class="hero-actions">');
    html.push('<a class="btn btn-sm" href="#tools">Open Portal Tools</a>');
    html.push('<a class="btn btn-sm" href="#references">Browse Academic References</a>');
    html.push("</div>");
    html.push("</section>");

    // OS Diagnosis & Three Pillars
    if (meta.osDiagnosis) {
      var diag = meta.osDiagnosis;
      html.push('<section class="section-block">');
      html.push('<div class="section-head"><h2>Why Tips Fail &amp; Why an OS Wins</h2><p>Replacing "' + utils.escapeHtml(diag.enemy || "Academic Suffering Culture") + '" with interlocking infrastructure.</p></div>');
      html.push('<div class="os-grid">');

      html.push('<div class="card">');
      html.push('<span class="pillar-badge" style="background:var(--danger-soft);color:var(--danger);">The Broken Loop</span>');
      html.push('<p style="margin-top:10px;font-size:var(--text-sm,0.96875rem);color:var(--text-muted);">Running a research career on scattered tips instead of an operating system produces the same exhausting cycle:</p>');
      html.push('<div class="broken-loop-list">');
      (diag.brokenLoop || []).forEach(function (step, idx) {
        html.push('<span class="loop-node">' + utils.escapeHtml(step) + "</span>");
        if (idx < diag.brokenLoop.length - 1) html.push('<span class="loop-arrow">→</span>');
      });
      html.push("</div>");
      html.push('<p style="font-size:var(--text-sm,0.96875rem);color:var(--text-muted);"><strong>The Enemy:</strong> ' + utils.escapeHtml(diag.enemy || "Academic Suffering Culture") + " — the myth that exhaustion equals rigor.</p>");
      html.push("</div>");

      html.push('<div class="card">');
      if (diag.coreEquation) {
        html.push('<div class="equation-banner">System Compounding: ' + utils.escapeHtml(diag.coreEquation) + "</div>");
      }
      html.push('<div class="pillars-grid">');
      (diag.pillars || []).forEach(function (p) {
        var targetCourse = courses.find(function (c) { return c.id === p.courseId; });
        var firstLes = targetCourse && targetCourse.modules[0] && targetCourse.modules[0].lessons[0];
        html.push(
          '<div class="pillar-card" data-pillar="' + utils.escapeHtml(p.name) + '">' +
            '<span class="pillar-badge" data-pillar="' + utils.escapeHtml(p.name) + '">' + utils.escapeHtml(p.name) + "</span>" +
            "<h3>" + utils.escapeHtml(targetCourse ? targetCourse.title : p.name) + "</h3>" +
            "<p>" + utils.formatInlineText(p.summary || "") + "</p>" +
            (firstLes
              ? '<a class="btn btn-sm" href="#lesson/' + encodeURIComponent(firstLes.id) + '">Open Subsystem →</a>'
              : "") +
            "</div>"
        );
      });
      html.push("</div></div>");

      html.push("</div></section>");
    }

    // Quick Start Preview
    if (meta.quickStart) {
      html.push('<section class="section-block">');
      html.push('<div class="section-head"><h2>Daily Entry: Walk · Work · Win</h2><a class="btn btn-sm btn-soft" href="#quick-start">Full Quick Start &amp; Weekly Planner →</a></div>');
      html.push('<div class="moves-grid">');
      (meta.quickStart.moves || []).forEach(function (mv) {
        html.push(
          '<div class="move-card">' +
            '<span class="move-step">' + utils.escapeHtml(mv.step) + "</span>" +
            "<h3>" + utils.escapeHtml(mv.subtitle) + "</h3>" +
            '<p style="font-size:var(--text-sm,0.96875rem);color:var(--text-muted);line-height:1.5;">' + utils.formatInlineText(mv.protocol) + "</p>" +
            (mv.tinyVersion
              ? '<div class="tiny-floor-box"><strong>Bad-Day Floor</strong>' + utils.formatInlineText(mv.tinyVersion) + "</div>"
              : "") +
            "</div>"
        );
      });
      html.push("</div></section>");
    }

    // Workbook Checklist
    if (Array.isArray(meta.workbookChecklist) && meta.workbookChecklist.length > 0) {
      html.push('<section class="section-block">');
      html.push('<div class="section-head"><h2>PhD Power Trio Workbook Checklist</h2><p>Pen-and-paper and portal integration checkpoints.</p></div>');
      html.push('<div class="workbook-grid">');
      meta.workbookChecklist.forEach(function (wb) {
        var checked = Boolean(state.workbookChecks[wb.id]);
        var actionsHtml = "";
        if (wb.toolId || wb.lessonId) {
          actionsHtml =
            '<div class="workbook-actions">' +
            (wb.toolId
              ? '<a class="btn btn-xs btn-soft" href="#tools/' + encodeURIComponent(wb.toolId) + '">Open Tool →</a>'
              : "") +
            (wb.lessonId
              ? '<a class="btn btn-xs" href="#lesson/' + encodeURIComponent(wb.lessonId) + '">Read Lesson →</a>'
              : "") +
            "</div>";
        }
        html.push(
          '<div class="workbook-item' + (checked ? " is-done" : "") + '">' +
            '<input type="checkbox" data-wb-check="' + utils.escapeHtml(wb.id) + '"' + (checked ? " checked" : "") + ' aria-label="' + utils.escapeHtml(wb.title) + '">' +
            '<div class="workbook-body">' +
            "<strong>" + utils.escapeHtml(wb.title) + "</strong>" +
            "<p>" + utils.formatInlineText(wb.description || "") + "</p>" +
            actionsHtml +
            "</div></div>"
        );
      });
      html.push("</div></section>");
    }

    // Course Cards
    html.push('<section class="section-block">');
    html.push('<div class="section-head"><h2>The Three Subsystems (Courses &amp; Modules)</h2><p>Select any module or lesson to begin, or toggle Customize to edit the curriculum.</p></div>');
    html.push('<div class="courses-stack">');

    courses.forEach(function (course) {
      var cLessons = [];
      (course.modules || []).forEach(function (m) {
        (m.lessons || []).forEach(function (l) {
          if (!l.isArchived) cLessons.push(l);
        });
      });
      var cDone = cLessons.filter(function (l) { return state.completedLessons[l.id]; }).length;
      var cPct = cLessons.length ? Math.round((cDone / cLessons.length) * 100) : 0;

      html.push('<article class="course-card" data-pillar="' + utils.escapeHtml(course.pillar) + '">');
      html.push('<div class="course-card-top">');
      html.push("<div>");
      html.push('<span class="pillar-badge" data-pillar="' + utils.escapeHtml(course.pillar) + '">Subsystem ' + utils.escapeHtml(course.order) + " · " + utils.escapeHtml(course.pillar) + "</span>");
      if (course.isEdited) html.push(' <span class="status-pill is-edited">Edited</span>');
      html.push('<h3 class="course-card-title">' + utils.escapeHtml(course.title) + "</h3>");
      if (course.subtitle) html.push('<div class="course-card-subtitle">' + utils.escapeHtml(course.subtitle) + "</div>");
      html.push("</div>");

      html.push('<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">');
      if (course.durationLabel) html.push('<span class="duration-pill">' + utils.escapeHtml(course.durationLabel) + "</span>");
      html.push('<span class="course-progress-meta">' + cDone + "/" + cLessons.length + " complete (" + cPct + "%)</span>");
      html.push("</div>");
      html.push("</div>");

      if (state.customizeMode) {
        html.push(
          '<div class="customize-toolbar">' +
            '<button type="button" class="btn btn-xs" data-cust-edit-course="' + utils.escapeHtml(course.id) + '">Edit Course Details</button>' +
            '<button type="button" class="btn btn-xs btn-soft" data-cust-add-module="' + utils.escapeHtml(course.id) + '">+ Add Module</button>' +
            "</div>"
        );
      }

      if (course.epigraph) {
        html.push('<blockquote class="course-epigraph">“' + utils.escapeHtml(course.epigraph) + "”</blockquote>");
      }

      if (course.overview) {
        var paras = String(course.overview).split(/\n\s*\n/);
        html.push('<div class="course-overview-text overview-prose">');
        paras.forEach(function (p) {
          if (p.trim()) html.push("<p>" + utils.formatInlineText(p.trim()) + "</p>");
        });
        html.push("</div>");
      }

      if (Array.isArray(course.keyOutcomes) && course.keyOutcomes.length > 0) {
        html.push('<ul class="course-outcomes">');
        course.keyOutcomes.forEach(function (out) {
          html.push("<li>" + utils.formatInlineText(out) + "</li>");
        });
        html.push("</ul>");
      }

      if (Array.isArray(course.toolIds) && course.toolIds.length > 0) {
        html.push('<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">');
        course.toolIds.forEach(function (tid) {
          var tMeta = (meta.toolsCatalog || []).find(function (t) { return t.id === tid; });
          html.push(
            '<a class="btn btn-xs btn-soft" href="#tools/' + encodeURIComponent(tid) + '">Tool: ' +
              utils.escapeHtml(tMeta ? tMeta.name : tid) + " →</a>"
          );
        });
        html.push("</div>");
      }

      // Module Preview Cards
      html.push('<div class="module-preview-grid">');
      (course.modules || []).forEach(function (mod, mIdx) {
        var firstL = mod.lessons && mod.lessons[0];
        var modLessonCount = (mod.lessons || []).length;
        html.push('<div class="module-chip-card' + (mod.isArchived ? " is-archived" : "") + '">');
        html.push('<span class="mod-num">' + utils.escapeHtml(mod.number || "Module") + " · " + modLessonCount + (modLessonCount === 1 ? " lesson" : " lessons") + "</span>");
        html.push('<span class="mod-title">' + utils.escapeHtml(mod.title) + "</span>");
        if (mod.summary) html.push('<span class="mod-summary">' + utils.formatInlineText(mod.summary) + "</span>");
        html.push('<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px;">');
        if (firstL) {
          html.push('<a class="btn btn-xs" href="#lesson/' + encodeURIComponent(firstL.id) + '">Open →</a>');
        }
        if (state.customizeMode) {
          html.push('<button type="button" class="btn btn-xs" data-cust-edit-module="' + utils.escapeHtml(mod.id) + '" data-course-id="' + utils.escapeHtml(course.id) + '">Edit</button>');
          html.push('<button type="button" class="btn btn-xs" data-cust-add-lesson="' + utils.escapeHtml(mod.id) + '">+ Lesson</button>');
          html.push('<button type="button" class="btn btn-xs" data-cust-move-mod="' + utils.escapeHtml(mod.id) + '" data-course-id="' + utils.escapeHtml(course.id) + '" data-dir="-1"' + (mIdx === 0 ? " disabled" : "") + ">↑</button>");
          html.push('<button type="button" class="btn btn-xs" data-cust-move-mod="' + utils.escapeHtml(mod.id) + '" data-course-id="' + utils.escapeHtml(course.id) + '" data-dir="1"' + (mIdx === course.modules.length - 1 ? " disabled" : "") + ">↓</button>");
          html.push(
            '<button type="button" class="btn btn-xs ' + (mod.isArchived ? "btn-soft" : "btn-danger-soft") + '" data-cust-archive-mod="' + utils.escapeHtml(mod.id) + '" data-archive="' + (mod.isArchived ? "0" : "1") + '">' +
              (mod.isArchived ? "Restore" : "Archive") + "</button>"
          );
          if (mod.isCustom) {
            html.push('<button type="button" class="btn btn-xs btn-danger-soft" data-cust-del-mod="' + utils.escapeHtml(mod.id) + '">Delete</button>');
          }
        }
        html.push("</div></div>");
      });
      html.push("</div>");

      html.push("</article>");
    });

    html.push("</div></section>");
    html.push("</div>");
    container.innerHTML = html.join("");
  }

  /* ---------- Quick Start & Weekly Planner View ---------- */
  function renderQuickStart(container) {
    var meta = (PowerTrio.DATA && PowerTrio.DATA.meta) || {};
    var qs = meta.quickStart || {};
    var wp = meta.weeklyPlanner || {};
    var utils = PowerTrio.Utils;
    var html = [];

    html.push('<div class="view-container reading-column">');
    html.push(renderCustomizeBanner());
    html.push('<div class="breadcrumbs"><a href="#overview">Overview</a><span>/</span><span>Quick Start &amp; Weekly Planner</span></div>');

    html.push('<section class="hero-card">');
    html.push('<span class="pillar-badge" data-pillar="Quick Start">Quick Start Protocol</span>');
    html.push('<h1 class="hero-title" style="margin-top:10px;">' + utils.escapeHtml(qs.title || "Quick Start Guide: Walk. Work. Win.") + "</h1>");
    if (qs.subtitle) html.push('<p class="hero-tagline">' + utils.escapeHtml(qs.subtitle) + "</p>");
    if (Array.isArray(qs.introParagraphs) && qs.introParagraphs.length > 0) {
      html.push('<div class="quickstart-body">');
      qs.introParagraphs.forEach(function (p) {
        html.push("<p>" + utils.formatInlineText(p) + "</p>");
      });
      html.push("</div>");
    }
    html.push('<div class="hero-actions" style="margin-top:18px;">');
    html.push('<a class="btn btn-primary" href="#tools/www-tracker">Open Interactive Walk · Work · Win Tracker &amp; Weekly Planner →</a>');
    html.push("</div></section>");

    // Three Daily Moves
    html.push('<section class="section-block">');
    html.push('<div class="section-head"><h2>The Three Daily Moves (Before Lunch)</h2></div>');
    html.push('<div class="moves-grid" style="grid-template-columns:1fr;">');
    (qs.moves || []).forEach(function (mv) {
      html.push('<article class="move-card">');
      html.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">');
      html.push('<span class="move-step">' + utils.escapeHtml(mv.step) + "</span>");
      if (Array.isArray(mv.citationIds) && mv.citationIds.length) {
        html.push('<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          mv.citationIds.map(function (cid) { return utils.formatInlineText("[[" + cid + "]]"); }).join("") +
          "</div>");
      }
      html.push("</div>");
      html.push("<h3>" + utils.escapeHtml(mv.subtitle) + "</h3>");
      if (mv.protocol) html.push('<p class="quickstart-body">' + utils.formatInlineText(mv.protocol) + "</p>");
      if (mv.tinyVersion) {
        html.push('<div class="tiny-floor-box"><strong>Bad-Day Floor (Minimum Viable Dose)</strong>' + utils.formatInlineText(mv.tinyVersion) + "</div>");
      }
      if (mv.identityAnchor) {
        html.push('<div class="ped-callout"><span class="callout-label">Identity Anchor</span>' + utils.formatInlineText(mv.identityAnchor) + "</div>");
      }
      html.push("</article>");
    });
    html.push("</div></section>");

    // Weekly Focus Planner
    html.push('<section class="section-block">');
    html.push('<div class="section-head"><h2>' + utils.escapeHtml(wp.title || "Weekly Focus Planner") + "</h2><p>" + utils.escapeHtml(wp.subtitle || "") + "</p></div>");
    html.push('<div class="planner-steps">');
    (wp.steps || []).forEach(function (st, idx) {
      var parsedWp = parseProtocolStep(st.title, st.step || (idx + 1));
      html.push(
        '<div class="planner-step-card" data-step-num="' + utils.escapeHtml(parsedWp.num) + '">' +
          '<div class="step-num-badge" aria-hidden="true">' + utils.escapeHtml(parsedWp.num) + "</div>" +
          "<div>" +
          '<h3 style="font-family:var(--font-serif);font-size:1.18rem;margin-bottom:5px;color:var(--text-strong);">' +
          utils.formatInlineText(parsedWp.title) + "</h3>" +
          '<p class="quickstart-body" style="color:var(--text-muted);">' + utils.formatInlineText(st.prompt) + "</p>"
      );
      if (st.guide) {
        var g = st.guide;
        html.push('<details class="planner-step-guide">');
        html.push("<summary>" + utils.escapeHtml(g.summaryLabel || "Why This Step Works · Deep Dive") + "</summary>");
        html.push('<div class="planner-step-guide-body">');
        if (g.hook) {
          html.push('<p class="quickstart-body">' + utils.formatInlineText(g.hook) + "</p>");
        }
        if (g.example) {
          html.push('<div class="planner-example-box">');
          html.push('<div class="planner-example-col is-before"><span class="planner-example-label">' + utils.escapeHtml(g.example.beforeLabel || "Before") + '</span><span class="planner-example-before">' + utils.formatInlineText(g.example.before || "") + "</span></div>");
          html.push('<div class="planner-example-arrow" aria-hidden="true">→</div>');
          html.push('<div class="planner-example-col is-after"><span class="planner-example-label">' + utils.escapeHtml(g.example.afterLabel || "After") + '</span>');
          if (Array.isArray(g.example.after) && g.example.after.length) {
            html.push("<ul>");
            g.example.after.forEach(function (item) {
              html.push("<li>" + utils.formatInlineText(item) + "</li>");
            });
            html.push("</ul>");
          }
          if (g.example.note) {
            html.push('<p class="planner-example-note">' + utils.formatInlineText(g.example.note) + "</p>");
          }
          html.push("</div></div>");
        }
        if (Array.isArray(g.science) && g.science.length) {
          html.push('<div class="planner-science-grid">');
          g.science.forEach(function (sci) {
            html.push('<div class="planner-science-card">');
            if (sci.title) html.push("<h4>" + utils.formatInlineText(sci.title) + "</h4>");
            if (sci.text) html.push("<p>" + utils.formatInlineText(sci.text) + "</p>");
            html.push("</div>");
          });
          html.push("</div>");
        }
        if (Array.isArray(g.rules) && g.rules.length) {
          html.push('<ul class="planner-rules-list">');
          g.rules.forEach(function (rule) {
            html.push("<li>" + utils.formatInlineText(rule) + "</li>");
          });
          html.push("</ul>");
        }
        html.push("</div></details>");
      }
      html.push("</div></div>");
    });
    html.push("</div>");

    if (wp.closingMaxim) {
      html.push('<div class="ped-callout" style="margin-top:18px;"><span class="callout-label">Weekly Maxim</span>' + utils.formatInlineText(wp.closingMaxim) + "</div>");
    }

    html.push('<div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap;">');
    html.push('<a class="btn btn-primary" href="#tools/www-tracker">Use Interactive Walk · Work · Win Tracker &amp; Weekly Planner →</a>');
    html.push('<a class="btn" href="#overview">Back to Overview</a>');
    html.push("</div></section>");

    html.push("</div>");
    container.innerHTML = html.join("");
  }

  /* ---------- Lesson View ---------- */
  function renderLesson(container, lessonId) {
    var utils = PowerTrio.Utils;
    var state = PowerTrio.Store.getState();
    var found = utils.findLessonById(lessonId, { includeArchived: true });

    if (!found) {
      container.innerHTML =
        '<div class="view-container reading-column"><div class="card">' +
        "<h2>Lesson Not Found</h2>" +
        '<p style="margin:10px 0 16px;color:var(--text-muted);">The requested lesson could not be found in the current curriculum.</p>' +
        '<a class="btn btn-primary" href="#overview">Return to Overview</a>' +
        "</div></div>";
      return;
    }

    var course = found.course;
    var mod = found.module;
    var lesson = found.lesson;

    // Persist last visited lesson safely without triggering re-render loop
    if (typeof PowerTrio.Store.setLastLesson === "function") {
      var prevLast = typeof PowerTrio.Store.getLastLesson === "function" ? PowerTrio.Store.getLastLesson() : null;
      if (prevLast !== lesson.id) {
        PowerTrio.Store.setLastLesson(lesson.id);
      }
    }

    var isCompleted = Boolean(state.completedLessons[lesson.id]);
    var isOriginal = Boolean(utils.getOriginalLesson(lesson.id));
    var lessonIndexInMod = mod.lessons.findIndex(function (l) { return l.id === lesson.id; });
    var answers = (state.exerciseAnswers && state.exerciseAnswers[lesson.id]) || {};
    var noteText = (state.personalNotes && state.personalNotes[lesson.id]) || "";
    var tCatalog = (PowerTrio.DATA && PowerTrio.DATA.meta && PowerTrio.DATA.meta.toolsCatalog) || [];
    var sections = Array.isArray(lesson.sections) ? lesson.sections : [];

    var html = [];
    html.push('<div class="view-container">');
    html.push(renderCustomizeBanner());
    html.push('<div class="lesson-layout">');
    html.push('<article class="lesson-article">');

    // Breadcrumbs
    html.push(
      '<nav class="breadcrumbs" aria-label="Breadcrumb">' +
        '<a href="#overview">Overview</a><span>/</span>' +
        "<span>" + utils.escapeHtml(course.title) + "</span><span>/</span>" +
        "<span>" + utils.escapeHtml((mod.number ? mod.number + ": " : "") + mod.title) + "</span><span>/</span>" +
        "<span>" + utils.escapeHtml(lesson.number || "Lesson") + "</span>" +
        "</nav>"
    );

    // Header
    html.push('<header class="lesson-header">');
    html.push('<div class="lesson-meta-bar">');
    html.push('<span class="pillar-badge" data-pillar="' + utils.escapeHtml(course.pillar) + '">' + utils.escapeHtml(course.pillar) + " System</span>");
    if (lesson.number) html.push('<span class="duration-pill">Lesson ' + utils.escapeHtml(lesson.number) + "</span>");
    if (lesson.duration) html.push('<span class="duration-pill">' + utils.escapeHtml(lesson.duration) + "</span>");
    if (lesson.isCustom) html.push('<span class="status-pill is-custom">Custom Lesson</span>');
    if (lesson.isEdited && !lesson.isCustom) html.push('<span class="status-pill is-edited">Customized</span>');
    if (lesson.isArchived) html.push('<span class="status-pill is-archived">Archived</span>');
    html.push("</div>");

    html.push('<h1 class="lesson-title">' + utils.escapeHtml(lesson.title) + "</h1>");

    html.push('<div class="lesson-header-actions">');
    html.push(
      '<button type="button" class="btn ' + (isCompleted ? "btn-success" : "btn-primary") + '" data-toggle-complete="' + utils.escapeHtml(lesson.id) + '">' +
        (isCompleted ? "✓ Completed" : "Mark Lesson Complete") +
        "</button>"
    );
    if (Array.isArray(course.toolIds) && course.toolIds.length > 0) {
      course.toolIds.forEach(function (toolId) {
        var tObj = tCatalog.find(function (t) { return t.id === toolId; });
        html.push('<a class="btn btn-soft" href="#tools/' + encodeURIComponent(toolId) + '">Open ' + utils.escapeHtml(tObj ? tObj.name : toolId) + " →</a>");
      });
    }
    html.push("</div>");

    if (state.customizeMode) {
      html.push('<div class="customize-toolbar">');
      html.push('<button type="button" class="btn btn-xs btn-primary" data-cust-edit-lesson="' + utils.escapeHtml(lesson.id) + '" data-module-id="' + utils.escapeHtml(mod.id) + '">Edit Lesson Content</button>');
      html.push('<button type="button" class="btn btn-xs" data-cust-dup-lesson="' + utils.escapeHtml(lesson.id) + '">Duplicate Lesson</button>');
      html.push('<button type="button" class="btn btn-xs" data-cust-move-lesson="' + utils.escapeHtml(lesson.id) + '" data-module-id="' + utils.escapeHtml(mod.id) + '" data-dir="-1"' + (lessonIndexInMod <= 0 ? " disabled" : "") + ">Move Up</button>");
      html.push('<button type="button" class="btn btn-xs" data-cust-move-lesson="' + utils.escapeHtml(lesson.id) + '" data-module-id="' + utils.escapeHtml(mod.id) + '" data-dir="1"' + (lessonIndexInMod >= mod.lessons.length - 1 ? " disabled" : "") + ">Move Down</button>");
      html.push(
        '<button type="button" class="btn btn-xs ' + (lesson.isArchived ? "btn-soft" : "btn-danger-soft") + '" data-cust-archive-lesson="' + utils.escapeHtml(lesson.id) + '" data-archive="' + (lesson.isArchived ? "0" : "1") + '">' +
          (lesson.isArchived ? "Restore Lesson" : "Archive Lesson") + "</button>"
      );
      if (isOriginal && (lesson.isEdited || lesson.isArchived)) {
        html.push('<button type="button" class="btn btn-xs btn-danger-soft" data-cust-reset-lesson="' + utils.escapeHtml(lesson.id) + '">Reset to Original</button>');
      }
      if (lesson.isCustom) {
        html.push('<button type="button" class="btn btn-xs btn-danger-soft" data-cust-del-lesson="' + utils.escapeHtml(lesson.id) + '">Delete Custom Lesson</button>');
      }
      html.push("</div>");
    }
    html.push("</header>");

    // Hook
    if (lesson.hook) {
      html.push('<div class="lesson-hook">' + utils.formatInlineText(lesson.hook) + "</div>");
    }

    // Pedagogical Sections
    var tocItems = [];
    html.push('<div class="lesson-sections">');
    sections.forEach(function (sec, secIdx) {
      var sType = sec.type || "core";
      var typeLabel = SECTION_TYPE_LABELS[sType] || sType;
      var secId = "sec-" + secIdx;
      tocItems.push({
        id: secId,
        label: sec.heading || typeLabel,
        isSub: false
      });

      html.push('<section id="' + secId + '" class="ped-section lesson-section" data-type="' + utils.escapeHtml(sType) + '" data-toc-anchor>');
      html.push('<span class="ped-section-type">' + utils.escapeHtml(typeLabel) + "</span>");
      if (sec.heading) html.push('<h2 class="ped-section-heading">' + utils.escapeHtml(sec.heading) + "</h2>");
      html.push('<div class="ped-body">');

      (sec.paragraphs || []).forEach(function (p) {
        html.push("<p>" + utils.formatInlineText(p) + "</p>");
      });

      if (Array.isArray(sec.bullets) && sec.bullets.length > 0) {
        html.push('<ul class="ped-bullets">');
        sec.bullets.forEach(function (b) {
          html.push("<li>" + utils.formatInlineText(b) + "</li>");
        });
        html.push("</ul>");
      }

      if (Array.isArray(sec.ordered) && sec.ordered.length > 0) {
        html.push('<ol class="ped-ordered">');
        sec.ordered.forEach(function (item) {
          html.push("<li>" + utils.formatInlineText(item) + "</li>");
        });
        html.push("</ol>");
      }

      if (Array.isArray(sec.steps) && sec.steps.length > 0) {
        html.push('<div class="ped-steps">');
        var lastStepNum = 0;
        sec.steps.forEach(function (st, idx) {
          var parsedStep = parseProtocolStep(st.title, lastStepNum > 0 ? (lastStepNum + 1) : (idx + 1));
          var stepNum = parsedStep.num;
          lastStepNum = stepNum;
          html.push(
            '<div class="ped-step" data-step-num="' + stepNum + '">' +
              '<span class="ped-step-num" aria-hidden="true">' + stepNum + "</span>" +
              '<div class="ped-step-content"><strong>' + utils.formatInlineText(parsedStep.title) + "</strong>" +
              (st.detail ? '<span class="ped-step-detail">' + utils.formatInlineText(st.detail) + "</span>" : "") +
              "</div></div>"
          );
        });
        html.push("</div>");
      }

      if (sec.callout && sec.callout.text) {
        html.push(
          '<div class="ped-callout">' +
            '<span class="callout-label">' + utils.escapeHtml(sec.callout.label || "Key Insight") + "</span>" +
            utils.formatInlineText(sec.callout.text) +
            "</div>"
        );
      }

      html.push("</div></section>");
    });
    html.push("</div>");

    // Interactive Workbook Exercise
    if (lesson.exercise) {
      var ex = lesson.exercise;
      tocItems.push({ id: "lesson-exercise", label: "Workbook Exercise", isSub: true });
      html.push('<section id="lesson-exercise" class="exercise-card" aria-label="Interactive Workbook Exercise" data-toc-anchor>');
      html.push('<div class="exercise-header">');
      html.push('<span class="exercise-badge">Workbook Exercise · Persisted Locally</span>');
      html.push('<span class="save-indicator" id="ex-save-status">Auto-saved</span>');
      html.push("</div>");
      html.push('<h2 class="exercise-title">' + utils.escapeHtml(ex.title || "Practice") + "</h2>");
      if (ex.prompt) html.push('<p class="exercise-prompt">' + utils.formatInlineText(ex.prompt) + "</p>");

      html.push('<div class="exercise-fields">');
      (ex.fields || []).forEach(function (fld) {
        var val = answers[fld.id];
        html.push('<div class="field-group">');
        html.push('<label for="ex-fld-' + utils.escapeHtml(fld.id) + '">' + utils.escapeHtml(fld.label) + "</label>");
        if (fld.type === "checklist" && Array.isArray(fld.items)) {
          var checks = val && typeof val === "object" ? val : {};
          html.push('<div class="checklist-field">');
          fld.items.forEach(function (item, idx) {
            html.push(
              '<label class="checklist-option">' +
                '<input type="checkbox" data-ex-check="' + utils.escapeHtml(lesson.id) + '" data-field-id="' + utils.escapeHtml(fld.id) + '" data-item-idx="' + idx + '"' +
                (checks[idx] ? " checked" : "") + ">" +
                "<span>" + utils.formatInlineText(item) + "</span>" +
                "</label>"
            );
          });
          html.push("</div>");
        } else if (fld.type === "text") {
          html.push(
            '<input id="ex-fld-' + utils.escapeHtml(fld.id) + '" type="text" class="input" data-ex-input="' + utils.escapeHtml(lesson.id) + '" data-field-id="' + utils.escapeHtml(fld.id) + '" placeholder="' + utils.escapeHtml(fld.placeholder || "") + '" value="' + utils.escapeHtml(typeof val === "string" ? val : "") + '">'
          );
        } else {
          html.push(
            '<textarea id="ex-fld-' + utils.escapeHtml(fld.id) + '" class="textarea" rows="3" data-ex-input="' + utils.escapeHtml(lesson.id) + '" data-field-id="' + utils.escapeHtml(fld.id) + '" placeholder="' + utils.escapeHtml(fld.placeholder || "") + '">' + utils.escapeHtml(typeof val === "string" ? val : "") + "</textarea>"
          );
        }
        html.push("</div>");
      });
      html.push("</div></section>");
    }

    // Key Takeaways
    if (Array.isArray(lesson.keyTakeaways) && lesson.keyTakeaways.length > 0) {
      tocItems.push({ id: "lesson-takeaways", label: "Key Takeaways", isSub: true });
      html.push('<section id="lesson-takeaways" class="takeaways-card" data-toc-anchor>');
      html.push("<h3>Key Takeaways</h3>");
      html.push("<ul>");
      lesson.keyTakeaways.forEach(function (kt) {
        html.push("<li>" + utils.formatInlineText(kt) + "</li>");
      });
      html.push("</ul></section>");
    }

    // Cited References
    var hasCitations = Array.isArray(lesson.citationIds) && lesson.citationIds.length > 0;
    if (hasCitations) {
      tocItems.push({
        id: "lesson-refs",
        label: "Citations",
        count: lesson.citationIds.length,
        isSub: true
      });
      html.push('<section id="lesson-refs" class="lesson-refs-card" data-toc-anchor>');
      html.push('<strong class="lesson-refs-heading">Research &amp; Citations in This Lesson</strong>');
      html.push('<div class="ref-chip-list">');
      lesson.citationIds.forEach(function (cid) {
        html.push(utils.formatInlineText("[[" + cid + "]]"));
      });
      html.push("</div></section>");
    }

    // Personal Study & Experiment Notes
    tocItems.push({ id: "lesson-notes", label: "Personal Notes", isSub: true });
    html.push('<section id="lesson-notes" class="notes-card" data-toc-anchor>');
    html.push('<div class="exercise-header">');
    html.push('<strong style="font-family:var(--font-sans-strong,var(--font-sans));font-size:var(--text-base,1.03125rem);color:var(--text-strong);">Personal Study &amp; Experiment Notes</strong>');
    html.push('<span class="save-indicator" id="note-save-status">Saved locally</span>');
    html.push("</div>");
    html.push('<p class="notes-card-hint">Capture your self-experiment (N=1) observations and personal adaptations for your schedule, writing routine, or lab.</p>');
    html.push(
      '<textarea class="textarea" rows="4" data-personal-note="' + utils.escapeHtml(lesson.id) + '" placeholder="Add your personal takeaways, N=1 (self-experiment) tweaks, or custom notes...">' +
        utils.escapeHtml(noteText) +
        "</textarea>"
    );
    html.push("</section>");

    // Prev / Next Nav
    html.push('<nav class="lesson-footer-nav" aria-label="Lesson navigation">');
    if (found.prev) {
      html.push(
        '<a class="footer-nav-card" href="#lesson/' + encodeURIComponent(found.prev.lesson.id) + '">' +
          "<span>← Previous Lesson</span>" +
          "<strong>" + utils.escapeHtml((found.prev.lesson.number ? found.prev.lesson.number + " · " : "") + found.prev.lesson.title) + "</strong>" +
          "</a>"
      );
    } else {
      html.push('<a class="footer-nav-card" href="#overview"><span>← Back to Start</span><strong>Academic OS Overview</strong></a>');
    }

    if (found.next) {
      html.push(
        '<a class="footer-nav-card is-next" href="#lesson/' + encodeURIComponent(found.next.lesson.id) + '">' +
          "<span>Next Lesson →</span>" +
          "<strong>" + utils.escapeHtml((found.next.lesson.number ? found.next.lesson.number + " · " : "") + found.next.lesson.title) + "</strong>" +
          "</a>"
      );
    } else {
      html.push('<a class="footer-nav-card is-next" href="#tools"><span>Curriculum Complete →</span><strong>Open Portal Tools</strong></a>');
    }
    html.push("</nav>");

    html.push("</article>");

    // Sticky "On This Page" Jump Rail
    html.push('<aside class="lesson-toc-rail" aria-label="On this page">');
    html.push('<div class="toc-rail-heading">On This Page</div>');
    html.push('<nav aria-label="Lesson sections"><ul class="toc-rail-list">');
    tocItems.forEach(function (item, idx) {
      html.push(
        '<li><a class="toc-rail-link' + (item.isSub ? " is-sub" : "") + (idx === 0 ? " is-active" : "") +
        '" href="#' + utils.escapeHtml(item.id) + '" data-toc-target="' + utils.escapeHtml(item.id) + '">' +
        utils.escapeHtml(item.label) +
        (typeof item.count === "number" ? '<span class="toc-rail-count">(' + item.count + ")</span>" : "") +
        "</a></li>"
      );
    });
    html.push("</ul></nav>");

    if (Array.isArray(course.toolIds) && course.toolIds.length > 0) {
      html.push('<div class="toc-rail-group">');
      html.push('<div class="toc-rail-heading">Linked Tools</div>');
      html.push('<div class="toc-rail-tools">');
      course.toolIds.forEach(function (toolId) {
        var tObj = tCatalog.find(function (t) { return t.id === toolId; });
        html.push(
          '<a class="toc-rail-tool-link" href="#tools/' + encodeURIComponent(toolId) + '">' +
          "<span>" + utils.escapeHtml(tObj ? tObj.name : toolId) + "</span>" +
          '<span aria-hidden="true">→</span>' +
          "</a>"
        );
      });
      html.push("</div></div>");
    }

    if (hasCitations) {
      var refMap = utils.getReferencesMap();
      var previewCites = lesson.citationIds.slice(0, 5);
      html.push('<div class="toc-rail-group">');
      html.push('<div class="toc-rail-heading">Citations (' + lesson.citationIds.length + ")</div>");
      html.push('<div class="toc-rail-tools">');
      previewCites.forEach(function (cid) {
        var normId = utils.normalizeRefId(cid);
        var refObj = refMap[normId];
        var label = refObj && refObj.shortCite ? refObj.shortCite : cid;
        html.push(
          '<button type="button" class="toc-rail-tool-link" data-ref="' + utils.escapeHtml(normId) + '">' +
          "<span>" + utils.escapeHtml(label) + "</span>" +
          '<span aria-hidden="true">↗</span>' +
          "</button>"
        );
      });
      if (lesson.citationIds.length > previewCites.length) {
        html.push(
          '<a class="toc-rail-link is-sub" style="margin-left:0;padding-left:4px;border-left:none;" href="#lesson-refs" data-toc-target="lesson-refs">View all ' +
          lesson.citationIds.length + " citations →</a>"
        );
      }
      html.push("</div></div>");
    }

    html.push("</aside>");
    html.push("</div>");
    html.push("</div>");
    container.innerHTML = html.join("");

    setupLessonScrollSpy(container);
  }

  /* ---------- Reference Library View & Slide-Over Drawer ---------- */
  function renderReferencesView(container, activeRefId) {
    var refs = (PowerTrio.DATA && Array.isArray(PowerTrio.DATA.references)) ? PowerTrio.DATA.references : [];
    var utils = PowerTrio.Utils;
    var pillars = ["All", "Direction", "Execution", "Automation", "Resilience"];
    var types = [
      { value: "All", label: "All" },
      { value: "journal", label: "Journal" },
      { value: "meta-analysis", label: "Meta-Analysis" },
      { value: "book", label: "Book" },
      { value: "review", label: "Review" },
      { value: "conference", label: "Conference" }
    ];
    function formatRefTypeLabel(val) {
      var match = types.find(function (t) { return t.value === val; });
      if (match) return match.label;
      return val ? val.charAt(0).toUpperCase() + val.slice(1) : "Study";
    }

    var filtered = refs.filter(function (ref) {
      if (refFilterPillar !== "All") {
        if (!Array.isArray(ref.pillars) || ref.pillars.indexOf(refFilterPillar) === -1) return false;
      }
      if (refFilterType !== "All" && ref.type !== refFilterType) return false;
      if (refSearchQuery.trim()) {
        var q = refSearchQuery.trim().toLowerCase();
        var hay = [ref.shortCite, ref.authors, ref.title, ref.venue, ref.framework, ref.summary, ref.keyFindings, ref.academicApplication, ref.year]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var html = [];
    html.push('<div class="view-container">');
    html.push('<div class="breadcrumbs"><a href="#overview">Overview</a><span>/</span><span>Academic References</span></div>');
    html.push(
      '<div class="section-head"><div><h1>Academic Reference Library</h1><p class="tabular-nums">' +
      refs.length + " peer-reviewed studies, meta-analyses, and foundational texts underpinning the PhD Power Trio.</p></div></div>"
    );

    html.push('<div class="filter-bar">');
    html.push('<input type="search" id="ref-lib-search" class="input" style="max-width:280px;" placeholder="Filter by author, framework, year..." value="' + utils.escapeHtml(refSearchQuery) + '">');
    html.push('<div class="filter-pills">');
    pillars.forEach(function (p) {
      html.push('<button type="button" class="btn btn-xs' + (refFilterPillar === p ? " is-active" : "") + '" data-ref-pillar="' + p + '">' + p + "</button>");
    });
    html.push("</div>");
    html.push('<div class="filter-pills">');
    types.forEach(function (t) {
      html.push('<button type="button" class="btn btn-xs' + (refFilterType === t.value ? " is-active" : "") + '" data-ref-type="' + t.value + '">' + t.label + "</button>");
    });
    html.push("</div></div>");

    if (filtered.length === 0) {
      html.push('<div class="card"><p style="color:var(--text-muted);">No references match the current filters.</p></div>');
    } else {
      html.push('<div class="references-grid">');
      filtered.forEach(function (ref) {
        html.push(
          '<button type="button" class="ref-card" data-ref="' + utils.escapeHtml(ref.id) + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;flex-wrap:wrap;">' +
            '<span class="status-pill">' + utils.escapeHtml(formatRefTypeLabel(ref.type)) + ' · <span class="ref-year">' + utils.escapeHtml(ref.year || "") + "</span></span>" +
            '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
            (ref.pillars || []).map(function (pl) {
              return '<span class="pillar-badge" data-pillar="' + utils.escapeHtml(pl) + '">' + utils.escapeHtml(pl) + "</span>";
            }).join("") +
            "</div></div>" +
            "<h3>" + utils.escapeHtml(ref.title) + "</h3>" +
            '<div class="ref-authors">' + utils.escapeHtml(ref.authors) +
            (ref.year ? ' (<span class="ref-year">' + utils.escapeHtml(ref.year) + "</span>)" : "") +
            "</div>" +
            (ref.framework ? '<span class="ref-framework-tag">Framework: ' + utils.formatInlineText(ref.framework) + "</span>" : "") +
            (ref.summary ? '<p class="ref-summary ref-card-prose">' + utils.formatInlineText(ref.summary) + "</p>" : "") +
            "</button>"
        );
      });
      html.push("</div>");
    }

    html.push("</div>");
    container.innerHTML = html.join("");

    var searchBox = document.getElementById("ref-lib-search");
    if (searchBox) {
      searchBox.addEventListener("input", function () {
        refSearchQuery = searchBox.value;
        renderReferencesView(container, null);
        var nextBox = document.getElementById("ref-lib-search");
        if (nextBox) {
          nextBox.focus();
          nextBox.setSelectionRange(nextBox.value.length, nextBox.value.length);
        }
      });
    }

    if (activeRefId) {
      openReferenceDrawer(activeRefId);
    }
  }

  function openReferenceDrawer(refId) {
    var utils = PowerTrio.Utils;
    var normalized = utils.normalizeRefId(refId);
    var refMap = utils.getReferencesMap();
    var ref = refMap[normalized];
    var drawer = document.getElementById("ref-drawer");
    var backdrop = document.getElementById("ref-drawer-backdrop");
    var body = document.getElementById("ref-drawer-body");
    if (!drawer || !backdrop || !body) return;

    if (!ref) {
      body.innerHTML =
        '<div class="ref-detail-block"><h4>Reference Not Found</h4><p>No bibliographic entry matched <code>' +
        utils.escapeHtml(normalized) +
        "</code>.</p></div>";
    } else {
      var citations = utils.getReferenceCitations(ref.id);
      var html = [];
      html.push('<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">');
      html.push('<span class="status-pill">' + utils.escapeHtml(ref.type || "study") + ' · <span class="ref-year">' + utils.escapeHtml(ref.year || "") + "</span></span>");
      (ref.pillars || []).forEach(function (pl) {
        html.push('<span class="pillar-badge" data-pillar="' + utils.escapeHtml(pl) + '">' + utils.escapeHtml(pl) + "</span>");
      });
      html.push("</div>");

      html.push('<h2 class="ref-drawer-title">' + utils.escapeHtml(ref.title) + "</h2>");

      // Scholarly hanging-indent citation entry
      html.push(
        '<div class="ref-citation-block">' +
        "<strong>" + utils.escapeHtml(ref.authors) + "</strong> " +
        '(<span class="ref-year">' + utils.escapeHtml(ref.year) + "</span>). " +
        utils.escapeHtml(ref.title) + "." +
        (ref.venue ? " <em>" + utils.escapeHtml(ref.venue) + "</em>." : "") +
        "</div>"
      );

      if (ref.framework) {
        html.push('<div class="ref-detail-block"><h4>Framework / Construct</h4><p><strong>' + utils.formatInlineText(ref.framework) + "</strong></p></div>");
      }
      if (ref.summary) {
        html.push('<div class="ref-detail-block"><h4>Overview</h4><p>' + utils.formatInlineText(ref.summary) + "</p></div>");
      }
      if (ref.keyFindings) {
        html.push('<div class="ref-detail-block"><h4>Key Empirical Findings</h4><p>' + utils.formatInlineText(ref.keyFindings) + "</p></div>");
      }
      if (ref.academicApplication) {
        html.push('<div class="ref-detail-block"><h4>Academic Application in Power Trio</h4><p>' + utils.formatInlineText(ref.academicApplication) + "</p></div>");
      }

      if (ref.url) {
        html.push(
          '<div><a class="btn btn-primary btn-sm" href="' + utils.escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer">Open Source / DOI Link ↗</a></div>'
        );
      }

      html.push('<div class="ref-detail-block"><h4>Cited Across Curriculum</h4>');
      if (citations.lessons.length === 0 && !citations.quickStart) {
        html.push('<p style="color:var(--text-muted);">Included in the core Power Trio bibliography.</p>');
      } else {
        html.push('<div class="ref-cited-links">');
        if (citations.quickStart) {
          html.push('<a class="btn btn-xs" href="#quick-start" data-close-drawer>Quick Start Guide &amp; Weekly Focus Planner →</a>');
        }
        citations.lessons.forEach(function (les) {
          html.push(
            '<a class="btn btn-xs" href="#lesson/' + encodeURIComponent(les.id) + '" data-close-drawer>' +
              utils.escapeHtml((les.number ? les.number + " · " : "") + les.title) +
              " (" + utils.escapeHtml(les.pillar) + ") →</a>"
          );
        });
        html.push("</div>");
      }
      html.push("</div>");

      html.push('<div><a class="btn btn-soft btn-sm" href="#references" data-close-drawer>Browse Full Reference Library →</a></div>');
      body.innerHTML = html.join("");
    }

    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeReferenceDrawer() {
    var drawer = document.getElementById("ref-drawer");
    var backdrop = document.getElementById("ref-drawer-backdrop");
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (backdrop) backdrop.classList.remove("is-open");
  }

  /* ---------- Tools View ---------- */
  function renderToolsView(container, activeToolId) {
    container.innerHTML =
      '<div class="view-container is-wide">' +
      '<div id="tools-mount"></div>' +
      "</div>";
    var mount = document.getElementById("tools-mount");
    if (PowerTrio.Tools && typeof PowerTrio.Tools.render === "function") {
      PowerTrio.Tools.render(mount, activeToolId || "power-audit");
    } else {
      mount.innerHTML =
        '<div class="card"><h2>Portal Tools</h2><p style="color:var(--text-muted);">Interactive tools are currently unavailable. Please reload the page.</p></div>';
    }
  }

  /* ---------- Main Route Render ---------- */
  function renderApp() {
    teardownLessonScrollSpy();
    syncHeaderControls();
    renderSidebar();

    var viewRoot = document.getElementById("view-root");
    if (!viewRoot) return;

    var route = parseRoute();
    updateTopbarBreadcrumb(route);

    if (route.view === "overview") {
      renderOverview(viewRoot);
    } else if (route.view === "quick-start") {
      renderQuickStart(viewRoot);
    } else if (route.view === "lesson") {
      renderLesson(viewRoot, route.param);
    } else if (route.view === "tools") {
      renderToolsView(viewRoot, route.param);
    } else if (route.view === "references") {
      renderReferencesView(viewRoot, route.param);
    } else {
      renderOverview(viewRoot);
    }

    updateReadingProgress();
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    var shell = document.getElementById("app-shell");

    // Global click delegation
    document.addEventListener("click", function (e) {
      // On This Page jump-rail links (smooth scroll without breaking hash routing)
      var tocLink = e.target.closest("[data-toc-target]");
      if (tocLink) {
        e.preventDefault();
        var targetId = tocLink.getAttribute("data-toc-target");
        var targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveTocLink(targetId);
        }
        return;
      }

      // Citation pills & Reference cards
      var refTrigger = e.target.closest("[data-ref]");
      if (refTrigger) {
        e.preventDefault();
        openReferenceDrawer(refTrigger.getAttribute("data-ref"));
        return;
      }

      if (e.target.closest("[data-close-drawer]")) {
        closeReferenceDrawer();
        return;
      }

      // Theme buttons
      var themeBtn = e.target.closest("button[data-theme-choice]");
      if (themeBtn) {
        PowerTrio.Store.setTheme(themeBtn.getAttribute("data-theme-choice"));
        syncAppearanceControls();
        return;
      }

      // Font Preset buttons (#appearance-menu)
      var fontBtn = e.target.closest("button[data-font-preset]");
      if (fontBtn) {
        var preset = fontBtn.getAttribute("data-font-preset");
        if (typeof PowerTrio.Store.setFontPreset === "function") {
          PowerTrio.Store.setFontPreset(preset);
        } else {
          document.documentElement.setAttribute("data-font-preset", preset);
        }
        syncAppearanceControls();
        return;
      }

      // Reading Size buttons (#appearance-menu)
      var sizeBtn = e.target.closest("button[data-font-size]");
      if (sizeBtn) {
        var sz = sizeBtn.getAttribute("data-font-size");
        if (typeof PowerTrio.Store.setFontSize === "function") {
          PowerTrio.Store.setFontSize(sz);
        } else {
          document.documentElement.setAttribute("data-font-size", sz);
        }
        syncAppearanceControls();
        return;
      }

      // Sidebar Expand / Collapse All Courses
      if (e.target.closest("[data-toggle-all-courses]")) {
        var stAll = PowerTrio.Store.getState();
        var allCourses = PowerTrio.Store.getMergedCurriculum({
          includeArchived: Boolean(stAll.customizeMode && stAll.showArchived)
        });
        var currentlyAllExpanded = allCourses.length > 0 && allCourses.every(function (c) {
          return expandedCourses[c.id] !== false;
        });
        var nextExpanded = !currentlyAllExpanded;
        allCourses.forEach(function (c) {
          expandedCourses[c.id] = nextExpanded;
        });
        if (nextExpanded) {
          collapsedModules = {};
        }
        renderSidebar();
        return;
      }

      // Sidebar toggles
      var courseTog = e.target.closest("[data-toggle-course]");
      if (courseTog) {
        var cid = courseTog.getAttribute("data-toggle-course");
        expandedCourses[cid] = expandedCourses[cid] === false;
        renderSidebar();
        return;
      }

      var modTog = e.target.closest("[data-toggle-module]");
      if (modTog) {
        var mid = modTog.getAttribute("data-toggle-module");
        collapsedModules[mid] = !collapsedModules[mid];
        renderSidebar();
        return;
      }

      // Lesson completion button
      var compBtn = e.target.closest("[data-toggle-complete]");
      if (compBtn) {
        var lid = compBtn.getAttribute("data-toggle-complete");
        var nowDone = PowerTrio.Store.toggleLessonComplete(lid);
        PowerTrio.Utils.showToast(nowDone ? "Lesson marked complete" : "Completion unchecked");
        return;
      }

      // Reference filters
      var pillBtn = e.target.closest("[data-ref-pillar]");
      if (pillBtn) {
        refFilterPillar = pillBtn.getAttribute("data-ref-pillar");
        renderReferencesView(document.getElementById("view-root"), null);
        return;
      }

      var typeBtn = e.target.closest("[data-ref-type]");
      if (typeBtn) {
        refFilterType = typeBtn.getAttribute("data-ref-type");
        renderReferencesView(document.getElementById("view-root"), null);
        return;
      }

      // Customizer controls
      if (e.target.closest("[data-exit-customize]")) {
        PowerTrio.Store.setCustomizeMode(false);
        return;
      }
      if (e.target.closest("[data-toggle-archived]")) {
        var st = PowerTrio.Store.getState();
        PowerTrio.Store.setShowArchived(!st.showArchived);
        return;
      }
      if (e.target.closest("[data-reset-all]")) {
        PowerTrio.Customizer.resetAllCurriculum();
        return;
      }
      if (e.target.closest("[data-export-md]")) {
        PowerTrio.Export.exportMarkdown();
        return;
      }
      if (e.target.closest("[data-export-json]")) {
        PowerTrio.Export.exportJSON();
        return;
      }

      var editCourse = e.target.closest("[data-cust-edit-course]");
      if (editCourse) {
        PowerTrio.Customizer.openCourseEditor(editCourse.getAttribute("data-cust-edit-course"));
        return;
      }
      var addMod = e.target.closest("[data-cust-add-module]");
      if (addMod) {
        PowerTrio.Customizer.openModuleEditor(addMod.getAttribute("data-cust-add-module"), null);
        return;
      }
      var editMod = e.target.closest("[data-cust-edit-module]");
      if (editMod) {
        PowerTrio.Customizer.openModuleEditor(
          editMod.getAttribute("data-course-id"),
          editMod.getAttribute("data-cust-edit-module")
        );
        return;
      }
      var moveMod = e.target.closest("[data-cust-move-mod]");
      if (moveMod) {
        PowerTrio.Customizer.moveModule(
          moveMod.getAttribute("data-course-id"),
          moveMod.getAttribute("data-cust-move-mod"),
          Number(moveMod.getAttribute("data-dir"))
        );
        return;
      }
      var archMod = e.target.closest("[data-cust-archive-mod]");
      if (archMod) {
        PowerTrio.Customizer.toggleArchiveModule(
          archMod.getAttribute("data-cust-archive-mod"),
          archMod.getAttribute("data-archive") === "1"
        );
        return;
      }
      var delMod = e.target.closest("[data-cust-del-mod]");
      if (delMod) {
        PowerTrio.Customizer.deleteCustomModule(delMod.getAttribute("data-cust-del-mod"));
        return;
      }

      var addLes = e.target.closest("[data-cust-add-lesson]");
      if (addLes) {
        PowerTrio.Customizer.openLessonEditor(addLes.getAttribute("data-cust-add-lesson"), null);
        return;
      }
      var editLes = e.target.closest("[data-cust-edit-lesson]");
      if (editLes) {
        PowerTrio.Customizer.openLessonEditor(
          editLes.getAttribute("data-module-id"),
          editLes.getAttribute("data-cust-edit-lesson")
        );
        return;
      }
      var dupLes = e.target.closest("[data-cust-dup-lesson]");
      if (dupLes) {
        PowerTrio.Customizer.duplicateLesson(dupLes.getAttribute("data-cust-dup-lesson"));
        return;
      }
      var moveLes = e.target.closest("[data-cust-move-lesson]");
      if (moveLes) {
        PowerTrio.Customizer.moveLesson(
          moveLes.getAttribute("data-module-id"),
          moveLes.getAttribute("data-cust-move-lesson"),
          Number(moveLes.getAttribute("data-dir"))
        );
        return;
      }
      var archLes = e.target.closest("[data-cust-archive-lesson]");
      if (archLes) {
        PowerTrio.Customizer.toggleArchiveLesson(
          archLes.getAttribute("data-cust-archive-lesson"),
          archLes.getAttribute("data-archive") === "1"
        );
        return;
      }
      var resetLes = e.target.closest("[data-cust-reset-lesson]");
      if (resetLes) {
        PowerTrio.Customizer.resetSingleLesson(resetLes.getAttribute("data-cust-reset-lesson"));
        return;
      }
      var delLes = e.target.closest("[data-cust-del-lesson]");
      if (delLes) {
        PowerTrio.Customizer.deleteCustomLesson(delLes.getAttribute("data-cust-del-lesson"));
        return;
      }

      // Close mobile drawer when navigating via sidebar link
      if (e.target.closest(".sidebar a")) {
        if (shell) shell.classList.remove("is-mobile-open");
      }
    });

    // Checkbox & Input persistence (without full re-render on text typing)
    document.addEventListener("change", function (e) {
      var checkLes = e.target.closest("[data-check-lesson]");
      if (checkLes) {
        PowerTrio.Store.toggleLessonComplete(
          checkLes.getAttribute("data-check-lesson"),
          checkLes.checked
        );
        return;
      }

      var wbCheck = e.target.closest("[data-wb-check]");
      if (wbCheck) {
        PowerTrio.Store.toggleWorkbookCheck(
          wbCheck.getAttribute("data-wb-check"),
          wbCheck.checked
        );
        return;
      }

      var exCheck = e.target.closest("[data-ex-check]");
      if (exCheck) {
        var lid = exCheck.getAttribute("data-ex-check");
        var fid = exCheck.getAttribute("data-field-id");
        var idx = exCheck.getAttribute("data-item-idx");
        var st = PowerTrio.Store.getState();
        var current = (st.exerciseAnswers[lid] && st.exerciseAnswers[lid][fid]) || {};
        if (typeof current !== "object") current = {};
        current[idx] = exCheck.checked;
        PowerTrio.Store.setExerciseAnswer(lid, fid, current);
        var ind = document.getElementById("ex-save-status");
        if (ind) ind.textContent = "Saved";
      }
    });

    document.addEventListener("input", function (e) {
      var exInput = e.target.closest("[data-ex-input]");
      if (exInput) {
        PowerTrio.Store.setExerciseAnswer(
          exInput.getAttribute("data-ex-input"),
          exInput.getAttribute("data-field-id"),
          exInput.value
        );
        var ind = document.getElementById("ex-save-status");
        if (ind) ind.textContent = "Saved just now";
        return;
      }

      var noteInput = e.target.closest("[data-personal-note]");
      if (noteInput) {
        PowerTrio.Store.setPersonalNote(
          noteInput.getAttribute("data-personal-note"),
          noteInput.value
        );
        var nInd = document.getElementById("note-save-status");
        if (nInd) nInd.textContent = "Saved just now";
      }
    });

    // Header buttons
    var btnSidebar = document.getElementById("btn-sidebar-toggle");
    if (btnSidebar) {
      btnSidebar.addEventListener("click", toggleSidebar);
    }

    var backdrop = document.getElementById("sidebar-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", function () {
        if (shell) shell.classList.remove("is-mobile-open");
      });
    }

    var btnSearch = document.getElementById("btn-search-open");
    if (btnSearch) {
      btnSearch.addEventListener("click", function () {
        PowerTrio.Search.open();
      });
    }

    var btnCustomize = document.getElementById("btn-customize-toggle");
    if (btnCustomize) {
      btnCustomize.addEventListener("click", function () {
        var st = PowerTrio.Store.getState();
        PowerTrio.Store.setCustomizeMode(!st.customizeMode);
      });
    }

    // Appearance Popover sync & fallback trigger alignment
    var appearanceMenu = document.getElementById("appearance-menu");
    var btnAppearance = document.getElementById("btn-appearance");
    var supportsCssAnchor = Boolean(
      window.CSS &&
      typeof window.CSS.supports === "function" &&
      window.CSS.supports("anchor-name", "--a") &&
      window.CSS.supports("top", "anchor(bottom)")
    );
    if (appearanceMenu) {
      appearanceMenu.addEventListener("toggle", function (e) {
        if (e.newState === "open") {
          syncAppearanceControls();
          if (!supportsCssAnchor) {
            alignPopoverToTrigger(appearanceMenu, btnAppearance);
          }
        }
      });
    }

    // Workspace Popover actions & trigger alignment
    var menu = document.getElementById("workspace-menu");
    var btnWorkspace = document.querySelector('[popovertarget="workspace-menu"]');
    if (menu) {
      menu.addEventListener("toggle", function (e) {
        if (e.newState === "open") {
          alignPopoverToTrigger(menu, btnWorkspace);
        }
      });
      menu.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-ws-action]");
        if (!btn) return;
        var act = btn.getAttribute("data-ws-action");
        if (typeof menu.hidePopover === "function") menu.hidePopover();
        if (act === "export-json") PowerTrio.Export.exportJSON();
        else if (act === "import-json") PowerTrio.Export.importJSON();
        else if (act === "export-md") PowerTrio.Export.exportMarkdown();
        else if (act === "print-view") PowerTrio.Export.printCurrentView();
        else if (act === "print-handbook") PowerTrio.Export.printFullHandbook();
        else if (act === "reset-curriculum") PowerTrio.Customizer.resetAllCurriculum();
      });
    }

    // Reference Drawer close handlers & Global Keyboard Shortcuts
    var refClose = document.getElementById("btn-ref-drawer-close");
    if (refClose) refClose.addEventListener("click", closeReferenceDrawer);
    var refBackdrop = document.getElementById("ref-drawer-backdrop");
    if (refBackdrop) refBackdrop.addEventListener("click", closeReferenceDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeReferenceDrawer();
        return;
      }

      if (isTypingTarget(e.target) || hasOpenDialog()) {
        return;
      }

      var noMods = !e.metaKey && !e.ctrlKey && !e.altKey;

      // "/" -> Open Search Dialog
      if (noMods && e.key === "/") {
        e.preventDefault();
        if (PowerTrio.Search && typeof PowerTrio.Search.open === "function") {
          PowerTrio.Search.open();
        }
        return;
      }

      // "b" -> Toggle Sidebar
      if (noMods && (e.key === "b" || e.key === "B")) {
        e.preventDefault();
        toggleSidebar();
        return;
      }

      // "[" or Alt+ArrowLeft -> Previous Lesson (when in lesson view)
      var isPrevLesson = (noMods && e.key === "[") || (e.altKey && !e.metaKey && !e.ctrlKey && e.key === "ArrowLeft");
      var isNextLesson = (noMods && e.key === "]") || (e.altKey && !e.metaKey && !e.ctrlKey && e.key === "ArrowRight");

      if (isPrevLesson || isNextLesson) {
        var route = parseRoute();
        if (route.view !== "lesson" || !route.param) return;
        var found = PowerTrio.Utils.findLessonById(route.param, { includeArchived: true });
        if (!found) return;
        var target = isPrevLesson ? found.prev : found.next;
        if (target && target.lesson && target.lesson.id) {
          e.preventDefault();
          PowerTrio.Store.navigate("#lesson/" + encodeURIComponent(target.lesson.id));
        }
      }
    });

    // Scroll progress bar & scroll-spy bottom fallback
    window.addEventListener("scroll", scheduleReadingProgressUpdate, { passive: true });
    window.addEventListener("resize", scheduleReadingProgressUpdate, { passive: true });

    // Hash routing & Store subscriptions
    window.addEventListener("hashchange", function () {
      renderApp();
      window.scrollTo({ top: 0, behavior: "instant" });
      updateReadingProgress();
    });

    PowerTrio.Store.registerReferenceOpener(openReferenceDrawer);
    window.addEventListener("powertrio:open-reference", function (e) {
      if (e.detail && e.detail.refId) openReferenceDrawer(e.detail.refId);
    });
    window.addEventListener("powertrio:sync-status", syncStorageStatusLabel);

    PowerTrio.Store.onStateChange(function (reason) {
      if (reason === "theme" || reason === "fontPreset" || reason === "fontSize") {
        syncAppearanceControls();
        return;
      }
      if (reason === "sidebar") {
        syncHeaderControls();
        return;
      }
      if (reason === "lastLesson") {
        return;
      }
      if (reason === "server-sync" || reason === "import") {
        syncAppearanceControls();
      }
      // If we are inside #tools and only completion/workbook changed, avoid wiping tool DOM
      var route = parseRoute();
      if (route.view === "tools" && reason === "completion") {
        renderSidebar();
        return;
      }
      renderApp();
    });
  }

  function syncStorageStatusLabel() {
    var el = document.getElementById("ws-sync-status");
    if (!el || !PowerTrio.Store || typeof PowerTrio.Store.getSyncStatus !== "function") return;
    var status = PowerTrio.Store.getSyncStatus();
    if (status === "synced") el.textContent = "Storage: Local server (saved)";
    else if (status === "saving") el.textContent = "Storage: Local server (saving…)";
    else if (status === "offline") el.textContent = "Storage: Server offline (cached)";
    else el.textContent = "Storage: Browser only";
  }

  function init() {
    PowerTrio.Search.init();
    bindEvents();
    syncAppearanceControls();
    syncStorageStatusLabel();
    renderApp();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
