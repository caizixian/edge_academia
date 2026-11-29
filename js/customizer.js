/* ==========================================================================
   The PhD Power Trio — Curriculum Customization Studio (js/customizer.js)
   ========================================================================== */

(function () {
  "use strict";

  var PowerTrio = (window.PowerTrio = window.PowerTrio || {});
  var SECTION_TYPES = [
    { value: "reality", label: "Academic Reality" },
    { value: "science", label: "Behavioral Science" },
    { value: "protocol", label: "The Protocol" },
    { value: "example", label: "In Practice" },
    { value: "pitfalls", label: "Common Pitfalls" },
    { value: "core", label: "Core Principle" }
  ];

  function uid(prefix) {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  }

  function confirmAction(title, message, confirmLabel, isDanger, onConfirm) {
    var dialog = document.getElementById("confirm-dialog");
    if (!dialog) {
      if (window.confirm(message)) onConfirm();
      return;
    }
    var utils = PowerTrio.Utils;
    dialog.innerHTML =
      '<div class="dialog-head">' +
      "<h3>" + utils.escapeHtml(title) + "</h3>" +
      '<button type="button" class="btn btn-ghost btn-icon" data-close-confirm aria-label="Close">✕</button>' +
      "</div>" +
      '<div class="dialog-body"><p>' + utils.escapeHtml(message) + "</p></div>" +
      '<div class="dialog-foot">' +
      '<button type="button" class="btn" data-close-confirm>Cancel</button>' +
      '<button type="button" class="btn ' + (isDanger ? "btn-danger" : "btn-primary") + '" data-accept-confirm>' +
      utils.escapeHtml(confirmLabel || "Confirm") +
      "</button>" +
      "</div>";

    var closeBtns = dialog.querySelectorAll("[data-close-confirm]");
    for (var i = 0; i < closeBtns.length; i++) {
      closeBtns[i].addEventListener("click", function () {
        dialog.close();
      });
    }
    var acceptBtn = dialog.querySelector("[data-accept-confirm]");
    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        dialog.close();
        onConfirm();
      });
    }
    dialog.showModal();
  }

  function findCourseInMerged(courseId) {
    var courses = PowerTrio.Store.getMergedCurriculum({ includeArchived: true });
    for (var i = 0; i < courses.length; i++) {
      if (courses[i].id === courseId) return courses[i];
    }
    return null;
  }

  function findModuleInMerged(moduleId) {
    var courses = PowerTrio.Store.getMergedCurriculum({ includeArchived: true });
    for (var i = 0; i < courses.length; i++) {
      for (var m = 0; m < courses[i].modules.length; m++) {
        if (courses[i].modules[m].id === moduleId) {
          return { course: courses[i], module: courses[i].modules[m] };
        }
      }
    }
    return null;
  }

  /* ---------- Course Editor ---------- */
  function openCourseEditor(courseId) {
    var course = findCourseInMerged(courseId);
    var dialog = document.getElementById("editor-dialog");
    if (!course || !dialog) return;
    var utils = PowerTrio.Utils;

    dialog.innerHTML =
      '<div class="dialog-head">' +
      "<h3>Edit Course: " + utils.escapeHtml(course.title) + "</h3>" +
      '<button type="button" class="btn btn-ghost btn-icon" data-close>✕</button>' +
      "</div>" +
      '<form class="dialog-body" id="course-edit-form">' +
      '<div class="field-group"><label for="ce-title">Course Title</label>' +
      '<input id="ce-title" class="input" required value="' + utils.escapeHtml(course.title) + '"></div>' +
      '<div class="field-group"><label for="ce-sub">Subtitle</label>' +
      '<input id="ce-sub" class="input" value="' + utils.escapeHtml(course.subtitle || "") + '"></div>' +
      '<div class="field-group"><label for="ce-epi">Epigraph</label>' +
      '<input id="ce-epi" class="input" value="' + utils.escapeHtml(course.epigraph || "") + '"></div>' +
      '<div class="field-group"><label for="ce-dur">Duration Label</label>' +
      '<input id="ce-dur" class="input" value="' + utils.escapeHtml(course.durationLabel || "") + '"></div>' +
      '<div class="field-group"><label for="ce-over">Overview (blank line separates paragraphs)</label>' +
      '<textarea id="ce-over" class="textarea" rows="5">' + utils.escapeHtml(course.overview || "") + "</textarea></div>" +
      '<div class="field-group"><label for="ce-out">Key Outcomes (one per line)</label>' +
      '<textarea id="ce-out" class="textarea" rows="4">' + utils.escapeHtml((course.keyOutcomes || []).join("\n")) + "</textarea></div>" +
      "</form>" +
      '<div class="dialog-foot">' +
      '<button type="button" class="btn" data-close>Cancel</button>' +
      '<button type="submit" form="course-edit-form" class="btn btn-primary">Save Course Changes</button>' +
      "</div>";

    dialog.querySelectorAll("[data-close]").forEach(function (btn) {
      btn.addEventListener("click", function () { dialog.close(); });
    });

    dialog.querySelector("#course-edit-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var title = dialog.querySelector("#ce-title").value.trim();
      var subtitle = dialog.querySelector("#ce-sub").value.trim();
      var epigraph = dialog.querySelector("#ce-epi").value.trim();
      var durationLabel = dialog.querySelector("#ce-dur").value.trim();
      var overview = dialog.querySelector("#ce-over").value.trim();
      var keyOutcomes = dialog.querySelector("#ce-out").value
        .split("\n")
        .map(function (s) { return s.trim(); })
        .filter(Boolean);

      PowerTrio.Store.updateCustomizations(function (c) {
        c.courseEdits[courseId] = {
          title: title || course.title,
          subtitle: subtitle,
          epigraph: epigraph,
          durationLabel: durationLabel,
          overview: overview,
          keyOutcomes: keyOutcomes
        };
      }, "edit-course");
      dialog.close();
      utils.showToast("Course updated");
    });

    dialog.showModal();
  }

  /* ---------- Module Editor & Add Module ---------- */
  function openModuleEditor(courseId, moduleId) {
    var dialog = document.getElementById("editor-dialog");
    if (!dialog) return;
    var utils = PowerTrio.Utils;
    var isNew = !moduleId;
    var existing = moduleId ? findModuleInMerged(moduleId) : null;
    var mod = existing ? existing.module : { number: "Custom Module", title: "", summary: "" };

    dialog.innerHTML =
      '<div class="dialog-head">' +
      "<h3>" + (isNew ? "Add Custom Module" : "Edit Module") + "</h3>" +
      '<button type="button" class="btn btn-ghost btn-icon" data-close>✕</button>' +
      "</div>" +
      '<form class="dialog-body" id="mod-edit-form">' +
      '<div class="field-group"><label for="me-num">Module Label / Number</label>' +
      '<input id="me-num" class="input" value="' + utils.escapeHtml(mod.number || "") + '" placeholder="e.g., Module 8 or Lab Sprint"></div>' +
      '<div class="field-group"><label for="me-title">Module Title</label>' +
      '<input id="me-title" class="input" required value="' + utils.escapeHtml(mod.title || "") + '" placeholder="e.g., Grant Writing Power Blocks"></div>' +
      '<div class="field-group"><label for="me-sum">Summary</label>' +
      '<textarea id="me-sum" class="textarea" rows="3">' + utils.escapeHtml(mod.summary || "") + "</textarea></div>" +
      "</form>" +
      '<div class="dialog-foot">' +
      '<button type="button" class="btn" data-close>Cancel</button>' +
      '<button type="submit" form="mod-edit-form" class="btn btn-primary">' + (isNew ? "Create Module" : "Save Module") + "</button>" +
      "</div>";

    dialog.querySelectorAll("[data-close]").forEach(function (btn) {
      btn.addEventListener("click", function () { dialog.close(); });
    });

    dialog.querySelector("#mod-edit-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var num = dialog.querySelector("#me-num").value.trim();
      var title = dialog.querySelector("#me-title").value.trim();
      var summary = dialog.querySelector("#me-sum").value.trim();
      if (!title) return;

      PowerTrio.Store.updateCustomizations(function (c) {
        if (isNew) {
          var newModId = uid("mod-custom");
          if (!Array.isArray(c.addedModules[courseId])) c.addedModules[courseId] = [];
          c.addedModules[courseId].push({
            id: newModId,
            number: num || "Custom",
            title: title,
            summary: summary,
            isCustom: true,
            lessons: []
          });
        } else {
          c.moduleEdits[moduleId] = { number: num, title: title, summary: summary };
        }
      }, isNew ? "add-module" : "edit-module");

      dialog.close();
      utils.showToast(isNew ? "Custom module added" : "Module updated");
    });

    dialog.showModal();
  }

  /* ---------- Full Lesson Editor (Add or Edit) ---------- */
  function createBlankLesson() {
    return {
      id: uid("lesson-custom"),
      number: "Custom",
      title: "",
      duration: "8 min",
      hook: "",
      sections: [
        {
          heading: "Core Protocol",
          type: "protocol",
          paragraphs: [""],
          bullets: [],
          ordered: [],
          steps: [],
          callout: null
        }
      ],
      exercise: {
        title: "Practical Workbook Exercise",
        prompt: "",
        fields: [
          { id: "f1", label: "Action Commitment", placeholder: "Write your concrete commitment...", type: "textarea" }
        ]
      },
      keyTakeaways: [""],
      citationIds: [],
      isCustom: true
    };
  }

  function openLessonEditor(moduleId, lessonId) {
    var dialog = document.getElementById("editor-dialog");
    if (!dialog) return;
    var utils = PowerTrio.Utils;
    var isNew = !lessonId;
    var working;

    if (isNew) {
      working = createBlankLesson();
    } else {
      var found = utils.findLessonById(lessonId, { includeArchived: true });
      if (!found) return;
      working = utils.deepClone(found.lesson);
      moduleId = found.module.id;
    }

    working.sections = Array.isArray(working.sections) ? working.sections : [];
    working.keyTakeaways = Array.isArray(working.keyTakeaways) ? working.keyTakeaways : [];
    working.citationIds = Array.isArray(working.citationIds) ? working.citationIds : [];
    working.exercise = working.exercise || { title: "", prompt: "", fields: [] };
    working.exercise.fields = Array.isArray(working.exercise.fields) ? working.exercise.fields : [];
    var lastFocusedField = null;

    function renderDialogBody() {
      var refMap = utils.getReferencesMap();
      var allRefs = (PowerTrio.DATA && Array.isArray(PowerTrio.DATA.references))
        ? PowerTrio.DATA.references.slice().sort(function (a, b) {
            return String(a.shortCite || a.id).localeCompare(String(b.shortCite || b.id));
          })
        : [];
      var refOptionsHtml = allRefs.map(function (r) {
        return '<option value="' + utils.escapeHtml(r.id) + '">' + utils.escapeHtml((r.shortCite || r.id) + " — " + (r.title || "")) + "</option>";
      }).join("");
      var attachedChipsHtml = working.citationIds.length
        ? working.citationIds.map(function (cid) {
            var norm = utils.normalizeRefId(cid);
            var r = refMap[norm];
            var label = r && r.shortCite ? r.shortCite : norm;
            return '<span class="status-pill" style="gap:6px;">' +
              utils.escapeHtml(label) +
              ' <button type="button" class="btn btn-xs btn-ghost" style="padding:0 3px;line-height:1;" data-cit-remove="' + utils.escapeHtml(norm) + '" aria-label="Remove citation">×</button></span>';
          }).join(" ")
        : '<span style="font-size:0.82rem;color:var(--text-muted);">No citations attached yet.</span>';

      var secHtml = working.sections
        .map(function (sec, sIdx) {
          var typeOpts = SECTION_TYPES.map(function (t) {
            return (
              '<option value="' + t.value + '"' + (sec.type === t.value ? " selected" : "") + ">" +
              t.label + "</option>"
            );
          }).join("");

          var stepsText = (sec.steps || [])
            .map(function (st) {
              return (st.title || "") + " :: " + (st.detail || "");
            })
            .join("\n");

          return (
            '<div class="editor-card" data-sec-idx="' + sIdx + '">' +
            '<div class="editor-row-head">' +
            "<strong>Section " + (sIdx + 1) + "</strong>" +
            '<div style="display:flex;gap:4px;">' +
            '<button type="button" class="btn btn-xs" data-sec-up="' + sIdx + '"' + (sIdx === 0 ? " disabled" : "") + ">↑</button>" +
            '<button type="button" class="btn btn-xs" data-sec-down="' + sIdx + '"' + (sIdx === working.sections.length - 1 ? " disabled" : "") + ">↓</button>" +
            '<button type="button" class="btn btn-xs btn-danger-soft" data-sec-del="' + sIdx + '">Delete</button>' +
            "</div></div>" +
            '<div style="display:grid;grid-template-columns:1fr 180px;gap:8px;">' +
            '<div class="field-group"><label>Section Heading</label>' +
            '<input class="input" data-sec-field="heading" value="' + utils.escapeHtml(sec.heading || "") + '"></div>' +
            '<div class="field-group"><label>Type</label>' +
            '<select class="select" data-sec-field="type">' + typeOpts + "</select></div>" +
            "</div>" +
            '<div class="field-group"><label>Paragraphs (one paragraph per blank-line block; supports **bold**, *italic*, `code`, and inline citations via the picker below)</label>' +
            '<textarea class="textarea" rows="3" data-sec-field="paragraphs">' +
            utils.escapeHtml((sec.paragraphs || []).join("\n\n")) + "</textarea></div>" +
            '<div class="field-group"><label>Bullets (one bullet per line)</label>' +
            '<textarea class="textarea" rows="2" data-sec-field="bullets">' +
            utils.escapeHtml((sec.bullets || []).join("\n")) + "</textarea></div>" +
            '<div class="field-group"><label>Numbered List (one item per line)</label>' +
            '<textarea class="textarea" rows="2" data-sec-field="ordered">' +
            utils.escapeHtml((sec.ordered || []).join("\n")) + "</textarea></div>" +
            '<div class="field-group"><label>Numbered Steps (one per line: <code>Step Title :: Step detail</code>)</label>' +
            '<textarea class="textarea" rows="2" data-sec-field="steps">' +
            utils.escapeHtml(stepsText) + "</textarea></div>" +
            '<div style="display:grid;grid-template-columns:180px 1fr;gap:8px;">' +
            '<div class="field-group"><label>Callout Label (optional)</label>' +
            '<input class="input" data-sec-field="calloutLabel" value="' + utils.escapeHtml((sec.callout && sec.callout.label) || "") + '"></div>' +
            '<div class="field-group"><label>Callout Text</label>' +
            '<input class="input" data-sec-field="calloutText" value="' + utils.escapeHtml((sec.callout && sec.callout.text) || "") + '"></div>' +
            "</div></div>"
          );
        })
        .join("");

      var fieldsHtml = working.exercise.fields
        .map(function (fld, fIdx) {
          var typeSelect = ["textarea", "text", "checklist"]
            .map(function (tp) {
              return '<option value="' + tp + '"' + (fld.type === tp ? " selected" : "") + ">" + tp + "</option>";
            })
            .join("");
          return (
            '<div class="editor-card" data-fld-idx="' + fIdx + '">' +
            '<div class="editor-row-head">' +
            "<strong>Exercise Field " + (fIdx + 1) + "</strong>" +
            '<button type="button" class="btn btn-xs btn-danger-soft" data-fld-del="' + fIdx + '">Remove</button>' +
            "</div>" +
            '<div style="display:grid;grid-template-columns:1fr 140px;gap:8px;">' +
            '<div class="field-group"><label>Label</label>' +
            '<input class="input" data-fld-prop="label" value="' + utils.escapeHtml(fld.label || "") + '"></div>' +
            '<div class="field-group"><label>Input Type</label>' +
            '<select class="select" data-fld-prop="type">' + typeSelect + "</select></div>" +
            "</div>" +
            (fld.type === "checklist"
              ? '<div class="field-group"><label>Checklist Items (one per line)</label>' +
                '<textarea class="textarea" rows="2" data-fld-prop="items">' +
                utils.escapeHtml((fld.items || []).join("\n")) + "</textarea></div>"
              : '<div class="field-group"><label>Placeholder</label>' +
                '<input class="input" data-fld-prop="placeholder" value="' + utils.escapeHtml(fld.placeholder || "") + '"></div>') +
            "</div>"
          );
        })
        .join("");

      dialog.innerHTML =
        '<div class="dialog-head">' +
        "<h3>" + (isNew ? "Add Custom Lesson" : "Edit Lesson: " + utils.escapeHtml(working.title)) + "</h3>" +
        '<button type="button" class="btn btn-ghost btn-icon" data-close>✕</button>' +
        "</div>" +
        '<div class="dialog-body">' +
        '<div style="display:grid;grid-template-columns:120px 1fr 110px;gap:10px;">' +
        '<div class="field-group"><label>Number</label><input id="le-num" class="input" value="' + utils.escapeHtml(working.number || "") + '"></div>' +
        '<div class="field-group"><label>Lesson Title</label><input id="le-title" class="input" value="' + utils.escapeHtml(working.title || "") + '" placeholder="Lesson title"></div>' +
        '<div class="field-group"><label>Duration</label><input id="le-dur" class="input" value="' + utils.escapeHtml(working.duration || "") + '"></div>' +
        "</div>" +
        '<div class="field-group"><label>Opening Hook</label>' +
        '<textarea id="le-hook" class="textarea" rows="3">' + utils.escapeHtml(working.hook || "") + "</textarea></div>" +
        '<div class="editor-row-head"><strong>Pedagogical Sections</strong>' +
        '<button type="button" class="btn btn-sm btn-soft" id="btn-add-sec">+ Add Section</button></div>' +
        secHtml +
        '<div class="editor-card">' +
        "<strong>Workbook Exercise</strong>" +
        '<div class="field-group"><label>Exercise Title</label>' +
        '<input id="le-ex-title" class="input" value="' + utils.escapeHtml(working.exercise.title || "") + '"></div>' +
        '<div class="field-group"><label>Exercise Prompt</label>' +
        '<textarea id="le-ex-prompt" class="textarea" rows="2">' + utils.escapeHtml(working.exercise.prompt || "") + "</textarea></div>" +
        '<div class="editor-row-head"><span class="field-label">Exercise Fields</span>' +
        '<button type="button" class="btn btn-xs btn-soft" id="btn-add-fld">+ Add Field</button></div>' +
        fieldsHtml +
        "</div>" +
        '<div class="field-group"><label>Key Takeaways (one per line)</label>' +
        '<textarea id="le-take" class="textarea" rows="3">' + utils.escapeHtml(working.keyTakeaways.join("\n")) + "</textarea></div>" +
        '<div class="editor-card">' +
        "<strong>Research &amp; Citations</strong>" +
        '<div id="le-cit-chips" style="display:flex;flex-wrap:wrap;gap:6px;">' + attachedChipsHtml + "</div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
        '<select id="le-ref-select" class="select" style="flex:1;min-width:220px;">' + refOptionsHtml + "</select>" +
        '<button type="button" class="btn btn-xs btn-soft" id="btn-attach-ref">+ Attach to Lesson</button>' +
        '<button type="button" class="btn btn-xs" id="btn-insert-ref">Insert at Cursor</button>' +
        "</div></div>" +
        "</div>" +
        '<div class="dialog-foot">' +
        '<button type="button" class="btn" data-close>Cancel</button>' +
        '<button type="button" class="btn btn-primary" id="btn-save-lesson">' + (isNew ? "Create Lesson" : "Save Lesson") + "</button>" +
        "</div>";

      bindDialogEvents();
    }

    function syncFromDom() {
      var numEl = dialog.querySelector("#le-num");
      if (numEl) working.number = numEl.value.trim();
      var titleEl = dialog.querySelector("#le-title");
      if (titleEl) working.title = titleEl.value.trim();
      var durEl = dialog.querySelector("#le-dur");
      if (durEl) working.duration = durEl.value.trim();
      var hookEl = dialog.querySelector("#le-hook");
      if (hookEl) working.hook = hookEl.value.trim();

      var secCards = dialog.querySelectorAll("[data-sec-idx]");
      for (var i = 0; i < secCards.length; i++) {
        var card = secCards[i];
        var idx = Number(card.getAttribute("data-sec-idx"));
        var sec = working.sections[idx];
        if (!sec) continue;
        sec.heading = card.querySelector('[data-sec-field="heading"]').value.trim();
        sec.type = card.querySelector('[data-sec-field="type"]').value;
        sec.paragraphs = card
          .querySelector('[data-sec-field="paragraphs"]')
          .value.split(/\n\s*\n/)
          .map(function (p) { return p.trim(); })
          .filter(Boolean);
        sec.bullets = card
          .querySelector('[data-sec-field="bullets"]')
          .value.split("\n")
          .map(function (b) { return b.trim(); })
          .filter(Boolean);
        sec.ordered = card
          .querySelector('[data-sec-field="ordered"]')
          .value.split("\n")
          .map(function (o) { return o.trim(); })
          .filter(Boolean);
        sec.steps = card
          .querySelector('[data-sec-field="steps"]')
          .value.split("\n")
          .map(function (line) {
            var trimmed = line.trim();
            if (!trimmed) return null;
            var parts = trimmed.split("::");
            if (parts.length > 1) {
              return { title: parts[0].trim(), detail: parts.slice(1).join("::").trim() };
            }
            return { title: trimmed, detail: "" };
          })
          .filter(Boolean);
        var cLabel = card.querySelector('[data-sec-field="calloutLabel"]').value.trim();
        var cText = card.querySelector('[data-sec-field="calloutText"]').value.trim();
        sec.callout = cText ? { label: cLabel || "Note", text: cText } : null;
      }

      var exTitle = dialog.querySelector("#le-ex-title");
      var exPrompt = dialog.querySelector("#le-ex-prompt");
      if (exTitle) working.exercise.title = exTitle.value.trim();
      if (exPrompt) working.exercise.prompt = exPrompt.value.trim();

      var fldCards = dialog.querySelectorAll("[data-fld-idx]");
      for (var j = 0; j < fldCards.length; j++) {
        var fCard = fldCards[j];
        var fIdx = Number(fCard.getAttribute("data-fld-idx"));
        var fld = working.exercise.fields[fIdx];
        if (!fld) continue;
        fld.label = fCard.querySelector('[data-fld-prop="label"]').value.trim();
        fld.type = fCard.querySelector('[data-fld-prop="type"]').value;
        var phEl = fCard.querySelector('[data-fld-prop="placeholder"]');
        if (phEl) fld.placeholder = phEl.value.trim();
        var itemsEl = fCard.querySelector('[data-fld-prop="items"]');
        if (itemsEl) {
          fld.items = itemsEl.value
            .split("\n")
            .map(function (x) { return x.trim(); })
            .filter(Boolean);
        }
      }

      var takeEl = dialog.querySelector("#le-take");
      if (takeEl) {
        working.keyTakeaways = takeEl.value
          .split("\n")
          .map(function (t) { return t.trim(); })
          .filter(Boolean);
      }
    }

    function bindDialogEvents() {
      dialog.querySelectorAll("[data-close]").forEach(function (btn) {
        btn.addEventListener("click", function () { dialog.close(); });
      });

      var addSecBtn = dialog.querySelector("#btn-add-sec");
      if (addSecBtn) {
        addSecBtn.addEventListener("click", function () {
          syncFromDom();
          working.sections.push({
            heading: "New Section",
            type: "core",
            paragraphs: [""],
            bullets: [],
            steps: [],
            callout: null
          });
          renderDialogBody();
        });
      }

      dialog.querySelectorAll("[data-sec-del]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          syncFromDom();
          working.sections.splice(Number(btn.getAttribute("data-sec-del")), 1);
          renderDialogBody();
        });
      });

      dialog.querySelectorAll("[data-sec-up]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          syncFromDom();
          var i = Number(btn.getAttribute("data-sec-up"));
          if (i > 0) {
            var tmp = working.sections[i - 1];
            working.sections[i - 1] = working.sections[i];
            working.sections[i] = tmp;
            renderDialogBody();
          }
        });
      });

      dialog.querySelectorAll("[data-sec-down]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          syncFromDom();
          var i = Number(btn.getAttribute("data-sec-down"));
          if (i < working.sections.length - 1) {
            var tmp = working.sections[i + 1];
            working.sections[i + 1] = working.sections[i];
            working.sections[i] = tmp;
            renderDialogBody();
          }
        });
      });

      var addFldBtn = dialog.querySelector("#btn-add-fld");
      if (addFldBtn) {
        addFldBtn.addEventListener("click", function () {
          syncFromDom();
          working.exercise.fields.push({
            id: uid("f"),
            label: "New Prompt",
            placeholder: "",
            type: "textarea",
            items: []
          });
          renderDialogBody();
        });
      }

      dialog.querySelectorAll("[data-fld-del]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          syncFromDom();
          working.exercise.fields.splice(Number(btn.getAttribute("data-fld-del")), 1);
          renderDialogBody();
        });
      });

      dialog.querySelectorAll('[data-fld-prop="type"]').forEach(function (sel) {
        sel.addEventListener("change", function () {
          syncFromDom();
          renderDialogBody();
        });
      });

      var saveBtn = dialog.querySelector("#btn-save-lesson");
      if (saveBtn) {
        saveBtn.addEventListener("click", function () {
          syncFromDom();
          if (!working.title) {
            working.title = "Untitled Custom Lesson";
          }
          var exHasContent = working.exercise.title || working.exercise.prompt || working.exercise.fields.length > 0;
          var exerciseToSave = exHasContent ? working.exercise : null;

          PowerTrio.Store.updateCustomizations(function (c) {
            if (isNew) {
              if (!Array.isArray(c.addedLessons[moduleId])) c.addedLessons[moduleId] = [];
              working.exercise = exerciseToSave;
              c.addedLessons[moduleId].push(working);
            } else {
              c.lessonEdits[working.id] = {
                number: working.number,
                title: working.title,
                duration: working.duration,
                hook: working.hook,
                sections: working.sections,
                exercise: exerciseToSave,
                keyTakeaways: working.keyTakeaways,
                citationIds: working.citationIds || []
              };
            }
          }, isNew ? "add-lesson" : "edit-lesson");

          dialog.close();
          utils.showToast(isNew ? "Custom lesson created" : "Lesson saved");
          if (isNew) PowerTrio.Store.navigate("#lesson/" + working.id);
        });
      }

      dialog.querySelectorAll("textarea, input.input").forEach(function (el) {
        el.addEventListener("focus", function () {
          lastFocusedField = el;
        });
      });

      var attachRefBtn = dialog.querySelector("#btn-attach-ref");
      if (attachRefBtn) {
        attachRefBtn.addEventListener("click", function () {
          syncFromDom();
          var sel = dialog.querySelector("#le-ref-select");
          if (!sel || !sel.value) return;
          var norm = utils.normalizeRefId(sel.value);
          if (working.citationIds.indexOf(norm) === -1) {
            working.citationIds.push(norm);
          }
          renderDialogBody();
        });
      }

      var insertRefBtn = dialog.querySelector("#btn-insert-ref");
      if (insertRefBtn) {
        insertRefBtn.addEventListener("click", function () {
          var sel = dialog.querySelector("#le-ref-select");
          if (!sel || !sel.value) return;
          var norm = utils.normalizeRefId(sel.value);
          var token = " [[" + norm + "]]";
          var targetEl = (lastFocusedField && dialog.contains(lastFocusedField))
            ? lastFocusedField
            : dialog.querySelector('[data-sec-field="paragraphs"]');
          if (targetEl && typeof targetEl.value === "string") {
            var start = typeof targetEl.selectionStart === "number" ? targetEl.selectionStart : targetEl.value.length;
            var end = typeof targetEl.selectionEnd === "number" ? targetEl.selectionEnd : targetEl.value.length;
            targetEl.value = targetEl.value.slice(0, start) + token + targetEl.value.slice(end);
            targetEl.focus();
            if (typeof targetEl.setSelectionRange === "function") {
              targetEl.setSelectionRange(start + token.length, start + token.length);
            }
          }
          if (working.citationIds.indexOf(norm) === -1) {
            working.citationIds.push(norm);
            var chipsEl = dialog.querySelector("#le-cit-chips");
            if (chipsEl) {
              var refMapNow = utils.getReferencesMap();
              chipsEl.innerHTML = working.citationIds.map(function (cid) {
                var n = utils.normalizeRefId(cid);
                var r = refMapNow[n];
                var lbl = r && r.shortCite ? r.shortCite : n;
                return '<span class="status-pill" style="gap:6px;">' +
                  utils.escapeHtml(lbl) +
                  ' <button type="button" class="btn btn-xs btn-ghost" style="padding:0 3px;line-height:1;" data-cit-remove="' + utils.escapeHtml(n) + '" aria-label="Remove citation">×</button></span>';
              }).join(" ");
              chipsEl.querySelectorAll("[data-cit-remove]").forEach(function (btn) {
                btn.addEventListener("click", function () {
                  syncFromDom();
                  var t = btn.getAttribute("data-cit-remove");
                  working.citationIds = working.citationIds.filter(function (cid) {
                    return utils.normalizeRefId(cid) !== t;
                  });
                  renderDialogBody();
                });
              });
            }
          }
          utils.showToast("Citation inserted");
        });
      }

      dialog.querySelectorAll("[data-cit-remove]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          syncFromDom();
          var target = btn.getAttribute("data-cit-remove");
          working.citationIds = working.citationIds.filter(function (cid) {
            return utils.normalizeRefId(cid) !== target;
          });
          renderDialogBody();
        });
      });
    }

    renderDialogBody();
    dialog.showModal();
  }

  /* ---------- Reordering, Duplicating, Archiving, Resetting ---------- */
  function moveModule(courseId, moduleId, direction) {
    var course = findCourseInMerged(courseId);
    if (!course) return;
    var showArchived = Boolean(PowerTrio.Store.getState().showArchived);
    var ids = course.modules.map(function (m) { return m.id; });
    var idx = ids.indexOf(moduleId);
    if (idx === -1) return;
    var target = idx + direction;
    while (target >= 0 && target < course.modules.length && course.modules[target].isArchived && !showArchived) {
      target += direction;
    }
    if (target < 0 || target >= ids.length) return;
    var tmp = ids[target];
    ids[target] = ids[idx];
    ids[idx] = tmp;

    PowerTrio.Store.updateCustomizations(function (c) {
      c.moduleOrder[courseId] = ids;
    }, "reorder-module");
  }

  function moveLesson(moduleId, lessonId, direction) {
    var found = findModuleInMerged(moduleId);
    if (!found) return;
    var showArchived = Boolean(PowerTrio.Store.getState().showArchived);
    var lessons = found.module.lessons;
    var ids = lessons.map(function (l) { return l.id; });
    var idx = ids.indexOf(lessonId);
    if (idx === -1) return;
    var target = idx + direction;
    while (target >= 0 && target < lessons.length && lessons[target].isArchived && !showArchived) {
      target += direction;
    }
    if (target < 0 || target >= ids.length) return;
    var tmp = ids[target];
    ids[target] = ids[idx];
    ids[idx] = tmp;

    PowerTrio.Store.updateCustomizations(function (c) {
      c.lessonOrder[moduleId] = ids;
    }, "reorder-lesson");
  }

  function duplicateLesson(lessonId) {
    var found = PowerTrio.Utils.findLessonById(lessonId, { includeArchived: true });
    if (!found) return;
    var clone = PowerTrio.Utils.deepClone(found.lesson);
    clone.id = uid("lesson-copy");
    clone.title = clone.title + " (Copy)";
    clone.isCustom = true;
    delete clone.isArchived;
    delete clone.isEdited;

    var moduleId = found.module.id;
    var currentIds = found.module.lessons.map(function (l) { return l.id; });
    var insertAt = currentIds.indexOf(lessonId);
    currentIds.splice(insertAt + 1, 0, clone.id);

    PowerTrio.Store.updateCustomizations(function (c) {
      if (!Array.isArray(c.addedLessons[moduleId])) c.addedLessons[moduleId] = [];
      c.addedLessons[moduleId].push(clone);
      c.lessonOrder[moduleId] = currentIds;
    }, "duplicate-lesson");

    PowerTrio.Utils.showToast("Lesson duplicated");
    PowerTrio.Store.navigate("#lesson/" + clone.id);
  }

  function toggleArchiveLesson(lessonId, archiveBool) {
    PowerTrio.Store.updateCustomizations(function (c) {
      if (archiveBool) {
        c.hiddenLessons[lessonId] = true;
      } else {
        delete c.hiddenLessons[lessonId];
      }
    }, "archive-lesson");
    PowerTrio.Utils.showToast(archiveBool ? "Lesson archived (toggle 'Show Archived' to restore)" : "Lesson restored");
  }

  function toggleArchiveModule(moduleId, archiveBool) {
    PowerTrio.Store.updateCustomizations(function (c) {
      if (archiveBool) {
        c.hiddenModules[moduleId] = true;
      } else {
        delete c.hiddenModules[moduleId];
      }
    }, "archive-module");
    PowerTrio.Utils.showToast(archiveBool ? "Module archived" : "Module restored");
  }

  function resetSingleLesson(lessonId) {
    confirmAction(
      "Reset Lesson to Original",
      "Revert all custom edits to this lesson back to the original curriculum? Your personal notes and exercise entries will be preserved.",
      "Reset Lesson",
      true,
      function () {
        PowerTrio.Store.updateCustomizations(function (c) {
          delete c.lessonEdits[lessonId];
          delete c.hiddenLessons[lessonId];
        }, "reset-lesson");
        PowerTrio.Utils.showToast("Lesson restored to original");
      }
    );
  }

  function deleteCustomLesson(lessonId) {
    var found = PowerTrio.Utils.findLessonById(lessonId, { includeArchived: true });
    if (!found || !found.lesson.isCustom) return;
    var moduleId = found.module.id;
    confirmAction(
      "Delete Custom Lesson",
      'Permanently delete "' + found.lesson.title + '"? This cannot be undone.',
      "Delete Lesson",
      true,
      function () {
        PowerTrio.Store.updateCustomizations(function (c) {
          if (Array.isArray(c.addedLessons[moduleId])) {
            c.addedLessons[moduleId] = c.addedLessons[moduleId].filter(function (l) {
              return l.id !== lessonId;
            });
          }
          if (Array.isArray(c.lessonOrder[moduleId])) {
            c.lessonOrder[moduleId] = c.lessonOrder[moduleId].filter(function (id) {
              return id !== lessonId;
            });
          }
          delete c.hiddenLessons[lessonId];
          delete c.lessonEdits[lessonId];
        }, "delete-lesson");
        PowerTrio.Utils.showToast("Custom lesson deleted");
        if (window.location.hash.indexOf("#lesson/" + encodeURIComponent(lessonId)) === 0 ||
            window.location.hash === "#lesson/" + lessonId) {
          PowerTrio.Store.navigate("#overview");
        }
      }
    );
  }

  function deleteCustomModule(moduleId) {
    var found = findModuleInMerged(moduleId);
    if (!found || !found.module.isCustom) return;
    var courseId = found.course.id;
    confirmAction(
      "Delete Custom Module",
      'Permanently delete custom module "' + found.module.title + '" and any lessons inside it? This cannot be undone.',
      "Delete Module",
      true,
      function () {
        PowerTrio.Store.updateCustomizations(function (c) {
          if (Array.isArray(c.addedModules[courseId])) {
            c.addedModules[courseId] = c.addedModules[courseId].filter(function (m) {
              return m.id !== moduleId;
            });
          }
          if (Array.isArray(c.moduleOrder[courseId])) {
            c.moduleOrder[courseId] = c.moduleOrder[courseId].filter(function (id) {
              return id !== moduleId;
            });
          }
          delete c.hiddenModules[moduleId];
          delete c.moduleEdits[moduleId];
          delete c.addedLessons[moduleId];
          delete c.lessonOrder[moduleId];
        }, "delete-module");
        PowerTrio.Utils.showToast("Custom module deleted");
      }
    );
  }

  function resetAllCurriculum() {
    confirmAction(
      "Reset Entire Curriculum",
      "Reset all customized course/module/lesson text, ordering, custom additions, and archived items back to the original PhD Power Trio curriculum? Your lesson completions, exercise answers, personal notes, and Portal tool data will remain intact.",
      "Reset Curriculum",
      true,
      function () {
        PowerTrio.Store.resetAllCustomizations();
        PowerTrio.Utils.showToast("Curriculum reset to original");
      }
    );
  }

  function countArchivedItems() {
    var st = PowerTrio.Store.getState();
    var c = st.customizations || {};
    return (
      Object.keys(c.hiddenLessons || {}).length +
      Object.keys(c.hiddenModules || {}).length
    );
  }

  PowerTrio.Customizer = {
    openCourseEditor: openCourseEditor,
    openModuleEditor: openModuleEditor,
    openLessonEditor: openLessonEditor,
    moveModule: moveModule,
    moveLesson: moveLesson,
    duplicateLesson: duplicateLesson,
    toggleArchiveLesson: toggleArchiveLesson,
    toggleArchiveModule: toggleArchiveModule,
    deleteCustomLesson: deleteCustomLesson,
    deleteCustomModule: deleteCustomModule,
    resetSingleLesson: resetSingleLesson,
    resetAllCurriculum: resetAllCurriculum,
    confirmAction: confirmAction,
    countArchivedItems: countArchivedItems
  };
})();
