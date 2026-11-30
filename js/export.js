/* ==========================================================================
   The PhD Power Trio — Workspace Export, Import, & Print (js/export.js)
   ========================================================================== */

(function () {
  "use strict";

  var PowerTrio = (window.PowerTrio = window.PowerTrio || {});

  var SECTION_TYPE_LABELS = {
    reality: "Academic Reality",
    science: "Behavioral Science",
    protocol: "The Protocol",
    example: "In Practice",
    pitfalls: "Common Pitfalls",
    core: "Core Principle"
  };

  function collectCitationsInto(citedIds, text, extraIds) {
    var utils = PowerTrio.Utils;
    if (text) {
      String(text).replace(/\[\[(?:ref:)?([a-zA-Z0-9_-]+)\]\]/g, function (_m, slug) {
        citedIds[utils.normalizeRefId(slug)] = true;
        return "";
      });
    }
    if (Array.isArray(extraIds)) {
      for (var i = 0; i < extraIds.length; i++) {
        citedIds[utils.normalizeRefId(extraIds[i])] = true;
      }
    }
  }

  function cleanAuthorName(author) {
    return String(author || "").replace(/\s*\(Practical Local Synthesis\)\s*/i, "").trim();
  }

  function todayStamp() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function downloadBlob(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  /* ---------- JSON Workspace Export & Import ---------- */
  function exportJSON() {
    var state = PowerTrio.Store.getState();
    var payload = {
      schema: "powertrio_v1",
      exportedAt: new Date().toISOString(),
      appTitle: (PowerTrio.DATA && PowerTrio.DATA.meta && PowerTrio.DATA.meta.title) || "The PhD Power Trio",
      state: state,
      customizedCurriculum: PowerTrio.Store.getMergedCurriculum({ includeArchived: true })
    };
    var filename = "phd-power-trio-workspace-" + todayStamp() + ".json";
    downloadBlob(filename, JSON.stringify(payload, null, 2), "application/json");
    PowerTrio.Utils.showToast("Exported " + filename);
  }

  function importJSON() {
    var input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(String(reader.result || ""));
          var importedState = parsed && parsed.state ? parsed.state : parsed;
          if (!importedState || typeof importedState !== "object" || !importedState.customizations) {
            throw new Error("Invalid Power Trio workspace JSON format.");
          }

          var completedCount = Object.keys(importedState.completedLessons || {}).length;
          var notesCount = Object.keys(importedState.personalNotes || {}).length;
          var toolsCount = Object.keys(importedState.tools || {}).length;

          PowerTrio.Customizer.confirmAction(
            "Import Workspace JSON",
            "Restore workspace from \"" + file.name + "\"? This includes " +
              completedCount + " completed lessons, " +
              notesCount + " personal notes, " +
              toolsCount + " tool datasets, and all curriculum customizations. Current local state will be replaced.",
            "Restore Workspace",
            false,
            function () {
              PowerTrio.Store.replaceState(importedState);
              PowerTrio.Utils.showToast("Workspace restored from " + file.name);
            }
          );
        } catch (err) {
          PowerTrio.Utils.showToast("Import failed: " + (err.message || "Invalid JSON"));
        }
      };
      reader.readAsText(file);
    });
    input.click();
  }

  /* ---------- Standalone Markdown Handbook Export ---------- */
  function exportMarkdown() {
    var data = PowerTrio.DATA || {};
    var meta = data.meta || {};
    var state = PowerTrio.Store.getState();
    var courses = PowerTrio.Store.getMergedCurriculum({ includeArchived: false });
    var utils = PowerTrio.Utils;
    var refMap = utils.getReferencesMap();
    var citedIds = {};
    var lines = [];

    function md(str) {
      collectCitationsInto(citedIds, str);
      return utils.formatMarkdownCitations(str || "");
    }

    lines.push("# " + (meta.title || "The PhD Power Trio") + " — " + (meta.subtitle || "Academic Operating System"));
    lines.push("");
    if (meta.author) lines.push("*" + cleanAuthorName(meta.author) + "*");
    if (meta.tagline) lines.push("> " + meta.tagline);
    lines.push("");
    if (meta.heroSummary) {
      lines.push(md(meta.heroSummary));
      lines.push("");
    }
    lines.push("*Exported on " + todayStamp() + "*");
    lines.push("");

    // OS Diagnosis
    if (meta.osDiagnosis) {
      lines.push("## Academic Operating System Diagnosis");
      lines.push("");
      if (Array.isArray(meta.osDiagnosis.brokenLoop)) {
        lines.push("**The Broken Loop:** " + meta.osDiagnosis.brokenLoop.join(" → "));
        lines.push("");
      }
      if (meta.osDiagnosis.coreEquation) {
        lines.push("**Core Equation:** `" + meta.osDiagnosis.coreEquation + "`");
        lines.push("");
      }
      if (Array.isArray(meta.osDiagnosis.pillars)) {
        meta.osDiagnosis.pillars.forEach(function (p) {
          lines.push("- **" + p.name + ":** " + md(p.summary || ""));
        });
        lines.push("");
      }
    }

    // Quick Start
    if (meta.quickStart) {
      lines.push("---");
      lines.push("## " + (meta.quickStart.title || "Quick Start Guide: Walk · Work · Win"));
      if (meta.quickStart.subtitle) lines.push("*" + meta.quickStart.subtitle + "*");
      lines.push("");
      (meta.quickStart.introParagraphs || []).forEach(function (p) {
        lines.push(md(p));
        lines.push("");
      });
      (meta.quickStart.moves || []).forEach(function (mv) {
        collectCitationsInto(citedIds, "", mv.citationIds);
        lines.push("### " + mv.step + " — " + mv.subtitle);
        if (mv.protocol) lines.push(md(mv.protocol));
        if (mv.tinyVersion) lines.push("- **Bad-Day Floor:** " + md(mv.tinyVersion));
        if (mv.identityAnchor) lines.push("- **Identity Anchor:** " + md(mv.identityAnchor));
        lines.push("");
      });
    }

    // Weekly Planner
    if (meta.weeklyPlanner) {
      lines.push("## " + (meta.weeklyPlanner.title || "Weekly Focus Planner"));
      if (meta.weeklyPlanner.subtitle) lines.push("*" + meta.weeklyPlanner.subtitle + "*");
      lines.push("");
      (meta.weeklyPlanner.steps || []).forEach(function (st) {
        lines.push(st.step + ". **" + md(st.title) + "** — " + md(st.prompt));
        if (st.guide) {
          var g = st.guide;
          if (g.hook) lines.push("   - " + md(g.hook));
          if (g.example) {
            var afterList = Array.isArray(g.example.after) ? g.example.after.map(md).join("; ") : "";
            lines.push("   - **Example:** *" + md(g.example.before || "") + "* → " + afterList + (g.example.note ? " (" + md(g.example.note) + ")" : ""));
          }
          if (Array.isArray(g.science)) {
            g.science.forEach(function (sci) {
              lines.push("   - **" + md(sci.title || "Research") + ":** " + md(sci.text || ""));
            });
          }
          if (Array.isArray(g.rules)) {
            g.rules.forEach(function (rule) {
              lines.push("   - " + md(rule));
            });
          }
        }
      });
      if (meta.weeklyPlanner.closingMaxim) {
        lines.push("");
        lines.push("> " + md(meta.weeklyPlanner.closingMaxim));
      }
      lines.push("");
    }

    // Courses -> Modules -> Lessons
    courses.forEach(function (course) {
      lines.push("---");
      lines.push("# Course " + (course.order || "") + ": " + course.title + " (" + course.pillar + ")");
      if (course.subtitle) lines.push("*" + course.subtitle + "*");
      lines.push("");
      if (course.epigraph) lines.push("> " + course.epigraph);
      lines.push("");
      if (course.overview) {
        lines.push(md(course.overview));
        lines.push("");
      }
      if (Array.isArray(course.keyOutcomes) && course.keyOutcomes.length > 0) {
        lines.push("**Key Outcomes:**");
        course.keyOutcomes.forEach(function (o) {
          lines.push("- " + md(o));
        });
        lines.push("");
      }

      (course.modules || []).forEach(function (mod) {
        lines.push("## " + (mod.number ? mod.number + ": " : "") + mod.title);
        if (mod.summary) lines.push(md(mod.summary));
        lines.push("");

        (mod.lessons || []).forEach(function (lesson) {
          collectCitationsInto(citedIds, "", lesson.citationIds);
          var doneMark = state.completedLessons[lesson.id] ? " [Completed]" : "";
          lines.push("### " + (lesson.number ? lesson.number + " " : "") + lesson.title + doneMark);
          if (lesson.duration) lines.push("*Estimated time: " + lesson.duration + "*");
          lines.push("");
          if (lesson.hook) {
            lines.push("> " + md(lesson.hook));
            lines.push("");
          }

          (lesson.sections || []).forEach(function (sec) {
            var typeLabel = sec.type ? (SECTION_TYPE_LABELS[sec.type] || sec.type) : "";
            lines.push("#### " + (sec.heading || "Section") + (typeLabel ? " (" + typeLabel + ")" : ""));
            (sec.paragraphs || []).forEach(function (p) {
              lines.push(md(p));
              lines.push("");
            });
            if (Array.isArray(sec.bullets) && sec.bullets.length > 0) {
              sec.bullets.forEach(function (b) {
                lines.push("- " + md(b));
              });
              lines.push("");
            }
            if (Array.isArray(sec.ordered) && sec.ordered.length > 0) {
              sec.ordered.forEach(function (item, idx) {
                lines.push(idx + 1 + ". " + md(item));
              });
              lines.push("");
            }
            if (Array.isArray(sec.steps) && sec.steps.length > 0) {
              sec.steps.forEach(function (st, idx) {
                var parsed = utils.parseProtocolStep(st.title, idx + 1);
                lines.push(parsed.num + ". **" + md(parsed.title) + "**" + (st.detail ? " — " + md(st.detail) : ""));
              });
              lines.push("");
            }
            if (sec.callout && sec.callout.text) {
              lines.push("> **" + (sec.callout.label || "Note") + ":** " + md(sec.callout.text));
              lines.push("");
            }
          });

          if (lesson.exercise) {
            lines.push("#### Exercise: " + (lesson.exercise.title || "Workbook Practice"));
            if (lesson.exercise.prompt) lines.push(md(lesson.exercise.prompt));
            var answers = (state.exerciseAnswers && state.exerciseAnswers[lesson.id]) || {};
            (lesson.exercise.fields || []).forEach(function (fld) {
              lines.push("- **" + fld.label + "**");
              var ans = answers[fld.id];
              if (fld.type === "checklist" && Array.isArray(fld.items)) {
                var checks = ans && typeof ans === "object" ? ans : {};
                fld.items.forEach(function (item, idx) {
                  lines.push("  - [" + (checks[idx] ? "x" : " ") + "] " + item);
                });
              } else if (typeof ans === "string" && ans.trim()) {
                lines.push("  - *Response:* " + ans.trim().replace(/\n/g, " "));
              }
            });
            lines.push("");
          }

          if (Array.isArray(lesson.keyTakeaways) && lesson.keyTakeaways.length > 0) {
            lines.push("**Key Takeaways:**");
            lesson.keyTakeaways.forEach(function (kt) {
              lines.push("- " + md(kt));
            });
            lines.push("");
          }

          var note = state.personalNotes && state.personalNotes[lesson.id];
          if (note && note.trim()) {
            lines.push("**Personal Study & Experiment Notes:**");
            lines.push(note.trim());
            lines.push("");
          }
        });
      });
    });

    // Bibliography
    var allRefs = Object.keys(citedIds)
      .map(function (id) { return refMap[id]; })
      .filter(Boolean);
    if (allRefs.length === 0 && Array.isArray(data.references)) {
      allRefs = data.references;
    }
    if (allRefs.length > 0) {
      lines.push("---");
      lines.push("# Academic References");
      lines.push("");
      allRefs.sort(function (a, b) {
        return String(a.authors || "").localeCompare(String(b.authors || ""));
      });
      allRefs.forEach(function (ref) {
        lines.push(
          "- **" + (ref.shortCite || ref.authors) + "** — " +
            (ref.authors || "") + " (" + (ref.year || "") + "). *" +
            (ref.title || "") + "*. " + (ref.venue || "") +
            (ref.url ? " " + ref.url : "")
        );
      });
    }

    var filename = "phd-power-trio-handbook-" + todayStamp() + ".md";
    downloadBlob(filename, lines.join("\n"), "text/markdown;charset=utf-8");
    utils.showToast("Exported " + filename);
  }

  /* ---------- Print / Save PDF ---------- */
  function printCurrentView() {
    document.body.classList.remove("is-printing-handbook");
    window.print();
  }

  function printFullHandbook() {
    var printRoot = document.getElementById("print-root");
    if (!printRoot) {
      window.print();
      return;
    }
    var data = PowerTrio.DATA || {};
    var meta = data.meta || {};
    var courses = PowerTrio.Store.getMergedCurriculum({ includeArchived: false });
    var state = PowerTrio.Store.getState();
    var utils = PowerTrio.Utils;
    var refMap = utils.getReferencesMap();
    var citedIds = {};
    var html = [];

    function fmt(str) {
      collectCitationsInto(citedIds, str);
      return utils.formatInlineText(str || "");
    }

    // Cover & Overview
    html.push('<div class="print-cover">');
    html.push("<h1>" + utils.escapeHtml(meta.title || "The PhD Power Trio") + "</h1>");
    html.push("<p><strong>" + utils.escapeHtml(meta.subtitle || "Your Academic Operating System") + "</strong></p>");
    if (meta.tagline) html.push("<p><em>" + utils.escapeHtml(meta.tagline) + "</em></p>");
    if (meta.author) html.push("<p>" + utils.escapeHtml(cleanAuthorName(meta.author)) + "</p>");
    if (meta.heroSummary) html.push("<p>" + fmt(meta.heroSummary) + "</p>");
    html.push("<p><small>Printed on " + utils.escapeHtml(todayStamp()) + "</small></p>");
    html.push("</div>");

    // OS Diagnosis & Workbook Checklist
    if (meta.osDiagnosis) {
      var diag = meta.osDiagnosis;
      html.push('<section class="print-lesson">');
      html.push("<h2>Academic Operating System Diagnosis</h2>");
      if (Array.isArray(diag.brokenLoop) && diag.brokenLoop.length) {
        html.push("<p><strong>The Broken Loop:</strong> " + utils.escapeHtml(diag.brokenLoop.join(" → ")) + "</p>");
      }
      if (diag.enemy) {
        html.push("<p><strong>The Enemy:</strong> " + utils.escapeHtml(diag.enemy) + "</p>");
      }
      if (diag.coreEquation) {
        html.push("<p><strong>Core Equation:</strong> <code>" + utils.escapeHtml(diag.coreEquation) + "</code></p>");
      }
      if (Array.isArray(diag.pillars) && diag.pillars.length) {
        html.push("<ul>" + diag.pillars.map(function (p) {
          return "<li><strong>" + utils.escapeHtml(p.name) + ":</strong> " + fmt(p.summary || "") + "</li>";
        }).join("") + "</ul>");
      }
      html.push("</section>");
    }

    if (Array.isArray(meta.workbookChecklist) && meta.workbookChecklist.length) {
      html.push('<section class="print-lesson">');
      html.push("<h2>Workbook Checklist</h2><ul>");
      meta.workbookChecklist.forEach(function (wb) {
        var checked = Boolean(state.workbookChecks && state.workbookChecks[wb.id]);
        html.push("<li>[" + (checked ? "✓" : "&nbsp;") + "] <strong>" + utils.escapeHtml(wb.title) + "</strong> — " + fmt(wb.description || "") + "</li>");
      });
      html.push("</ul></section>");
    }

    // Quick Start & Weekly Focus Planner
    if (meta.quickStart || meta.weeklyPlanner) {
      html.push('<section class="print-course">');
      if (meta.quickStart) {
        var qs = meta.quickStart;
        html.push("<h2>" + utils.escapeHtml(qs.title || "Quick Start Guide: Walk · Work · Win") + "</h2>");
        if (qs.subtitle) html.push("<p><em>" + utils.escapeHtml(qs.subtitle) + "</em></p>");
        (qs.introParagraphs || []).forEach(function (p) {
          html.push("<p>" + fmt(p) + "</p>");
        });
        (qs.moves || []).forEach(function (mv) {
          collectCitationsInto(citedIds, "", mv.citationIds);
          html.push('<article class="print-lesson">');
          html.push("<h3>" + utils.escapeHtml((mv.step || "") + (mv.subtitle ? " — " + mv.subtitle : "")) + "</h3>");
          if (mv.protocol) html.push("<p>" + fmt(mv.protocol) + "</p>");
          if (mv.tinyVersion) html.push("<p><strong>Bad-Day Floor:</strong> " + fmt(mv.tinyVersion) + "</p>");
          if (mv.identityAnchor) html.push("<p><strong>Identity Anchor:</strong> " + fmt(mv.identityAnchor) + "</p>");
          html.push("</article>");
        });
      }
      if (meta.weeklyPlanner) {
        var wp = meta.weeklyPlanner;
        html.push("<h2>" + utils.escapeHtml(wp.title || "Weekly Focus Planner") + "</h2>");
        if (wp.subtitle) html.push("<p><em>" + utils.escapeHtml(wp.subtitle) + "</em></p>");
        html.push("<ol>");
        (wp.steps || []).forEach(function (st) {
          html.push("<li><strong>" + fmt(st.title || "") + "</strong> — " + fmt(st.prompt || ""));
          if (st.guide) {
            var g = st.guide;
            if (g.hook) html.push("<p>" + fmt(g.hook) + "</p>");
            if (g.example) {
              var afterHtml = Array.isArray(g.example.after) ? g.example.after.map(fmt).join("; ") : "";
              html.push("<p><strong>Example:</strong> <em>" + fmt(g.example.before || "") + "</em> → " + afterHtml + (g.example.note ? " (" + fmt(g.example.note) + ")" : "") + "</p>");
            }
            if (Array.isArray(g.science) && g.science.length) {
              html.push("<ul>");
              g.science.forEach(function (sci) {
                html.push("<li><strong>" + fmt(sci.title || "Research") + ":</strong> " + fmt(sci.text || "") + "</li>");
              });
              html.push("</ul>");
            }
            if (Array.isArray(g.rules) && g.rules.length) {
              html.push("<ul>");
              g.rules.forEach(function (rule) {
                html.push("<li>" + fmt(rule) + "</li>");
              });
              html.push("</ul>");
            }
          }
          html.push("</li>");
        });
        html.push("</ol>");
        if (wp.closingMaxim) html.push("<blockquote>" + fmt(wp.closingMaxim) + "</blockquote>");
      }
      html.push("</section>");
    }

    // Courses -> Modules -> Lessons
    courses.forEach(function (course) {
      html.push('<section class="print-course">');
      html.push("<h2>Course " + utils.escapeHtml(course.order) + ": " + utils.escapeHtml(course.title) + " (" + utils.escapeHtml(course.pillar) + ")</h2>");
      if (course.subtitle) html.push("<p><em>" + utils.escapeHtml(course.subtitle) + "</em></p>");
      if (course.epigraph) html.push("<blockquote>" + utils.escapeHtml(course.epigraph) + "</blockquote>");
      if (course.overview) {
        String(course.overview).split(/\n\s*\n/).forEach(function (p) {
          if (p.trim()) html.push("<p>" + fmt(p.trim()) + "</p>");
        });
      }
      if (Array.isArray(course.keyOutcomes) && course.keyOutcomes.length) {
        html.push("<p><strong>Key Outcomes:</strong></p><ul>" + course.keyOutcomes.map(function (o) {
          return "<li>" + fmt(o) + "</li>";
        }).join("") + "</ul>");
      }

      (course.modules || []).forEach(function (mod) {
        html.push("<h3>" + utils.escapeHtml((mod.number ? mod.number + ": " : "") + mod.title) + "</h3>");
        if (mod.summary) html.push("<p>" + fmt(mod.summary) + "</p>");

        (mod.lessons || []).forEach(function (lesson) {
          collectCitationsInto(citedIds, "", lesson.citationIds);
          var doneMark = state.completedLessons && state.completedLessons[lesson.id] ? " [Completed]" : "";
          html.push('<article class="print-lesson">');
          html.push("<h4>" + utils.escapeHtml((lesson.number ? lesson.number + " · " : "") + lesson.title + doneMark) + "</h4>");
          if (lesson.duration) html.push("<p><small>Estimated time: " + utils.escapeHtml(lesson.duration) + "</small></p>");
          if (lesson.hook) html.push("<blockquote>" + fmt(lesson.hook) + "</blockquote>");

          (lesson.sections || []).forEach(function (sec) {
            var typeLabel = sec.type ? (SECTION_TYPE_LABELS[sec.type] || sec.type) : "";
            html.push("<h5>" + utils.escapeHtml(sec.heading || "") + (typeLabel ? " (" + utils.escapeHtml(typeLabel) + ")" : "") + "</h5>");
            (sec.paragraphs || []).forEach(function (p) {
              html.push("<p>" + fmt(p) + "</p>");
            });
            if (Array.isArray(sec.bullets) && sec.bullets.length) {
              html.push("<ul>" + sec.bullets.map(function (b) { return "<li>" + fmt(b) + "</li>"; }).join("") + "</ul>");
            }
            if (Array.isArray(sec.ordered) && sec.ordered.length) {
              html.push("<ol>" + sec.ordered.map(function (item) { return "<li>" + fmt(item) + "</li>"; }).join("") + "</ol>");
            }
            if (Array.isArray(sec.steps) && sec.steps.length) {
              html.push("<ol>" + sec.steps.map(function (s, idx) {
                var parsed = utils.parseProtocolStep(s.title, idx + 1);
                return "<li><strong>" + fmt(parsed.title) + "</strong>" + (s.detail ? " — " + fmt(s.detail) : "") + "</li>";
              }).join("") + "</ol>");
            }
            if (sec.callout && sec.callout.text) {
              html.push("<p><strong>" + utils.escapeHtml(sec.callout.label || "Note") + ":</strong> " + fmt(sec.callout.text) + "</p>");
            }
          });

          if (lesson.exercise) {
            var ex = lesson.exercise;
            var answers = (state.exerciseAnswers && state.exerciseAnswers[lesson.id]) || {};
            html.push('<div class="exercise-card">');
            html.push("<p><strong>Exercise: " + utils.escapeHtml(ex.title || "Workbook Practice") + "</strong></p>");
            if (ex.prompt) html.push("<p>" + fmt(ex.prompt) + "</p>");
            if (Array.isArray(ex.fields) && ex.fields.length) {
              html.push("<ul>");
              ex.fields.forEach(function (fld) {
                var ans = answers[fld.id];
                html.push("<li><strong>" + utils.escapeHtml(fld.label || "") + "</strong>");
                if (fld.type === "checklist" && Array.isArray(fld.items)) {
                  var checks = ans && typeof ans === "object" ? ans : {};
                  html.push("<ul>");
                  fld.items.forEach(function (item, idx) {
                    html.push("<li>[" + (checks[idx] ? "✓" : "&nbsp;") + "] " + fmt(item) + "</li>");
                  });
                  html.push("</ul>");
                } else if (typeof ans === "string" && ans.trim()) {
                  html.push("<br><em>Response:</em> " + utils.escapeHtml(ans.trim()));
                }
                html.push("</li>");
              });
              html.push("</ul>");
            }
            html.push("</div>");
          }

          if (Array.isArray(lesson.keyTakeaways) && lesson.keyTakeaways.length) {
            html.push("<p><strong>Key Takeaways:</strong></p><ul>" + lesson.keyTakeaways.map(function (k) { return "<li>" + fmt(k) + "</li>"; }).join("") + "</ul>");
          }
          var note = state.personalNotes && state.personalNotes[lesson.id];
          if (note && note.trim()) {
            html.push("<p><strong>Personal Study &amp; Experiment Notes:</strong> " + utils.escapeHtml(note.trim()) + "</p>");
          }
          html.push("</article>");
        });
      });
      html.push("</section>");
    });

    // Bibliography
    var allRefs = Object.keys(citedIds)
      .map(function (id) { return refMap[id]; })
      .filter(Boolean);
    if (allRefs.length === 0 && Array.isArray(data.references)) {
      allRefs = data.references.slice();
    }
    if (allRefs.length > 0) {
      allRefs.sort(function (a, b) {
        return String(a.authors || "").localeCompare(String(b.authors || ""));
      });
      html.push('<section class="print-course">');
      html.push("<h2>Academic References</h2>");
      html.push("<ol>");
      allRefs.forEach(function (ref) {
        html.push(
          "<li><strong>" + utils.escapeHtml(ref.shortCite || ref.authors || "") + "</strong> — " +
            utils.escapeHtml(ref.authors || "") + " (" + utils.escapeHtml(ref.year || "") + "). <em>" +
            utils.escapeHtml(ref.title || "") + "</em>. " + utils.escapeHtml(ref.venue || "") +
            (ref.url ? " " + utils.escapeHtml(ref.url) : "") +
            "</li>"
        );
      });
      html.push("</ol></section>");
    }

    printRoot.innerHTML = html.join("");
    document.body.classList.add("is-printing-handbook");
    window.print();
  }

  window.addEventListener("afterprint", function () {
    document.body.classList.remove("is-printing-handbook");
  });

  PowerTrio.Export = {
    exportJSON: exportJSON,
    importJSON: importJSON,
    exportMarkdown: exportMarkdown,
    printCurrentView: printCurrentView,
    printFullHandbook: printFullHandbook
  };
})();
