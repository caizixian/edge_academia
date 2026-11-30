/* ==========================================================================
   The PhD Power Trio — Full-Text Search Dialog (Cmd/Ctrl+K)
   ========================================================================== */

(function () {
  "use strict";

  var PowerTrio = (window.PowerTrio = window.PowerTrio || {});
  var activeFilter = "all";
  var selectedIndex = 0;
  var currentResults = [];
  var dialogEl = null;
  var inputEl = null;
  var resultsEl = null;

  function buildIndex() {
    var items = [];
    var data = PowerTrio.DATA || {};
    var meta = data.meta || {};
    var utils = PowerTrio.Utils;
    var state = PowerTrio.Store.getState();
    var courses = PowerTrio.Store.getMergedCurriculum({ includeArchived: false });

    // Overview & OS Diagnosis
    if (meta.osDiagnosis) {
      var diag = meta.osDiagnosis;
      var osParts = [meta.heroSummary || "", diag.enemy || "", diag.coreEquation || ""]
        .concat(diag.brokenLoop || [])
        .concat((diag.pillars || []).map(function (p) { return p.name + " " + (p.summary || ""); }))
        .concat((meta.workbookChecklist || []).map(function (wb) { return wb.title + " " + (wb.description || ""); }));
      items.push({
        kind: "Overview",
        category: "lessons",
        title: (meta.title || "The PhD Power Trio") + " — Academic OS",
        subtitle: "Overview · Broken Loop · Three Subsystems",
        body: utils.stripFormatting(osParts.join(" ")),
        action: function () {
          PowerTrio.Store.navigate("#overview");
        }
      });
    }

    // Views / Quick Start
    if (meta.quickStart) {
      var qsText = [meta.quickStart.subtitle || ""]
        .concat(meta.quickStart.introParagraphs || [])
        .concat(
          (meta.quickStart.moves || []).map(function (m) {
            return m.step + " " + m.subtitle + " " + m.protocol + " " + m.tinyVersion + " " + (m.identityAnchor || "");
          })
        )
        .join(" ");
      items.push({
        kind: "Framework",
        category: "lessons",
        title: meta.quickStart.title || "Quick Start: Walk · Work · Win",
        subtitle: "Quick Start Guide · Before Lunch Protocol",
        body: utils.stripFormatting(qsText),
        action: function () {
          PowerTrio.Store.navigate("#quick-start");
        }
      });
    }

    if (meta.weeklyPlanner) {
      var wpText = (meta.weeklyPlanner.steps || [])
        .map(function (s) {
          var parts = [s.title || "", s.prompt || ""];
          if (s.guide) {
            var g = s.guide;
            if (g.hook) parts.push(g.hook);
            if (g.example) {
              if (g.example.before) parts.push(g.example.before);
              if (Array.isArray(g.example.after)) parts.push(g.example.after.join(" "));
              if (g.example.note) parts.push(g.example.note);
            }
            if (Array.isArray(g.science)) {
              parts.push(g.science.map(function (sc) { return (sc.title || "") + " " + (sc.text || ""); }).join(" "));
            }
            if (Array.isArray(g.rules)) parts.push(g.rules.join(" "));
          }
          return parts.join(" ");
        })
        .join(" ");
      items.push({
        kind: "Framework",
        category: "lessons",
        title: meta.weeklyPlanner.title || "Weekly Focus Planner",
        subtitle: meta.weeklyPlanner.subtitle || "5-step weekly cadence",
        body: utils.stripFormatting(wpText),
        action: function () {
          PowerTrio.Store.navigate("#quick-start");
        }
      });
    }

    // Tools
    var tools = Array.isArray(meta.toolsCatalog) ? meta.toolsCatalog : [];
    for (var t = 0; t < tools.length; t++) {
      (function (tool) {
        items.push({
          kind: "Tool",
          category: "tools",
          title: tool.name,
          subtitle: tool.pillar + " Pillar · Interactive Tool",
          body: tool.tagline || "",
          action: function () {
            PowerTrio.Store.navigate("#tools/" + tool.id);
          }
        });
      })(tools[t]);
    }

    // Courses, Modules, Lessons
    for (var c = 0; c < courses.length; c++) {
      (function (course) {
        items.push({
          kind: "Course",
          category: "lessons",
          title: course.title,
          subtitle: course.pillar + " System · " + (course.durationLabel || ""),
          body: utils.stripFormatting((course.subtitle || "") + " " + (course.overview || "")),
          action: function () {
            var firstLesson =
              course.modules[0] && course.modules[0].lessons[0]
                ? course.modules[0].lessons[0].id
                : null;
            if (firstLesson) {
              PowerTrio.Store.navigate("#lesson/" + firstLesson);
            } else {
              PowerTrio.Store.navigate("#overview");
            }
          }
        });

        for (var m = 0; m < course.modules.length; m++) {
          (function (mod) {
            items.push({
              kind: "Module",
              category: "lessons",
              title: (mod.number ? mod.number + ": " : "") + mod.title,
              subtitle: course.title + " (" + course.pillar + ")",
              body: utils.stripFormatting(mod.summary || ""),
              action: function () {
                if (mod.lessons[0]) {
                  PowerTrio.Store.navigate("#lesson/" + mod.lessons[0].id);
                } else {
                  PowerTrio.Store.navigate("#overview");
                }
              }
            });

            for (var l = 0; l < mod.lessons.length; l++) {
              (function (lesson) {
                var secParts = [lesson.hook || ""];
                var secs = Array.isArray(lesson.sections) ? lesson.sections : [];
                for (var s = 0; s < secs.length; s++) {
                  var sec = secs[s];
                  secParts.push(sec.heading || "");
                  if (Array.isArray(sec.paragraphs)) secParts.push(sec.paragraphs.join(" "));
                  if (Array.isArray(sec.bullets)) secParts.push(sec.bullets.join(" "));
                  if (Array.isArray(sec.ordered)) secParts.push(sec.ordered.join(" "));
                  if (Array.isArray(sec.steps)) {
                    secParts.push(
                      sec.steps
                        .map(function (st) {
                          return (st.title || "") + " " + (st.detail || "");
                        })
                        .join(" ")
                    );
                  }
                  if (sec.callout) secParts.push((sec.callout.label || "") + " " + (sec.callout.text || ""));
                }
                if (Array.isArray(lesson.keyTakeaways)) {
                  secParts.push(lesson.keyTakeaways.join(" "));
                }
                if (lesson.exercise) {
                  secParts.push((lesson.exercise.title || "") + " " + (lesson.exercise.prompt || ""));
                }
                if (state.personalNotes && state.personalNotes[lesson.id]) {
                  secParts.push(state.personalNotes[lesson.id]);
                }

                items.push({
                  kind: "Lesson " + (lesson.number || ""),
                  category: "lessons",
                  title: lesson.title,
                  subtitle: course.pillar + " · " + mod.title + " · " + (lesson.duration || ""),
                  body: utils.stripFormatting(secParts.join(" ")),
                  action: function () {
                    PowerTrio.Store.navigate("#lesson/" + lesson.id);
                  }
                });
              })(mod.lessons[l]);
            }
          })(course.modules[m]);
        }
      })(courses[c]);
    }

    // References & Frameworks
    var refs = Array.isArray(data.references) ? data.references : [];
    for (var r = 0; r < refs.length; r++) {
      (function (ref) {
        items.push({
          kind: "Reference",
          category: "references",
          title: (ref.shortCite || ref.authors) + " — " + ref.title,
          subtitle: (ref.framework ? ref.framework + " · " : "") + (ref.venue || ""),
          body: [ref.framework, ref.authors, ref.year, ref.venue, ref.summary, ref.keyFindings, ref.academicApplication]
            .filter(Boolean)
            .join(" "),
          action: function () {
            PowerTrio.Store.openReference(ref.id);
          }
        });
      })(refs[r]);
    }

    return items;
  }

  function highlightMatch(text, query) {
    var utils = PowerTrio.Utils;
    var safe = utils.escapeHtml(text || "");
    var trimmed = String(query || "").trim();
    if (!trimmed) return safe;
    var terms = trimmed.split(/\s+/).filter(Boolean);
    if (terms.length === 0) return safe;
    terms.sort(function (a, b) { return b.length - a.length; });
    var pattern = terms.map(function (t) {
      return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("|");
    try {
      var re = new RegExp("(" + pattern + ")", "ig");
      return safe.replace(re, "<mark>$1</mark>");
    } catch (_err) {
      return safe;
    }
  }

  function extractSnippet(body, query) {
    if (!body) return "";
    var trimmed = String(query || "").trim();
    if (!trimmed) return body.slice(0, 140) + (body.length > 140 ? "…" : "");
    var bodyL = body.toLowerCase();
    var idx = bodyL.indexOf(trimmed.toLowerCase());
    var matchLen = trimmed.length;
    if (idx === -1) {
      var terms = trimmed.toLowerCase().split(/\s+/).filter(Boolean);
      var earliest = -1;
      for (var i = 0; i < terms.length; i++) {
        var pos = bodyL.indexOf(terms[i]);
        if (pos !== -1 && (earliest === -1 || pos < earliest)) {
          earliest = pos;
          matchLen = terms[i].length;
        }
      }
      idx = earliest;
    }
    if (idx === -1) return body.slice(0, 130) + (body.length > 130 ? "…" : "");
    var start = Math.max(0, idx - 45);
    var end = Math.min(body.length, idx + matchLen + 95);
    var prefix = start > 0 ? "…" : "";
    var suffix = end < body.length ? "…" : "";
    return prefix + body.slice(start, end) + suffix;
  }

  function searchItems(query) {
    var q = String(query || "").trim().toLowerCase();
    var all = buildIndex();
    var filtered = all.filter(function (item) {
      return activeFilter === "all" || item.category === activeFilter;
    });

    if (!q) {
      return filtered.slice(0, 18);
    }

    var terms = q.split(/\s+/).filter(Boolean);
    var scored = [];

    for (var i = 0; i < filtered.length; i++) {
      var item = filtered[i];
      var titleL = (item.title || "").toLowerCase();
      var subL = (item.subtitle || "").toLowerCase();
      var bodyL = (item.body || "").toLowerCase();
      var combined = titleL + " " + subL + " " + bodyL;

      var matchesAll = true;
      var score = 0;
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        if (combined.indexOf(term) === -1) {
          matchesAll = false;
          break;
        }
        if (titleL.indexOf(term) !== -1) score += 12;
        if (titleL.indexOf(term) === 0) score += 6;
        if (subL.indexOf(term) !== -1) score += 5;
        if (bodyL.indexOf(term) !== -1) score += 2;
      }

      if (matchesAll) {
        if (item.kind === "Tool" || item.kind.indexOf("Lesson") === 0) score += 1;
        scored.push({ item: item, score: score });
      }
    }

    scored.sort(function (a, b) {
      return b.score - a.score;
    });

    return scored.slice(0, 30).map(function (s) {
      return s.item;
    });
  }

  function renderResults() {
    if (!resultsEl || !inputEl) return;
    var utils = PowerTrio.Utils;
    var q = inputEl.value.trim();
    currentResults = searchItems(q);
    if (selectedIndex >= currentResults.length) selectedIndex = 0;

    if (currentResults.length === 0) {
      resultsEl.innerHTML =
        '<div style="padding:28px;text-align:center;color:var(--text-muted);">No matches for <strong>' +
        utils.escapeHtml(q) +
        "</strong>. Try another framework, author, or lesson keyword.</div>";
      return;
    }

    var html = [];
    for (var i = 0; i < currentResults.length; i++) {
      var res = currentResults[i];
      var snippet = extractSnippet(res.body, q);
      html.push(
        '<button type="button" class="search-result-item' +
          (i === selectedIndex ? " is-selected" : "") +
          '" data-idx="' +
          i +
          '">' +
          '<div class="sr-top">' +
          '<span class="sr-title">' +
          highlightMatch(res.title, q) +
          "</span>" +
          '<span class="sr-kind">' +
          utils.escapeHtml(res.kind) +
          "</span>" +
          "</div>" +
          '<div class="sr-snippet">' +
          highlightMatch(res.subtitle, q) +
          (snippet ? " — " + highlightMatch(snippet, q) : "") +
          "</div>" +
          "</button>"
      );
    }
    resultsEl.innerHTML = html.join("");
  }

  function selectResult(idx) {
    var chosen = currentResults[idx];
    if (!chosen) return;
    close();
    chosen.action();
  }

  function open(initialQuery) {
    if (!dialogEl) return;
    if (typeof initialQuery === "string" && inputEl) {
      inputEl.value = initialQuery;
    }
    selectedIndex = 0;
    renderResults();
    if (!dialogEl.open) dialogEl.showModal();
    if (inputEl) {
      inputEl.focus();
      inputEl.select();
    }
  }

  function close() {
    if (dialogEl && dialogEl.open) {
      dialogEl.close();
    }
  }

  function init() {
    dialogEl = document.getElementById("search-dialog");
    inputEl = document.getElementById("search-input");
    resultsEl = document.getElementById("search-results");
    if (!dialogEl || !inputEl || !resultsEl) return;

    var filterContainer = document.getElementById("search-filters");
    if (filterContainer) {
      filterContainer.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-filter]");
        if (!btn) return;
        activeFilter = btn.getAttribute("data-filter") || "all";
        var btns = filterContainer.querySelectorAll("button[data-filter]");
        for (var i = 0; i < btns.length; i++) {
          btns[i].classList.toggle("is-active", btns[i] === btn);
        }
        selectedIndex = 0;
        renderResults();
        inputEl.focus();
      });
    }

    inputEl.addEventListener("input", function () {
      selectedIndex = 0;
      renderResults();
    });

    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentResults.length > 0) {
          selectedIndex = (selectedIndex + 1) % currentResults.length;
          renderResults();
          var sel = resultsEl.querySelector(".is-selected");
          if (sel) sel.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentResults.length > 0) {
          selectedIndex = (selectedIndex - 1 + currentResults.length) % currentResults.length;
          renderResults();
          var selUp = resultsEl.querySelector(".is-selected");
          if (selUp) selUp.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        selectResult(selectedIndex);
      }
    });

    resultsEl.addEventListener("click", function (e) {
      var itemBtn = e.target.closest(".search-result-item");
      if (!itemBtn) return;
      var idx = Number(itemBtn.getAttribute("data-idx"));
      selectResult(idx);
    });

    dialogEl.addEventListener("click", function (e) {
      if (e.target === dialogEl) close();
    });

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogEl.open) close();
        else open();
      }
    });
  }

  PowerTrio.Search = {
    init: init,
    open: open,
    close: close
  };
})();
