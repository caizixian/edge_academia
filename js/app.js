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

  /* ---------- Topbar & Shell Controls ---------- */
  function syncHeaderControls() {
    var state = PowerTrio.Store.getState();
    var shell = document.getElementById("app-shell");
    if (shell) {
      shell.classList.toggle("is-sidebar-collapsed", Boolean(state.sidebarCollapsed));
    }

    var themeBtns = document.querySelectorAll("[data-theme-choice]");
    for (var i = 0; i < themeBtns.length; i++) {
      var th = themeBtns[i].getAttribute("data-theme-choice");
      themeBtns[i].setAttribute("aria-pressed", th === state.theme ? "true" : "false");
    }

    var custBtn = document.getElementById("btn-customize-toggle");
    if (custBtn) {
      custBtn.classList.toggle("is-active", Boolean(state.customizeMode));
      custBtn.setAttribute("aria-pressed", state.customizeMode ? "true" : "false");
      custBtn.textContent = state.customizeMode ? "Done Customizing" : "Customize";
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

    // Ensure active lesson's course & module are expanded
    if (route.view === "lesson" && route.param) {
      var activeFound = utils.findLessonById(route.param, { includeArchived: true });
      if (activeFound) {
        expandedCourses[activeFound.course.id] = true;
        delete collapsedModules[activeFound.module.id];
      }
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
      : 7;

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
    html.push('<div>');
    html.push('<div class="sidebar-section-label" style="margin-bottom:6px;">Curriculum</div>');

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
                  '<a class="toc-lesson-link" href="#lesson/' + encodeURIComponent(lesson.id) + '">' +
                  "<span>" +
                  (lesson.number ? "<strong>" + utils.escapeHtml(lesson.number) + "</strong> " : "") +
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
    sidebar.innerHTML = html.join("");
  }

  function navLinkHtml(href, label, isActive, badge) {
    var utils = PowerTrio.Utils;
    return (
      '<a class="nav-link' + (isActive ? " is-active" : "") + '" href="' + href + '">' +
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
    var nextUnfinished = flat.find(function (item) { return !state.completedLessons[item.lesson.id]; }) || flat[0];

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
      html.push('<p class="hero-summary">' + utils.formatInlineText(meta.heroSummary) + "</p>");
    }
    var refTotal = Array.isArray(data.references) ? data.references.length : 0;
    var toolTotal = Array.isArray(meta.toolsCatalog) ? meta.toolsCatalog.length : 7;
    html.push('<div class="hero-meta-row">');
    if (meta.author) {
      var cleanAuthor = String(meta.author).replace(/\s*\(Practical Local Synthesis\)\s*/i, "").trim();
      html.push("<span><strong>Curriculum by:</strong> " + utils.escapeHtml(cleanAuthor) + "</span>");
    }
    html.push("<span>" + courses.length + " Subsystems · " + flat.length + " Lessons · " + toolTotal + " Interactive Tools · " + refTotal + " Peer-Reviewed References</span>");
    html.push("</div>");
    html.push('<div class="hero-actions">');
    if (nextUnfinished) {
      html.push(
        '<a class="btn btn-primary" href="#lesson/' + encodeURIComponent(nextUnfinished.lesson.id) + '">' +
          (Object.keys(state.completedLessons).length > 0 ? "Resume Next Lesson" : "Start Lesson " + utils.escapeHtml(nextUnfinished.lesson.number)) +
          " →</a>"
      );
    }
    html.push('<a class="btn btn-soft" href="#quick-start">Quick Start: Walk · Work · Win</a>');
    html.push('<a class="btn" href="#tools">Open Portal Tools</a>');
    html.push('<a class="btn" href="#references">Browse References</a>');
    html.push("</div>");
    html.push("</section>");

    // OS Diagnosis & Three Pillars
    if (meta.osDiagnosis) {
      var diag = meta.osDiagnosis;
      html.push('<section class="section-block">');
      html.push('<div class="section-head"><h2>Why Tips Fail & Why an OS Wins</h2><p>Replacing "' + utils.escapeHtml(diag.enemy || "Academic Suffering Culture") + '" with interlocking infrastructure.</p></div>');
      html.push('<div class="os-grid">');

      html.push('<div class="card">');
      html.push('<span class="pillar-badge" style="background:var(--danger-soft);color:var(--danger);">The Broken Loop</span>');
      html.push('<p style="margin-top:10px;font-size:0.92rem;color:var(--text-muted);">Running a research career on scattered tips instead of an operating system produces the same exhausting cycle:</p>');
      html.push('<div class="broken-loop-list">');
      (diag.brokenLoop || []).forEach(function (step, idx) {
        html.push('<span class="loop-node">' + utils.escapeHtml(step) + "</span>");
        if (idx < diag.brokenLoop.length - 1) html.push('<span class="loop-arrow">→</span>');
      });
      html.push("</div>");
      html.push('<p style="font-size:0.86rem;color:var(--text-muted);"><strong>The Enemy:</strong> ' + utils.escapeHtml(diag.enemy || "Academic Suffering Culture") + " — the myth that exhaustion equals rigor.</p>");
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
      html.push('<div class="section-head"><h2>Daily Entry: Walk · Work · Win</h2><a class="btn btn-sm btn-soft" href="#quick-start">Full Quick Start & Weekly Planner →</a></div>');
      html.push('<div class="moves-grid">');
      (meta.quickStart.moves || []).forEach(function (mv) {
        html.push(
          '<div class="move-card">' +
            '<span class="move-step">' + utils.escapeHtml(mv.step) + "</span>" +
            "<h3>" + utils.escapeHtml(mv.subtitle) + "</h3>" +
            '<p style="font-size:0.9rem;color:var(--text-muted);">' + utils.formatInlineText(mv.protocol) + "</p>" +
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
        html.push(
          '<div class="workbook-item' + (checked ? " is-done" : "") + '">' +
            '<input type="checkbox" data-wb-check="' + utils.escapeHtml(wb.id) + '"' + (checked ? " checked" : "") + ' aria-label="' + utils.escapeHtml(wb.title) + '">' +
            '<div class="workbook-body">' +
            "<strong>" + utils.escapeHtml(wb.title) + "</strong>" +
            "<p>" + utils.formatInlineText(wb.description || "") + "</p>" +
            (wb.toolId
              ? '<a class="btn btn-xs btn-soft" href="#tools/' + encodeURIComponent(wb.toolId) + '">Open Tool →</a>'
              : "") +
            "</div></div>"
        );
      });
      html.push("</div></section>");
    }

    // Course Cards
    html.push('<section class="section-block">');
    html.push('<div class="section-head"><h2>The Three Subsystems (Courses & Modules)</h2><p>Select any module or lesson to begin, or toggle Customize to edit the curriculum.</p></div>');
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
      html.push('<span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);">' + cDone + "/" + cLessons.length + " complete (" + cPct + "%)</span>");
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
        html.push('<div class="course-overview-text">');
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
    html.push('<div class="breadcrumbs"><a href="#overview">Overview</a><span>/</span><span>Quick Start & Weekly Planner</span></div>');

    html.push('<section class="hero-card">');
    html.push('<span class="pillar-badge" data-pillar="Quick Start">Quick Start Protocol</span>');
    html.push('<h1 class="hero-title" style="margin-top:10px;">' + utils.escapeHtml(qs.title || "Quick Start Guide: Walk. Work. Win.") + "</h1>");
    if (qs.subtitle) html.push('<p class="hero-tagline">' + utils.escapeHtml(qs.subtitle) + "</p>");
    (qs.introParagraphs || []).forEach(function (p) {
      html.push('<p style="margin-bottom:12px;color:var(--text);">' + utils.formatInlineText(p) + "</p>");
    });
    html.push('<div class="hero-actions" style="margin-top:16px;">');
    html.push('<a class="btn btn-primary" href="#tools/www-tracker">Open Interactive Walk · Work · Win Tracker &amp; Weekly Planner →</a>');
    html.push("</div></section>");

    // Three Daily Moves
    html.push('<section class="section-block">');
    html.push('<div class="section-head"><h2>The Three Daily Moves (Before Lunch)</h2></div>');
    html.push('<div class="moves-grid" style="grid-template-columns:1fr;">');
    (qs.moves || []).forEach(function (mv) {
      html.push('<article class="move-card">');
      html.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">');
      html.push('<span class="move-step">' + utils.escapeHtml(mv.step) + "</span>");
      if (Array.isArray(mv.citationIds) && mv.citationIds.length) {
        html.push('<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          mv.citationIds.map(function (cid) { return utils.formatInlineText("[[" + cid + "]]"); }).join("") +
          "</div>");
      }
      html.push("</div>");
      html.push("<h3>" + utils.escapeHtml(mv.subtitle) + "</h3>");
      if (mv.protocol) html.push("<p>" + utils.formatInlineText(mv.protocol) + "</p>");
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
    (wp.steps || []).forEach(function (st) {
      html.push(
        '<div class="planner-step-card">' +
          '<div class="step-num-badge">' + utils.escapeHtml(st.step) + "</div>" +
          "<div>" +
          '<h3 style="font-family:var(--font-serif);font-size:1.12rem;margin-bottom:4px;color:var(--text-strong);">' +
          utils.formatInlineText(st.title) + "</h3>" +
          '<p style="font-size:0.94rem;color:var(--text-muted);">' + utils.formatInlineText(st.prompt) + "</p>" +
          "</div></div>"
      );
    });
    html.push("</div>");

    if (wp.closingMaxim) {
      html.push('<div class="ped-callout" style="margin-top:18px;"><span class="callout-label">Weekly Maxim</span>' + utils.formatInlineText(wp.closingMaxim) + "</div>");
    }

    html.push('<div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">');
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
    var isCompleted = Boolean(state.completedLessons[lesson.id]);
    var isOriginal = Boolean(utils.getOriginalLesson(lesson.id));
    var lessonIndexInMod = mod.lessons.findIndex(function (l) { return l.id === lesson.id; });
    var answers = (state.exerciseAnswers && state.exerciseAnswers[lesson.id]) || {};
    var noteText = (state.personalNotes && state.personalNotes[lesson.id]) || "";

    var html = [];
    html.push('<div class="view-container reading-column">');
    html.push(renderCustomizeBanner());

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
      var tCatalog = (PowerTrio.DATA && PowerTrio.DATA.meta && PowerTrio.DATA.meta.toolsCatalog) || [];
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
    html.push('<div class="lesson-sections">');
    (lesson.sections || []).forEach(function (sec) {
      var sType = sec.type || "core";
      var typeLabel = SECTION_TYPE_LABELS[sType] || sType;
      html.push('<section class="ped-section" data-type="' + utils.escapeHtml(sType) + '">');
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

      if (Array.isArray(sec.steps) && sec.steps.length > 0) {
        html.push('<div class="ped-steps">');
        sec.steps.forEach(function (st, idx) {
          html.push(
            '<div class="ped-step">' +
              '<span class="ped-step-num">' + (idx + 1) + "</span>" +
              "<div><strong>" + utils.formatInlineText(st.title || "") + "</strong>" +
              (st.detail ? "<span>" + utils.formatInlineText(st.detail) + "</span>" : "") +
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
      html.push('<section class="exercise-card" aria-label="Interactive Workbook Exercise">');
      html.push('<div class="exercise-header">');
      html.push('<span class="exercise-badge">Workbook Exercise · Persisted Locally</span>');
      html.push('<span class="save-indicator" id="ex-save-status">Auto-saved</span>');
      html.push("</div>");
      html.push('<h2 style="font-family:var(--font-serif);font-size:1.35rem;color:var(--text-strong);margin-bottom:6px;">' + utils.escapeHtml(ex.title || "Practice") + "</h2>");
      if (ex.prompt) html.push('<p style="color:var(--text-muted);font-size:0.95rem;">' + utils.formatInlineText(ex.prompt) + "</p>");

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
      html.push('<section class="takeaways-card">');
      html.push("<h3>Key Takeaways</h3>");
      html.push("<ul>");
      lesson.keyTakeaways.forEach(function (kt) {
        html.push("<li>" + utils.formatInlineText(kt) + "</li>");
      });
      html.push("</ul></section>");
    }

    // Cited References
    if (Array.isArray(lesson.citationIds) && lesson.citationIds.length > 0) {
      html.push('<section class="lesson-refs-card">');
      html.push('<strong style="font-size:0.9rem;color:var(--text-strong);">Research & Citations in This Lesson</strong>');
      html.push('<div class="ref-chip-list">');
      lesson.citationIds.forEach(function (cid) {
        html.push(utils.formatInlineText("[[" + cid + "]]"));
      });
      html.push("</div></section>");
    }

    // Personal Study & Experiment Notes
    html.push('<section class="notes-card">');
    html.push('<div class="exercise-header">');
    html.push('<strong style="font-size:0.96rem;color:var(--text-strong);">Personal Study &amp; Experiment Notes</strong>');
    html.push('<span class="save-indicator" id="note-save-status">Saved locally</span>');
    html.push("</div>");
    html.push('<p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:10px;">Capture your self-experiment (N=1) observations and personal adaptations for your schedule, writing routine, or lab.</p>');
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

    html.push("</div>");
    container.innerHTML = html.join("");
  }

  /* ---------- Reference Library View & Slide-Over Drawer ---------- */
  function renderReferencesView(container, activeRefId) {
    var refs = (PowerTrio.DATA && Array.isArray(PowerTrio.DATA.references)) ? PowerTrio.DATA.references : [];
    var utils = PowerTrio.Utils;
    var pillars = ["All", "Direction", "Execution", "Automation", "Resilience"];
    var types = ["All", "journal", "meta-analysis", "book", "review", "conference"];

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
    html.push('<div class="section-head"><div><h1>Academic Reference Library</h1><p>' + refs.length + " peer-reviewed studies, meta-analyses, and foundational texts underpinning the PhD Power Trio.</p></div></div>");

    html.push('<div class="filter-bar">');
    html.push('<input type="search" id="ref-lib-search" class="input" style="max-width:280px;" placeholder="Filter by author, framework, year..." value="' + utils.escapeHtml(refSearchQuery) + '">');
    html.push('<div class="filter-pills">');
    pillars.forEach(function (p) {
      html.push('<button type="button" class="btn btn-xs' + (refFilterPillar === p ? " is-active" : "") + '" data-ref-pillar="' + p + '">' + p + "</button>");
    });
    html.push("</div>");
    html.push('<div class="filter-pills">');
    types.forEach(function (t) {
      html.push('<button type="button" class="btn btn-xs' + (refFilterType === t ? " is-active" : "") + '" data-ref-type="' + t + '">' + t + "</button>");
    });
    html.push("</div></div>");

    if (filtered.length === 0) {
      html.push('<div class="card"><p style="color:var(--text-muted);">No references match the current filters.</p></div>');
    } else {
      html.push('<div class="references-grid">');
      filtered.forEach(function (ref) {
        html.push(
          '<button type="button" class="ref-card" data-ref="' + utils.escapeHtml(ref.id) + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;">' +
            '<span class="status-pill">' + utils.escapeHtml(ref.type || "study") + " · " + utils.escapeHtml(ref.year || "") + "</span>" +
            '<div style="display:flex;gap:4px;">' +
            (ref.pillars || []).map(function (pl) {
              return '<span class="pillar-badge" data-pillar="' + utils.escapeHtml(pl) + '">' + utils.escapeHtml(pl) + "</span>";
            }).join("") +
            "</div></div>" +
            "<h3>" + utils.escapeHtml(ref.title) + "</h3>" +
            '<div class="ref-authors">' + utils.escapeHtml(ref.authors) + "</div>" +
            (ref.framework ? '<span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent);">Framework: ' + utils.formatInlineText(ref.framework) + "</span>" : "") +
            (ref.summary ? '<p class="ref-summary">' + utils.formatInlineText(ref.summary) + "</p>" : "") +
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
      html.push('<span class="status-pill">' + utils.escapeHtml(ref.type || "study") + " · " + utils.escapeHtml(ref.year || "") + "</span>");
      (ref.pillars || []).forEach(function (pl) {
        html.push('<span class="pillar-badge" data-pillar="' + utils.escapeHtml(pl) + '">' + utils.escapeHtml(pl) + "</span>");
      });
      html.push("</div>");

      html.push('<h2 class="ref-drawer-title">' + utils.escapeHtml(ref.title) + "</h2>");
      html.push('<p style="font-size:0.93rem;color:var(--text-muted);"><strong>' + utils.escapeHtml(ref.authors) + "</strong> (" + utils.escapeHtml(ref.year) + "). <em>" + utils.escapeHtml(ref.venue || "") + "</em></p>");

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
        html.push('<div style="display:flex;flex-direction:column;gap:6px;margin-top:6px;">');
        if (citations.quickStart) {
          html.push('<a class="btn btn-xs" style="justify-content:flex-start;" href="#quick-start" data-close-drawer>Quick Start Guide: Walk · Work · Win →</a>');
        }
        citations.lessons.forEach(function (les) {
          html.push(
            '<a class="btn btn-xs" style="justify-content:flex-start;" href="#lesson/' + encodeURIComponent(les.id) + '" data-close-drawer>' +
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
    syncHeaderControls();
    renderSidebar();

    var viewRoot = document.getElementById("view-root");
    if (!viewRoot) return;

    var route = parseRoute();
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
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    var shell = document.getElementById("app-shell");

    // Global click delegation
    document.addEventListener("click", function (e) {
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
      var themeBtn = e.target.closest("[data-theme-choice]");
      if (themeBtn) {
        PowerTrio.Store.setTheme(themeBtn.getAttribute("data-theme-choice"));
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
      btnSidebar.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 980px)").matches) {
          if (shell) shell.classList.toggle("is-mobile-open");
        } else {
          PowerTrio.Store.toggleSidebarCollapsed();
        }
      });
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

    // Workspace Popover actions
    var menu = document.getElementById("workspace-menu");
    if (menu) {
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

    // Reference Drawer close handlers
    var refClose = document.getElementById("btn-ref-drawer-close");
    if (refClose) refClose.addEventListener("click", closeReferenceDrawer);
    var refBackdrop = document.getElementById("ref-drawer-backdrop");
    if (refBackdrop) refBackdrop.addEventListener("click", closeReferenceDrawer);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeReferenceDrawer();
    });

    // Hash routing & Store subscriptions
    window.addEventListener("hashchange", function () {
      renderApp();
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    PowerTrio.Store.registerReferenceOpener(openReferenceDrawer);
    window.addEventListener("powertrio:open-reference", function (e) {
      if (e.detail && e.detail.refId) openReferenceDrawer(e.detail.refId);
    });

    PowerTrio.Store.onStateChange(function (reason) {
      if (reason === "theme") {
        syncHeaderControls();
        return;
      }
      if (reason === "sidebar") {
        syncHeaderControls();
        return;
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

  function init() {
    PowerTrio.Search.init();
    bindEvents();
    renderApp();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
