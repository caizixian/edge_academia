/* ==========================================================================
   The PhD Power Trio — Persistent State Store & Utilities (js/state.js)
   Must load AFTER data/*.js and BEFORE search.js, customizer.js, tools.js, app.js
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "powertrio_v1";
  var PowerTrio = (window.PowerTrio = window.PowerTrio || {});
  PowerTrio.DATA = PowerTrio.DATA || { meta: null, courses: [], references: [] };

  function deepClone(obj) {
    if (obj === null || typeof obj !== "object") return obj;
    if (typeof structuredClone === "function") {
      try {
        return structuredClone(obj);
      } catch (_err) {
        // Fallback below
      }
    }
    return JSON.parse(JSON.stringify(obj));
  }

  var VALID_THEMES = ["light", "paper", "dark"];
  var VALID_FONT_PRESETS = ["equity", "valkyrie", "heliotrope", "century"];
  var VALID_FONT_SIZES = ["compact", "default", "large"];

  var DEFAULT_STATE = {
    version: 1,
    updatedAt: 0,
    theme: "paper",
    fontPreset: "equity",
    fontSize: "default",
    lastVisitedLessonId: null,
    sidebarCollapsed: false,
    customizeMode: false,
    showArchived: false,
    completedLessons: {},
    exerciseAnswers: {},
    personalNotes: {},
    workbookChecks: {},
    customizations: {
      courseEdits: {},
      moduleEdits: {},
      lessonEdits: {},
      hiddenLessons: {},
      hiddenModules: {},
      addedModules: {},
      addedLessons: {},
      moduleOrder: {},
      lessonOrder: {}
    },
    tools: {}
  };

  function createDefaultState() {
    return deepClone(DEFAULT_STATE);
  }

  function normalizeState(raw) {
    var base = createDefaultState();
    if (!raw || typeof raw !== "object") return base;

    base.theme = VALID_THEMES.indexOf(raw.theme) !== -1 ? raw.theme : base.theme;
    base.updatedAt = (typeof raw.updatedAt === "number" && isFinite(raw.updatedAt) && raw.updatedAt > 0)
      ? Math.floor(raw.updatedAt)
      : 0;
    base.fontPreset = VALID_FONT_PRESETS.indexOf(raw.fontPreset) !== -1 ? raw.fontPreset : base.fontPreset;
    base.fontSize = VALID_FONT_SIZES.indexOf(raw.fontSize) !== -1 ? raw.fontSize : base.fontSize;
    base.lastVisitedLessonId = (typeof raw.lastVisitedLessonId === "string" && raw.lastVisitedLessonId.trim() !== "")
      ? raw.lastVisitedLessonId.trim()
      : null;
    base.sidebarCollapsed = Boolean(raw.sidebarCollapsed);
    base.customizeMode = Boolean(raw.customizeMode);
    base.showArchived = Boolean(raw.showArchived);
    base.completedLessons = raw.completedLessons && typeof raw.completedLessons === "object" ? raw.completedLessons : {};
    base.exerciseAnswers = raw.exerciseAnswers && typeof raw.exerciseAnswers === "object" ? raw.exerciseAnswers : {};
    base.personalNotes = raw.personalNotes && typeof raw.personalNotes === "object" ? raw.personalNotes : {};
    base.workbookChecks = raw.workbookChecks && typeof raw.workbookChecks === "object" ? raw.workbookChecks : {};
    base.tools = raw.tools && typeof raw.tools === "object" ? raw.tools : {};

    if (raw.customizations && typeof raw.customizations === "object") {
      var c = raw.customizations;
      base.customizations = {
        courseEdits: c.courseEdits && typeof c.courseEdits === "object" ? c.courseEdits : {},
        moduleEdits: c.moduleEdits && typeof c.moduleEdits === "object" ? c.moduleEdits : {},
        lessonEdits: c.lessonEdits && typeof c.lessonEdits === "object" ? c.lessonEdits : {},
        hiddenLessons: c.hiddenLessons && typeof c.hiddenLessons === "object" ? c.hiddenLessons : {},
        hiddenModules: c.hiddenModules && typeof c.hiddenModules === "object" ? c.hiddenModules : {},
        addedModules: c.addedModules && typeof c.addedModules === "object" ? c.addedModules : {},
        addedLessons: c.addedLessons && typeof c.addedLessons === "object" ? c.addedLessons : {},
        moduleOrder: c.moduleOrder && typeof c.moduleOrder === "object" ? c.moduleOrder : {},
        lessonOrder: c.lessonOrder && typeof c.lessonOrder === "object" ? c.lessonOrder : {}
      };
    }
    return base;
  }

  function mergeWithDefaults(raw) {
    return normalizeState(raw);
  }

  function loadState() {
    try {
      var rawStr = window.localStorage.getItem(STORAGE_KEY);
      if (!rawStr) return createDefaultState();
      return normalizeState(JSON.parse(rawStr));
    } catch (_err) {
      return createDefaultState();
    }
  }

  var hadLocalStorageOnBoot = false;
  try {
    hadLocalStorageOnBoot = Boolean(window.localStorage.getItem(STORAGE_KEY));
  } catch (_err) {
    hadLocalStorageOnBoot = false;
  }

  var state = loadState();
  var referenceOpener = null;
  var renderListeners = [];

  var canUseServer = Boolean(
    typeof window.location === "object" &&
    (window.location.protocol === "http:" || window.location.protocol === "https:") &&
    typeof window.fetch === "function"
  );
  var serverAvailable = canUseServer ? null : false;
  var syncStatus = "local";
  var pushTimer = null;
  var pushInFlight = false;
  var pendingPushAfterFlight = false;
  var pendingForceAfterFlight = false;
  var SERVER_DEBOUNCE_MS = 450;

  function setSyncStatus(next) {
    if (syncStatus === next) return;
    syncStatus = next;
    try {
      window.dispatchEvent(new CustomEvent("powertrio:sync-status", { detail: { status: next } }));
    } catch (_err) {
      // Ignore in minimal environments
    }
  }

  function writeLocalStorage() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("PowerTrio: Failed to persist state to localStorage.", err);
    }
  }

  function notifyRenderListeners(reason) {
    for (var i = 0; i < renderListeners.length; i++) {
      try {
        renderListeners[i](reason, state);
      } catch (err) {
        console.error("PowerTrio listener error:", err);
      }
    }
    window.dispatchEvent(new CustomEvent("powertrio:state-changed", { detail: { reason: reason } }));
  }

  function adoptServerState(serverRaw) {
    state = normalizeState(serverRaw);
    saveState({ fromServer: true });
    applyAppearance(state);
    notifyRenderListeners("server-sync");
  }

  function pushStateToServer(force) {
    if (!canUseServer || serverAvailable !== true) return;
    if (pushInFlight) {
      pendingPushAfterFlight = true;
      pendingForceAfterFlight = pendingForceAfterFlight || Boolean(force);
      return;
    }
    pushInFlight = true;
    setSyncStatus("saving");
    var url = force ? "/api/state?force=1" : "/api/state";
    var bodyStr = JSON.stringify(state);

    window.fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: bodyStr,
      cache: "no-store"
    })
      .then(function (res) {
        var ctype = (res.headers && typeof res.headers.get === "function" ? res.headers.get("Content-Type") : "") || "";
        var isJson = ctype.toLowerCase().indexOf("application/json") !== -1;
        if (res.status === 409 && isJson) {
          return res.json().then(function (body) {
            if (body && body.state) {
              adoptServerState(body.state);
            }
            setSyncStatus("synced");
          });
        }
        if (!res.ok) {
          throw new Error("Server returned HTTP " + res.status);
        }
        setSyncStatus("synced");
      })
      .catch(function () {
        if (serverAvailable === true) setSyncStatus("offline");
      })
      .then(function () {
        pushInFlight = false;
        if (pendingPushAfterFlight) {
          var nextForce = pendingForceAfterFlight;
          pendingPushAfterFlight = false;
          pendingForceAfterFlight = false;
          scheduleServerPush(true, nextForce);
        }
      });
  }

  function scheduleServerPush(immediate, force) {
    if (!canUseServer || serverAvailable !== true) return;
    if (pushTimer) {
      window.clearTimeout(pushTimer);
      pushTimer = null;
    }
    if (immediate) {
      pushStateToServer(Boolean(force));
      return;
    }
    setSyncStatus("saving");
    pushTimer = window.setTimeout(function () {
      pushTimer = null;
      pushStateToServer(Boolean(force));
    }, SERVER_DEBOUNCE_MS);
  }

  function hydrateFromServer() {
    if (!canUseServer) return;
    window.fetch("/api/state", { cache: "no-store" })
      .then(function (res) {
        var ctype = (res.headers && typeof res.headers.get === "function" ? res.headers.get("Content-Type") : "") || "";
        var isJson = ctype.toLowerCase().indexOf("application/json") !== -1;

        if (!isJson || res.status === 405 || res.status === 501) {
          serverAvailable = false;
          setSyncStatus("local");
          return;
        }

        if (res.status === 404) {
          serverAvailable = true;
          if (hadLocalStorageOnBoot || (state.updatedAt && state.updatedAt > 0)) {
            pushStateToServer(false);
          } else {
            setSyncStatus("synced");
          }
          return;
        }

        if (!res.ok) {
          throw new Error("Unexpected HTTP " + res.status);
        }

        return res.json().then(function (json) {
          serverAvailable = true;
          var serverState = normalizeState(json);
          var localTs = state.updatedAt || 0;
          if (!hadLocalStorageOnBoot || serverState.updatedAt > localTs) {
            adoptServerState(serverState);
            setSyncStatus("synced");
          } else if (localTs > serverState.updatedAt) {
            pushStateToServer(false);
          } else {
            setSyncStatus("synced");
          }
        });
      })
      .catch(function () {
        if (serverAvailable === true) {
          setSyncStatus("offline");
        } else {
          serverAvailable = false;
          setSyncStatus("local");
        }
      });
  }

  function saveState(options) {
    var fromServer = Boolean(options && options.fromServer);
    if (!fromServer) {
      state.updatedAt = Date.now();
    }
    writeLocalStorage();
    if (!fromServer && serverAvailable === true) {
      scheduleServerPush(Boolean(options && options.immediate), Boolean(options && options.force));
    }
  }

  function emitChange(reason, saveOptions) {
    saveState(saveOptions);
    notifyRenderListeners(reason);
  }

  if (canUseServer) {
    hydrateFromServer();
    if (document && typeof document.addEventListener === "function") {
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible" && serverAvailable === true && !pushTimer && !pushInFlight) {
          hydrateFromServer();
        }
      });
    }
    if (typeof window.addEventListener === "function") {
      window.addEventListener("pagehide", function () {
        if (serverAvailable === true && pushTimer) {
          window.clearTimeout(pushTimer);
          pushTimer = null;
          try {
            window.fetch("/api/state", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(state),
              keepalive: true
            });
          } catch (_err) {
            // Best-effort flush on tab unload
          }
        }
      });
    }
  }

  function applyTheme(themeName) {
    var valid = VALID_THEMES.indexOf(themeName) !== -1 ? themeName : "paper";
    document.documentElement.dataset.theme = valid;
    return valid;
  }

  function applyFontPreset(preset) {
    var valid = VALID_FONT_PRESETS.indexOf(preset) !== -1 ? preset : "equity";
    document.documentElement.dataset.fontPreset = valid;
    return valid;
  }

  function applyFontSize(size) {
    var valid = VALID_FONT_SIZES.indexOf(size) !== -1 ? size : "default";
    document.documentElement.dataset.fontSize = valid;
    return valid;
  }

  function applyAppearance(s) {
    applyTheme(s.theme);
    applyFontPreset(s.fontPreset);
    applyFontSize(s.fontSize);
  }

  applyAppearance(state);

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeRefId(slugOrId) {
    var s = String(slugOrId || "").trim();
    if (!s) return "";
    if (s.indexOf("ref:ref:") === 0) return s.slice(4);
    if (s.indexOf("ref:") === 0) return s;
    return "ref:" + s;
  }

  function getReferencesMap() {
    var map = {};
    var refs = (PowerTrio.DATA && Array.isArray(PowerTrio.DATA.references)) ? PowerTrio.DATA.references : [];
    for (var i = 0; i < refs.length; i++) {
      if (refs[i] && refs[i].id) {
        map[refs[i].id] = refs[i];
      }
    }
    return map;
  }

  function formatInlineText(str) {
    if (!str) return "";
    var escaped = escapeHtml(str);
    var refMap = getReferencesMap();

    // Parse inline code first so formatting inside code isn't altered
    var codeTokens = [];
    escaped = escaped.replace(/`([^`]+)`/g, function (_m, inner) {
      var idx = codeTokens.length;
      codeTokens.push('<code class="inline-code">' + inner + "</code>");
      return "\u0000CODE" + idx + "\u0000";
    });

    // Bold **text** (supports nested *italic* spans inside bold)
    escaped = escaped.replace(/\*\*((?:(?!\*\*).)+?)\*\*/g, "<strong>$1</strong>");
    // Italic *text*
    escaped = escaped.replace(/(^|[;\s(>\[—–-])\*([^*\n]+?)\*/g, "$1<em>$2</em>");

    // Reference pills [[ref:slug]] or [[slug]], keeping immediate trailing punctuation attached
    escaped = escaped.replace(/(\s?)\[\[(?:ref:)?([a-zA-Z0-9_-]+)\]\]([.,;:!?)\]]*)/g, function (_m, leadSpace, slug, punct) {
      var refId = normalizeRefId(slug);
      var ref = refMap[refId];
      var label = ref && ref.shortCite ? ref.shortCite : slug;
      var title = ref ? (ref.title + " (" + ref.year + ")") : ("Open reference " + refId);
      var btn =
        '<button type="button" class="cite-pill" data-ref="' +
        escapeHtml(refId) +
        '" title="' +
        escapeHtml(title) +
        '">' +
        escapeHtml(label) +
        "</button>";
      if (punct) {
        return leadSpace + '<span class="cite-wrap">' + btn + punct + "</span>";
      }
      return leadSpace + btn;
    });

    // Restore code tokens
    escaped = escaped.replace(/\u0000CODE(\d+)\u0000/g, function (_m, idx) {
      return codeTokens[Number(idx)] || "";
    });

    return escaped;
  }

  function stripFormatting(str) {
    if (!str) return "";
    var refMap = getReferencesMap();
    return String(str)
      .replace(/\[\[(?:ref:)?([a-zA-Z0-9_-]+)\]\]/g, function (_m, slug) {
        var ref = refMap[normalizeRefId(slug)];
        return ref && ref.shortCite ? "(" + ref.shortCite + ")" : "(" + slug + ")";
      })
      .replace(/\*\*((?:(?!\*\*).)+?)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1");
  }

  function parseProtocolStep(title, fallbackNum) {
    var raw = String(title || "").trim();
    var m = raw.match(/^(?:Step\s+)?(\d+)\s*[.):—–-]\s+(.+)$/i);
    if (m) {
      return { num: parseInt(m[1], 10), title: m[2].trim() };
    }
    var mLetter = raw.match(/^Step\s+[A-Z]\s*[.):—–-]\s+(.+)$/i);
    if (mLetter) {
      return { num: fallbackNum, title: mLetter[1].trim() };
    }
    return { num: fallbackNum, title: raw };
  }

  function formatMarkdownCitations(str) {
    if (!str) return "";
    var refMap = getReferencesMap();
    return String(str).replace(/\[\[(?:ref:)?([a-zA-Z0-9_-]+)\]\]/g, function (_m, slug) {
      var ref = refMap[normalizeRefId(slug)];
      return ref && ref.shortCite ? "(" + ref.shortCite + ")" : "(" + slug + ")";
    });
  }

  function applyOrderList(items, orderIds) {
    if (!Array.isArray(orderIds) || orderIds.length === 0) return items;
    var byId = {};
    for (var i = 0; i < items.length; i++) {
      byId[items[i].id] = items[i];
    }
    var ordered = [];
    var seen = {};
    for (var j = 0; j < orderIds.length; j++) {
      var id = orderIds[j];
      if (byId[id] && !seen[id]) {
        ordered.push(byId[id]);
        seen[id] = true;
      }
    }
    for (var k = 0; k < items.length; k++) {
      if (!seen[items[k].id]) {
        ordered.push(items[k]);
      }
    }
    return ordered;
  }

  /* ---------- Store API (canonical contract) ---------- */
  var Store = {
    STORAGE_KEY: STORAGE_KEY,

    getState: function () {
      return deepClone(state);
    },

    getSyncStatus: function () {
      return syncStatus;
    },

    getToolData: function (toolId, defaultValue) {
      if (state.tools && Object.prototype.hasOwnProperty.call(state.tools, toolId)) {
        return deepClone(state.tools[toolId]);
      }
      return deepClone(defaultValue);
    },

    setToolData: function (toolId, value) {
      if (!state.tools || typeof state.tools !== "object") {
        state.tools = {};
      }
      state.tools[toolId] = deepClone(value);
      saveState();
      window.dispatchEvent(
        new CustomEvent("powertrio:tool-updated", { detail: { toolId: toolId } })
      );
    },

    navigate: function (hash) {
      var target = String(hash || "#overview");
      if (target.charAt(0) !== "#") target = "#" + target;
      if (window.location.hash === target) {
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      } else {
        window.location.hash = target;
      }
    },

    openReference: function (refId) {
      var normalized = normalizeRefId(refId);
      if (typeof referenceOpener === "function") {
        referenceOpener(normalized);
      } else {
        window.dispatchEvent(
          new CustomEvent("powertrio:open-reference", { detail: { refId: normalized } })
        );
      }
    },

    registerReferenceOpener: function (fn) {
      referenceOpener = fn;
    },

    onStateChange: function (fn) {
      if (typeof fn === "function") renderListeners.push(fn);
    },

    getMergedCurriculum: function (options) {
      var opts = options || {};
      var includeArchived = Boolean(opts.includeArchived);
      var rawCourses = (PowerTrio.DATA && Array.isArray(PowerTrio.DATA.courses))
        ? deepClone(PowerTrio.DATA.courses)
        : [];
      rawCourses.sort(function (a, b) {
        return (a.order || 0) - (b.order || 0);
      });

      var cust = state.customizations || {};
      var courseEdits = cust.courseEdits || {};
      var moduleEdits = cust.moduleEdits || {};
      var lessonEdits = cust.lessonEdits || {};
      var hiddenLessons = cust.hiddenLessons || {};
      var hiddenModules = cust.hiddenModules || {};
      var addedModules = cust.addedModules || {};
      var addedLessons = cust.addedLessons || {};
      var moduleOrder = cust.moduleOrder || {};
      var lessonOrder = cust.lessonOrder || {};

      var mergedCourses = [];
      for (var i = 0; i < rawCourses.length; i++) {
        var course = rawCourses[i];
        var cEdit = courseEdits[course.id];
        if (cEdit) {
          if (cEdit.title !== undefined) course.title = cEdit.title;
          if (cEdit.subtitle !== undefined) course.subtitle = cEdit.subtitle;
          if (cEdit.epigraph !== undefined) course.epigraph = cEdit.epigraph;
          if (cEdit.durationLabel !== undefined) course.durationLabel = cEdit.durationLabel;
          if (cEdit.overview !== undefined) course.overview = cEdit.overview;
          if (Array.isArray(cEdit.keyOutcomes)) course.keyOutcomes = deepClone(cEdit.keyOutcomes);
          course.isEdited = true;
        }

        var baseModules = Array.isArray(course.modules) ? course.modules : [];
        var extraModules = Array.isArray(addedModules[course.id])
          ? deepClone(addedModules[course.id])
          : [];
        var allModules = baseModules.concat(extraModules);
        allModules = applyOrderList(allModules, moduleOrder[course.id]);

        var finalModules = [];
        for (var m = 0; m < allModules.length; m++) {
          var mod = allModules[m];
          var isModArchived = Boolean(hiddenModules[mod.id]);
          if (isModArchived && !includeArchived) continue;
          mod.isArchived = isModArchived;

          var mEdit = moduleEdits[mod.id];
          if (mEdit) {
            if (mEdit.number !== undefined) mod.number = mEdit.number;
            if (mEdit.title !== undefined) mod.title = mEdit.title;
            if (mEdit.summary !== undefined) mod.summary = mEdit.summary;
            mod.isEdited = true;
          }

          var baseLessons = Array.isArray(mod.lessons) ? mod.lessons : [];
          var extraLessons = Array.isArray(addedLessons[mod.id])
            ? deepClone(addedLessons[mod.id])
            : [];
          var allLessons = baseLessons.concat(extraLessons);
          allLessons = applyOrderList(allLessons, lessonOrder[mod.id]);

          var finalLessons = [];
          for (var l = 0; l < allLessons.length; l++) {
            var lesson = allLessons[l];
            var isLessonArchived = Boolean(hiddenLessons[lesson.id]);
            if (isLessonArchived && !includeArchived) continue;
            lesson.isArchived = isLessonArchived;

            var lEdit = lessonEdits[lesson.id];
            if (lEdit) {
              if (lEdit.number !== undefined) lesson.number = lEdit.number;
              if (lEdit.title !== undefined) lesson.title = lEdit.title;
              if (lEdit.duration !== undefined) lesson.duration = lEdit.duration;
              if (lEdit.hook !== undefined) lesson.hook = lEdit.hook;
              if (Array.isArray(lEdit.sections)) lesson.sections = deepClone(lEdit.sections);
              if (lEdit.exercise !== undefined) lesson.exercise = deepClone(lEdit.exercise);
              if (Array.isArray(lEdit.keyTakeaways)) lesson.keyTakeaways = deepClone(lEdit.keyTakeaways);
              if (Array.isArray(lEdit.citationIds)) lesson.citationIds = deepClone(lEdit.citationIds);
              lesson.isEdited = true;
            }
            finalLessons.push(lesson);
          }

          mod.lessons = finalLessons;
          finalModules.push(mod);
        }

        course.modules = finalModules;
        mergedCourses.push(course);
      }

      return mergedCourses;
    },

    /* ---------- State Mutators ---------- */
    setTheme: function (themeName) {
      state.theme = applyTheme(themeName);
      emitChange("theme");
    },

    setFontPreset: function (preset) {
      state.fontPreset = applyFontPreset(preset);
      emitChange("fontPreset");
      return state.fontPreset;
    },

    setFontSize: function (size) {
      state.fontSize = applyFontSize(size);
      emitChange("fontSize");
      return state.fontSize;
    },

    setLastLesson: function (id) {
      var next = (typeof id === "string" && id.trim() !== "") ? id.trim() : null;
      if (state.lastVisitedLessonId === next) return next;
      state.lastVisitedLessonId = next;
      saveState();
      return next;
    },

    getLastLesson: function () {
      return state.lastVisitedLessonId || null;
    },

    toggleSidebarCollapsed: function () {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      emitChange("sidebar");
    },

    setCustomizeMode: function (enabled) {
      state.customizeMode = Boolean(enabled);
      emitChange("customizeMode");
    },

    setShowArchived: function (enabled) {
      state.showArchived = Boolean(enabled);
      emitChange("showArchived");
    },

    toggleLessonComplete: function (lessonId, forceValue) {
      var next = typeof forceValue === "boolean" ? forceValue : !state.completedLessons[lessonId];
      if (next) {
        state.completedLessons[lessonId] = true;
      } else {
        delete state.completedLessons[lessonId];
      }
      emitChange("completion");
      return next;
    },

    setExerciseAnswer: function (lessonId, fieldId, value) {
      if (!state.exerciseAnswers[lessonId]) state.exerciseAnswers[lessonId] = {};
      state.exerciseAnswers[lessonId][fieldId] = value;
      saveState();
    },

    setPersonalNote: function (lessonId, noteText) {
      if (noteText && noteText.trim() !== "") {
        state.personalNotes[lessonId] = noteText;
      } else {
        delete state.personalNotes[lessonId];
      }
      saveState();
    },

    toggleWorkbookCheck: function (wbId, forceValue) {
      var next = typeof forceValue === "boolean" ? forceValue : !state.workbookChecks[wbId];
      if (next) {
        state.workbookChecks[wbId] = true;
      } else {
        delete state.workbookChecks[wbId];
      }
      emitChange("workbook");
      return next;
    },

    updateCustomizations: function (mutatorFn, reason) {
      mutatorFn(state.customizations);
      emitChange(reason || "customizations");
    },

    resetAllCustomizations: function () {
      state.customizations = createDefaultState().customizations;
      emitChange("reset-customizations");
    },

    replaceState: function (importedState) {
      state = normalizeState(importedState);
      applyAppearance(state);
      emitChange("import", { immediate: true, force: true });
    },

    toolHasData: function (toolId) {
      var d = state.tools && state.tools[toolId];
      if (!d || typeof d !== "object") return false;
      if (toolId === "power-audit") return Boolean(d.history && d.history.length > 0);
      if (toolId === "launchpad") return Boolean(d.activeSprint || (d.weeklyPlans && d.weeklyPlans.length) || (d.dailyWoops && d.dailyWoops.length) || (d.monthlyReflections && d.monthlyReflections.length));
      if (toolId === "focus-radar") return Boolean((d.assessments && d.assessments.length > 0) || (d.selfAssessments && d.selfAssessments.length > 0));
      if (toolId === "gains-journal") return Boolean(d.entries && Object.keys(d.entries).length > 0);
      if (toolId === "golden-behaviors") return Boolean(Array.isArray(d.habits) && d.habits.length > 0);
      if (toolId === "identity-rewrite") return Boolean(Array.isArray(d.statements) && d.statements.length > 0);
      if (toolId === "mindflip") return Boolean((d.personalCards && d.personalCards.length > 0) || (d.cardMeta && Object.keys(d.cardMeta).length > 0));
      if (toolId === "imposter-reset") return Boolean(d.history && d.history.length > 0);
      if (toolId === "www-tracker") {
        var hasDays = Boolean(d.www && d.www.days && Object.keys(d.www.days).some(function (k) {
          var row = d.www.days[k];
          return row && (row.walk || row.work || row.win);
        }));
        return Boolean((d.www && (d.www.resultGoal || hasDays)) || (d.planner && d.planner.northStar) || (d.archive && d.archive.length > 0));
      }
      return false;
    }
  };

  /* ---------- Higher-Level Curriculum Queries ---------- */
  function getFlatLessons(options) {
    var courses = Store.getMergedCurriculum(options);
    var flat = [];
    for (var i = 0; i < courses.length; i++) {
      var c = courses[i];
      for (var m = 0; m < c.modules.length; m++) {
        var mod = c.modules[m];
        for (var l = 0; l < mod.lessons.length; l++) {
          flat.push({
            course: c,
            module: mod,
            lesson: mod.lessons[l]
          });
        }
      }
    }
    return flat;
  }

  function findLessonById(lessonId, options) {
    var flat = getFlatLessons(options);
    for (var i = 0; i < flat.length; i++) {
      if (flat[i].lesson.id === lessonId) {
        return {
          course: flat[i].course,
          module: flat[i].module,
          lesson: flat[i].lesson,
          prev: i > 0 ? flat[i - 1] : null,
          next: i < flat.length - 1 ? flat[i + 1] : null,
          index: i,
          total: flat.length
        };
      }
    }
    return null;
  }

  function getOriginalLesson(lessonId) {
    var courses = (PowerTrio.DATA && Array.isArray(PowerTrio.DATA.courses)) ? PowerTrio.DATA.courses : [];
    for (var i = 0; i < courses.length; i++) {
      var mods = courses[i].modules || [];
      for (var m = 0; m < mods.length; m++) {
        var lessons = mods[m].lessons || [];
        for (var l = 0; l < lessons.length; l++) {
          if (lessons[l].id === lessonId) return deepClone(lessons[l]);
        }
      }
    }
    return null;
  }

  function textContainsRef(text, refId) {
    if (!text) return false;
    var slug = refId.indexOf("ref:") === 0 ? refId.slice(4) : refId;
    return text.indexOf("[[" + refId + "]]") !== -1 || text.indexOf("[[ref:" + slug + "]]") !== -1 || text.indexOf("[[" + slug + "]]") !== -1;
  }

  function getReferenceCitations(refId) {
    var normalized = normalizeRefId(refId);
    var lessons = [];
    var seenLesson = {};
    var flat = getFlatLessons({ includeArchived: false });

    for (var i = 0; i < flat.length; i++) {
      var item = flat[i];
      var lesson = item.lesson;
      var matched = false;

      if (Array.isArray(lesson.citationIds)) {
        for (var c = 0; c < lesson.citationIds.length; c++) {
          if (normalizeRefId(lesson.citationIds[c]) === normalized) {
            matched = true;
            break;
          }
        }
      }
      if (!matched && textContainsRef(lesson.hook, normalized)) matched = true;
      if (!matched && Array.isArray(lesson.sections)) {
        for (var s = 0; s < lesson.sections.length && !matched; s++) {
          var sec = lesson.sections[s];
          if (Array.isArray(sec.paragraphs)) {
            for (var p = 0; p < sec.paragraphs.length; p++) {
              if (textContainsRef(sec.paragraphs[p], normalized)) { matched = true; break; }
            }
          }
          if (!matched && Array.isArray(sec.bullets)) {
            for (var b = 0; b < sec.bullets.length; b++) {
              if (textContainsRef(sec.bullets[b], normalized)) { matched = true; break; }
            }
          }
          if (!matched && Array.isArray(sec.ordered)) {
            for (var o = 0; o < sec.ordered.length; o++) {
              if (textContainsRef(sec.ordered[o], normalized)) { matched = true; break; }
            }
          }
          if (!matched && Array.isArray(sec.steps)) {
            for (var st = 0; st < sec.steps.length; st++) {
              var stepObj = sec.steps[st];
              if (stepObj && (textContainsRef(stepObj.title, normalized) || textContainsRef(stepObj.detail, normalized))) {
                matched = true;
                break;
              }
            }
          }
          if (!matched && sec.callout && textContainsRef(sec.callout.text, normalized)) matched = true;
        }
      }
      if (!matched && lesson.exercise) {
        if (textContainsRef(lesson.exercise.title, normalized) || textContainsRef(lesson.exercise.prompt, normalized)) {
          matched = true;
        }
        if (!matched && Array.isArray(lesson.exercise.fields)) {
          for (var f = 0; f < lesson.exercise.fields.length; f++) {
            if (textContainsRef(lesson.exercise.fields[f].label, normalized)) { matched = true; break; }
          }
        }
      }
      if (!matched && Array.isArray(lesson.keyTakeaways)) {
        for (var k = 0; k < lesson.keyTakeaways.length; k++) {
          if (textContainsRef(lesson.keyTakeaways[k], normalized)) { matched = true; break; }
        }
      }

      if (matched && !seenLesson[lesson.id]) {
        seenLesson[lesson.id] = true;
        lessons.push({
          id: lesson.id,
          number: lesson.number,
          title: lesson.title,
          courseTitle: item.course.title,
          pillar: item.course.pillar
        });
      }
    }

    // Check Quick Start & Weekly Planner
    var quickStartHit = false;
    var meta = PowerTrio.DATA && PowerTrio.DATA.meta;
    if (meta && meta.quickStart) {
      if (Array.isArray(meta.quickStart.introParagraphs)) {
        for (var ip = 0; ip < meta.quickStart.introParagraphs.length; ip++) {
          if (textContainsRef(meta.quickStart.introParagraphs[ip], normalized)) quickStartHit = true;
        }
      }
      if (Array.isArray(meta.quickStart.moves)) {
        for (var q = 0; q < meta.quickStart.moves.length; q++) {
          var mv = meta.quickStart.moves[q];
          if (textContainsRef(mv.protocol, normalized) || textContainsRef(mv.tinyVersion, normalized) || textContainsRef(mv.identityAnchor, normalized)) {
            quickStartHit = true;
          }
          if (Array.isArray(mv.citationIds)) {
            for (var qc = 0; qc < mv.citationIds.length; qc++) {
              if (normalizeRefId(mv.citationIds[qc]) === normalized) quickStartHit = true;
            }
          }
        }
      }
    }
    if (meta && meta.weeklyPlanner && Array.isArray(meta.weeklyPlanner.steps)) {
      for (var wp = 0; wp < meta.weeklyPlanner.steps.length; wp++) {
        var wpStep = meta.weeklyPlanner.steps[wp];
        if (textContainsRef(wpStep.title, normalized) || textContainsRef(wpStep.prompt, normalized)) {
          quickStartHit = true;
        }
        if (wpStep.guide) {
          var g = wpStep.guide;
          var guideStrings = [];
          if (g.hook) guideStrings.push(g.hook);
          if (g.example) {
            if (g.example.before) guideStrings.push(g.example.before);
            if (g.example.note) guideStrings.push(g.example.note);
            if (Array.isArray(g.example.after)) guideStrings = guideStrings.concat(g.example.after);
          }
          if (Array.isArray(g.science)) {
            for (var sc = 0; sc < g.science.length; sc++) {
              if (g.science[sc].title) guideStrings.push(g.science[sc].title);
              if (g.science[sc].text) guideStrings.push(g.science[sc].text);
            }
          }
          if (Array.isArray(g.rules)) guideStrings = guideStrings.concat(g.rules);
          for (var gs = 0; gs < guideStrings.length; gs++) {
            if (textContainsRef(guideStrings[gs], normalized)) quickStartHit = true;
          }
        }
      }
    }

    return { lessons: lessons, quickStart: quickStartHit };
  }

  function showToast(message) {
    var region = document.getElementById("toast-region");
    if (!region) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    region.appendChild(el);
    window.setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2600);
  }

  PowerTrio.Store = Store;
  PowerTrio.Utils = {
    deepClone: deepClone,
    escapeHtml: escapeHtml,
    normalizeRefId: normalizeRefId,
    getReferencesMap: getReferencesMap,
    formatInlineText: formatInlineText,
    stripFormatting: stripFormatting,
    formatMarkdownCitations: formatMarkdownCitations,
    parseProtocolStep: parseProtocolStep,
    getFlatLessons: getFlatLessons,
    findLessonById: findLessonById,
    getOriginalLesson: getOriginalLesson,
    getReferenceCitations: getReferenceCitations,
    showToast: showToast
  };
})();
