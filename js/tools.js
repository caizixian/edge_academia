/* ==========================================================================
   The PhD Power Trio — Interactive Portal Tools Suite (js/tools.js)
   Attaches window.PowerTrio.Tools = { render(containerEl, activeToolId) }
   100% offline, localStorage-backed via window.PowerTrio.Store, pure SVG charts.
   ========================================================================== */
(function () {
  'use strict';

  window.PowerTrio = window.PowerTrio || {};

  /* ------------------------------------------------------------------------
     Tool Registry & Research Basis Citations
     ------------------------------------------------------------------------ */
  const TOOL_META = [
    {
      id: 'power-audit',
      name: 'Power Audit',
      pillar: 'Direction',
      pillarClass: 'pt-pillar-direction',
      tagline: '5-minute Eisenhower matrix wake-up call. See how much time you actually spend on what matters.',
      refs: [
        { id: 'ref:covey-1989-7habits', label: 'Covey / Eisenhower (1989)' },
        { id: 'ref:buehler-1994-planning-fallacy', label: 'Buehler et al. (1994)' },
        { id: 'ref:mark-2005-interruption-cost', label: 'Mark et al. (2005)' },
        { id: 'ref:mark-2008-interrupted-work', label: 'Mark et al. (2008)' }
      ]
    },
    {
      id: 'launchpad',
      name: 'LaunchPad',
      pillar: 'Direction',
      pillarClass: 'pt-pillar-direction',
      tagline: 'Transform vague ambitions into a 12-week goal with daily WOOP (Wish, Outcome, Obstacle, Plan) planning and weekly strategy.',
      refs: [
        { id: 'ref:oettingen-2010-mcii', label: 'Oettingen & Gollwitzer (2010)' },
        { id: 'ref:gollwitzer-2006-meta', label: 'Gollwitzer & Sheeran (2006)' },
        { id: 'ref:saddawi-konefka-2017-woop', label: 'Saddawi-Konefka et al. (2017)' },
        { id: 'ref:wang-2021-mcii-meta', label: 'Wang et al. (2021)' },
        { id: 'ref:moran-2013-12-week-year', label: 'Moran & Lennington (2013)' }
      ]
    },
    {
      id: 'focus-radar',
      name: 'Focus Radar',
      pillar: 'Execution',
      pillarClass: 'pt-pillar-execution',
      tagline: 'Discover where your focus breaks down across 5 key factors. Get your Academic Focus Score.',
      refs: [
        { id: 'ref:lim-2010-sleep-deprivation', label: 'Lim & Dinges (2010)' },
        { id: 'ref:leroy-2009-attention-residue', label: 'Leroy (2009)' },
        { id: 'ref:ward-2017-brain-drain', label: 'Ward et al. (2017)' },
        { id: 'ref:fogg-2009-fbm', label: 'Fogg (2009)' },
        { id: 'ref:berman-2008-nature', label: 'Berman et al. (2008)' },
        { id: 'ref:kjaer-2002-yoga-nidra', label: 'Kjaer et al. (2002)' },
        { id: 'ref:mehta-2012-coffee-shop', label: 'Mehta et al. (2012)' },
        { id: 'ref:oppezzo-2014-walking', label: 'Oppezzo & Schwartz (2014)' }
      ]
    },
    {
      id: 'gains-journal',
      name: 'Gains Journal',
      pillar: 'Automation',
      pillarClass: 'pt-pillar-automation',
      tagline: 'Reflect on past wins instead of worrying about future problems. Rewire your brain for progress.',
      refs: [
        { id: 'ref:sullivan-2021-gap-gain', label: 'Sullivan & Hardy (2021)' },
        { id: 'ref:amabile-2011-progress-principle', label: 'Amabile & Kramer (2011)' },
        { id: 'ref:wang-2018-daily-motivators', label: 'Wang et al. (2018)' },
        { id: 'ref:seligman-2005-positive', label: 'Seligman et al. (2005)' },
        { id: 'ref:bandura-1977-self-efficacy', label: 'Bandura (1977)' }
      ]
    },
    {
      id: 'golden-behaviors',
      name: 'Golden Behaviors Matrix',
      pillar: 'Automation',
      pillarClass: 'pt-pillar-automation',
      tagline: 'Plot candidate habits by Impact vs. Ease to isolate the one tiny habit that survives awful days.',
      refs: [
        { id: 'ref:fogg-2009-fbm', label: 'Fogg (2009)' },
        { id: 'ref:fogg-2019-tiny-habits', label: 'Fogg (2019)' },
        { id: 'ref:boice-1990-professors-as-writers', label: 'Boice (1990)' },
        { id: 'ref:silvia-2018-write-a-lot', label: 'Silvia (2018)' },
        { id: 'ref:clear-2018-atomic-habits', label: 'Clear (2018)' }
      ]
    },
    {
      id: 'identity-rewrite',
      name: 'Identity Rewrite Studio',
      pillar: 'Automation',
      pillarClass: 'pt-pillar-automation',
      tagline: 'Replace suffering-culture scripts with a grounded academic identity backed by daily micro-evidence.',
      refs: [
        { id: 'ref:clear-2018-atomic-habits', label: 'Clear (2018)' },
        { id: 'ref:bandura-1977-self-efficacy', label: 'Bandura (1977)' },
        { id: 'ref:bandura-1997-self-efficacy', label: 'Bandura (1997)' },
        { id: 'ref:amabile-2011-progress-principle', label: 'Amabile & Kramer (2011)' },
        { id: 'ref:fogg-2019-tiny-habits', label: 'Fogg (2019)' }
      ]
    },
    {
      id: 'mindflip',
      name: 'MindFlip',
      pillar: 'Resilience',
      pillarClass: 'pt-pillar-resilience',
      tagline: 'Practice mental reframes that reject suffering. One deck for the setbacks of academic life.',
      refs: [
        { id: 'ref:dunlosky-2013-learning', label: 'Dunlosky et al. (2013)' },
        { id: 'ref:karpicke-2008-retrieval', label: 'Karpicke & Roediger (2008)' },
        { id: 'ref:fogg-2019-tiny-habits', label: 'Fogg (2019)' },
        { id: 'ref:clear-2018-atomic-habits', label: 'Clear (2018)' }
      ]
    },
    {
      id: 'imposter-reset',
      name: 'Imposter Reset Protocol',
      pillar: 'Resilience',
      pillarClass: 'pt-pillar-resilience',
      tagline: 'Interrupt the Imposter Spiral, defuse negative self-talk, and reset your focus in 5 minutes.',
      refs: [
        { id: 'ref:bravata-2020-impostor-review', label: 'Bravata et al. (2020)' },
        { id: 'ref:salari-2025-impostor', label: 'Salari et al. (2025)' },
        { id: 'ref:clance-1978-impostor', label: 'Clance & Imes (1978)' },
        { id: 'ref:sakulku-2011-impostor', label: 'Sakulku & Alexander (2011)' },
        { id: 'ref:neufeld-2023-medical-impostor', label: 'Neufeld et al. (2023)' },
        { id: 'ref:frattaroli-2006-disclosure', label: 'Frattaroli (2006)' },
        { id: 'ref:linehan-1993-dbt', label: 'Linehan (1993)' },
        { id: 'ref:prentice-1993-pluralistic-ignorance', label: 'Prentice & Miller (1993)' },
        { id: 'ref:bandura-1977-self-efficacy', label: 'Bandura (1977)' }
      ]
    },
    {
      id: 'www-tracker',
      name: 'Walk · Work · Win + Weekly Planner',
      pillar: 'Quick Start',
      pillarClass: 'pt-pillar-quickstart',
      tagline: 'Interactive 7-day Walk · Work · Win habit tracker and 5-step Weekly Focus Planner.',
      refs: [
        { id: 'ref:oppezzo-2014-walking', label: 'Oppezzo & Schwartz (2014)' },
        { id: 'ref:berman-2008-nature', label: 'Berman et al. (2008)' },
        { id: 'ref:parkinson-1955-law', label: 'Parkinson (1955)' },
        { id: 'ref:bryan-1967-parkinson', label: 'Bryan & Locke (1967)' },
        { id: 'ref:seligman-2005-positive', label: 'Seligman et al. (2005)' },
        { id: 'ref:amabile-2011-progress-principle', label: 'Amabile & Kramer (2011)' },
        { id: 'ref:oettingen-2015-time-management', label: 'Oettingen et al. (2015)' },
        { id: 'ref:buehler-1994-planning-fallacy', label: 'Buehler et al. (1994)' },
        { id: 'ref:gollwitzer-2006-meta', label: 'Gollwitzer & Sheeran (2006)' },
        { id: 'ref:masicampo-2011-plan-making', label: 'Masicampo & Baumeister (2011)' },
        { id: 'ref:fogg-2019-tiny-habits', label: 'Fogg (2019)' },
        { id: 'ref:locke-2002-goal-setting', label: 'Locke & Latham (2002)' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Store & Utility Helpers
     ------------------------------------------------------------------------ */
  const memFallback = {};

  function getStore() {
    return window.PowerTrio && window.PowerTrio.Store ? window.PowerTrio.Store : null;
  }

  function getToolData(toolId, defaultValue) {
    const store = getStore();
    if (store && typeof store.getToolData === 'function') {
      return store.getToolData(toolId, defaultValue);
    }
    if (!Object.prototype.hasOwnProperty.call(memFallback, toolId)) {
      memFallback[toolId] = JSON.parse(JSON.stringify(defaultValue));
    }
    return JSON.parse(JSON.stringify(memFallback[toolId]));
  }

  function setToolData(toolId, value) {
    const store = getStore();
    if (store && typeof store.setToolData === 'function') {
      store.setToolData(toolId, value);
      return;
    }
    memFallback[toolId] = JSON.parse(JSON.stringify(value));
  }

  function navigate(hash) {
    const store = getStore();
    if (store && typeof store.navigate === 'function') {
      store.navigate(hash);
    } else {
      window.location.hash = hash;
    }
  }

  function openReference(refId) {
    const store = getStore();
    if (store && typeof store.openReference === 'function') {
      store.openReference(refId);
    } else {
      navigate('#references/' + refId);
    }
  }

  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function addDaysISO(iso, days) {
    const parts = (iso || todayISO()).split('-').map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() + days);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function daysBetweenISO(startIso, endIso) {
    const s = startIso.split('-').map(Number);
    const e = endIso.split('-').map(Number);
    const t1 = Date.UTC(s[0], s[1] - 1, s[2]);
    const t2 = Date.UTC(e[0], e[1] - 1, e[2]);
    return Math.floor((t2 - t1) / 86400000);
  }

  function formatDateNice(iso) {
    if (!iso) return '';
    const parts = iso.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return iso;
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function uid(prefix) {
    return `${prefix || 'id'}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  function copyWithFeedback(text, btn) {
    const orig = btn.textContent;
    const finish = (ok) => {
      btn.textContent = ok ? 'Copied!' : 'Copy failed';
      setTimeout(() => { btn.textContent = orig; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => finish(true)).catch(() => finish(false));
    } else {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        finish(true);
      } catch (e) {
        finish(false);
      }
    }
  }

  function toolHasData(toolId) {
    const d = getToolData(toolId, null);
    if (!d) return false;
    if (toolId === 'power-audit') return (d.history && d.history.length > 0);
    if (toolId === 'launchpad') return Boolean(d.activeSprint || (d.weeklyPlans && d.weeklyPlans.length) || (d.dailyWoops && d.dailyWoops.length) || (d.monthlyReflections && d.monthlyReflections.length) || (d.archivedSprints && d.archivedSprints.length));
    if (toolId === 'focus-radar') return (d.assessments && d.assessments.length > 0) || (d.selfAssessments && d.selfAssessments.length > 0);
    if (toolId === 'gains-journal') return Boolean(d.entries && Object.keys(d.entries).length > 0);
    if (toolId === 'golden-behaviors') return Boolean(Array.isArray(d.habits) && d.habits.length > 0);
    if (toolId === 'identity-rewrite') return Boolean(Array.isArray(d.statements) && d.statements.length > 0);
    if (toolId === 'mindflip') return Boolean((d.personalCards && d.personalCards.length > 0) || (d.cardMeta && Object.keys(d.cardMeta).length > 0));
    if (toolId === 'imposter-reset') return Boolean(d.history && d.history.length > 0);
    if (toolId === 'www-tracker') return Boolean((d.www && (d.www.resultGoal || Object.values(d.www.days || {}).some((r) => r && (r.walk || r.work || r.win)))) || (d.planner && (d.planner.northStar || d.planner.sessionsCompleted > 0 || (d.planner.tinyWins || []).some((t) => t.text && t.text.trim()))) || (d.archive && d.archive.length > 0));
    return false;
  }

  /* Active timers/listeners cleanup */
  let activeCleanup = null;

  function runCleanup() {
    if (typeof activeCleanup === 'function') {
      try { activeCleanup(); } catch (e) { /* noop */ }
      activeCleanup = null;
    }
  }

  /* ------------------------------------------------------------------------
     Shell Renderer
     ------------------------------------------------------------------------ */
  function renderShell(containerEl, activeToolId) {
    runCleanup();
    const meta = TOOL_META.find((t) => t.id === activeToolId) || TOOL_META[0];
    const validId = meta.id;

    const tabsHtml = TOOL_META.map((t) => {
      const isAct = t.id === validId;
      const hasSaved = toolHasData(t.id);
      return `
        <button type="button"
          class="pt-tool-tab ${isAct ? 'is-active' : ''}"
          data-tool-switch="${esc(t.id)}"
          aria-current="${isAct ? 'page' : 'false'}">
          <span class="pt-tool-tab-pillar ${esc(t.pillarClass)}">${esc(t.pillar)}</span>
          <span>${esc(t.name)}</span>
          ${hasSaved ? '<span class="pt-tool-dot" title="Saved local progress"></span>' : ''}
        </button>`;
    }).join('');

    const refsHtml = meta.refs.map((r) => `
      <button type="button" class="pt-ref-pill" data-open-ref="${esc(r.id)}" title="View citation details">
        <span>&#128214;</span><span>${esc(r.label)}</span>
      </button>`).join('');

    containerEl.innerHTML = `
      <div class="pt-tools-shell" data-active-tool="${esc(validId)}">
        <nav class="pt-tool-nav" aria-label="Interactive Tools">${tabsHtml}</nav>
        <header class="pt-tool-header">
          <div class="pt-tool-header-top">
            <div class="pt-tool-title-group">
              <div class="pt-tool-eyebrow">
                <span class="pt-tool-tab-pillar ${esc(meta.pillarClass)}">${esc(meta.pillar)}</span>
                <span>Edge Academia Interactive Tool · Local Offline Workspace</span>
              </div>
              <h1 class="pt-tool-title">${esc(meta.name)}</h1>
              <p class="pt-tool-tagline">${esc(meta.tagline)}</p>
            </div>
          </div>
          <div class="pt-research-strip">
            <span class="pt-research-label">Research Basis</span>
            ${refsHtml}
          </div>
        </header>
        <div id="pt-tool-body" class="pt-stack"></div>
      </div>`;

    containerEl.querySelectorAll('[data-tool-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.getAttribute('data-tool-switch');
        const targetHash = `#tools/${nextId}`;
        if (window.location.hash !== targetHash && getStore()) {
          navigate(targetHash);
        } else {
          render(containerEl, nextId);
        }
      });
    });

    containerEl.querySelectorAll('[data-open-ref]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openReference(btn.getAttribute('data-open-ref'));
      });
    });

    const bodyEl = containerEl.querySelector('#pt-tool-body');
    switch (validId) {
      case 'power-audit': renderPowerAudit(bodyEl); break;
      case 'launchpad': renderLaunchPad(bodyEl); break;
      case 'focus-radar': renderFocusRadar(bodyEl); break;
      case 'gains-journal': renderGainsJournal(bodyEl); break;
      case 'golden-behaviors': renderGoldenBehaviors(bodyEl); break;
      case 'identity-rewrite': renderIdentityRewrite(bodyEl); break;
      case 'mindflip': renderMindFlip(bodyEl); break;
      case 'imposter-reset': renderImposterReset(bodyEl); break;
      case 'www-tracker': renderWWWTracker(bodyEl); break;
    }
  }

  /* ========================================================================
     TOOL 1: POWER AUDIT (Direction)
     ======================================================================== */
  const PA_QUADRANTS = [
    {
      key: 'q1',
      title: 'Q1: Urgent & Important',
      badge: 'Crises & Deadlines',
      color: '#dc2626',
      sub: 'Things that need your attention right now and actually matter',
      placeholder: 'e.g., Deadline panic, last-minute grant revisions, reviewer comments due tomorrow',
      insight: 'Firefighting mode. Can some of these be prevented with better planning?'
    },
    {
      key: 'q2',
      title: 'Q2: Important, Not Urgent ★',
      badge: 'The Zone',
      color: '#16a34a',
      sub: 'The work that moves your career forward, no deadline breathing down your neck',
      placeholder: 'e.g., Thesis writing, reading papers, course prep, strategic planning',
      insight: 'This is where your career grows. Top performers aim for 40%+.'
    },
    {
      key: 'q3',
      title: 'Q3: Urgent, Not Important',
      badge: 'Busywork',
      color: '#d97706',
      sub: "Things that demand your time but don't advance your real goals",
      placeholder: "e.g., Department meetings, admin forms, non-urgent Slack, other people's priorities",
      insight: 'Your biggest time sink. Which of these could you drop, decline, or simplify?'
    },
    {
      key: 'q4',
      title: 'Q4: Not Urgent, Not Important',
      badge: 'Distractions',
      color: '#4b5563',
      sub: 'Neither pressing nor meaningful, pure time drain',
      placeholder: 'e.g., Social media scrolling, YouTube rabbit holes, overthinking email wording',
      insight: 'Time lost to distractions. What would you reclaim first?'
    }
  ];

  function paDefaultState() {
    return {
      draft: {
        q1: { text: '', hours: '' },
        q2: { text: '', hours: '' },
        q3: { text: '', hours: '' },
        q4: { text: '', hours: '' }
      },
      history: [],
      selectedAuditId: null,
      compareAuditId: null
    };
  }

  function paComputeMetrics(quads) {
    const q1 = Math.max(0, Number(quads.q1.hours) || 0);
    const q2 = Math.max(0, Number(quads.q2.hours) || 0);
    const q3 = Math.max(0, Number(quads.q3.hours) || 0);
    const q4 = Math.max(0, Number(quads.q4.hours) || 0);
    const totalHours = Math.round((q1 + q2 + q3 + q4) * 10) / 10;
    const pct = (h) => (totalHours > 0 ? (h / totalHours) * 100 : 0);
    const q2Pct = pct(q2);
    const reclaimed = Math.round((q3 + q4) * 0.25 * 2) / 2;
    const newQ2 = Math.round((q2 + reclaimed) * 10) / 10;
    const yearlyExtra = Math.round(reclaimed * 52);
    return { q1, q2, q3, q4, totalHours, q1Pct: pct(q1), q2Pct, q3Pct: pct(q3), q4Pct: pct(q4), reclaimed, newQ2, yearlyExtra };
  }

  function renderPowerAudit(bodyEl) {
    let state = getToolData('power-audit', paDefaultState());
    if (!state.draft) state = paDefaultState();

    function save() {
      setToolData('power-audit', state);
    }

    function populatedCount(draft) {
      return PA_QUADRANTS.filter((q) => {
        const entry = draft[q.key] || {};
        return String(entry.text || '').trim().length > 0 && Number(entry.hours) > 0;
      }).length;
    }

    function quadCardHtml(q) {
      const val = state.draft[q.key] || { text: '', hours: '' };
      return `
        <div class="pt-pa-quad" data-q="${esc(q.key)}">
          <div class="pt-pa-quad-head">
            <div>
              <div class="pt-pa-quad-title">${esc(q.title)}</div>
              <div class="pt-small">${esc(q.sub)}</div>
            </div>
            <span class="pt-badge ${q.key === 'q2' ? 'pt-badge-success' : 'pt-badge-neutral'}">${esc(q.badge)}</span>
          </div>
          <div class="pt-field">
            <label class="pt-small" for="pa-text-${esc(q.key)}">Tasks &amp; activities this past week</label>
            <textarea id="pa-text-${esc(q.key)}" class="pt-textarea" data-pa-text="${esc(q.key)}" placeholder="${esc(q.placeholder)}">${esc(val.text)}</textarea>
          </div>
          <div class="pt-pa-hours-row">
            <label class="pt-label" for="pa-hours-${esc(q.key)}">Weekly hours</label>
            <div style="display:flex;align-items:center;gap:6px;">
              <input id="pa-hours-${esc(q.key)}" type="number" min="0" max="120" step="0.5"
                class="pt-input pt-pa-hours-input" data-pa-hours="${esc(q.key)}"
                value="${esc(val.hours)}" placeholder="0.0" />
              <span class="pt-small">hrs</span>
            </div>
          </div>
        </div>`;
    }

    function renderBarHtml(metrics) {
      const segs = [
        { key: 'Q1', label: 'Q1 (Urgent & Important)', pct: metrics.q1Pct, color: '#dc2626' },
        { key: 'Q2', label: 'Q2 (Important, Not Urgent)', pct: metrics.q2Pct, color: '#16a34a' },
        { key: 'Q3', label: 'Q3 (Urgent, Not Important)', pct: metrics.q3Pct, color: '#d97706' },
        { key: 'Q4', label: 'Q4 (Not Urgent, Not Important)', pct: metrics.q4Pct, color: '#4b5563' }
      ].filter((s) => s.pct > 0);
      const html = segs.map((s) => {
        const text = s.pct >= 11 ? `${s.key} ${s.pct.toFixed(0)}%` : '';
        return `<div class="pt-pa-bar-seg" style="width:${s.pct.toFixed(2)}%;background:${s.color};" title="${esc(s.label)}: ${s.pct.toFixed(1)}%">${esc(text)}</div>`;
      }).join('');
      return `<div class="pt-pa-bar" role="img" aria-label="Time distribution across Eisenhower quadrants">${html}</div>`;
    }

    function renderResultsHtml(audit) {
      if (!audit) return '';
      const m = paComputeMetrics(audit);
      const cmp = state.compareAuditId && state.compareAuditId !== audit.id
        ? state.history.find((h) => h.id === state.compareAuditId)
        : null;
      const cmpM = cmp ? paComputeMetrics(cmp) : null;

      let compareHtml = '';
      if (state.history.length > 1) {
        const options = state.history
          .filter((h) => h.id !== audit.id)
          .map((h) => `<option value="${esc(h.id)}" ${state.compareAuditId === h.id ? 'selected' : ''}>${esc(formatDateNice(h.date))} — ${esc(h.label || 'Audit')} (${paComputeMetrics(h).q2Pct.toFixed(1)}% Q2: Important, Not Urgent)</option>`)
          .join('');
        let deltaGrid = '';
        if (cmpM) {
          const dQ2Pct = m.q2Pct - cmpM.q2Pct;
          const dQ2H = m.q2 - cmpM.q2;
          const dWaste = (m.q3 + m.q4) - (cmpM.q3 + cmpM.q4);
          const fmtDelta = (val, unit, invert) => {
            const good = invert ? val <= 0 : val >= 0;
            const sign = val > 0 ? '+' : '';
            return `<span class="pt-badge ${good ? 'pt-badge-success' : 'pt-badge-danger'}">${sign}${val.toFixed(1)}${unit}</span>`;
          };
          deltaGrid = `
            <div class="pt-grid-3" style="margin-top:12px;">
              <div class="pt-card-subtle">
                <div class="pt-small">Q2 (Important, Not Urgent) Share Change</div>
                <div style="margin-top:4px;">${fmtDelta(dQ2Pct, '%', false)} <span class="pt-small">(${cmpM.q2Pct.toFixed(1)}% → ${m.q2Pct.toFixed(1)}%)</span></div>
              </div>
              <div class="pt-card-subtle">
                <div class="pt-small">Q2 (Important, Not Urgent) Hours</div>
                <div style="margin-top:4px;">${fmtDelta(dQ2H, 'h', false)} <span class="pt-small">(${cmpM.q2}h → ${m.q2}h)</span></div>
              </div>
              <div class="pt-card-subtle">
                <div class="pt-small">Q3 (Busywork) + Q4 (Distractions) Drain</div>
                <div style="margin-top:4px;">${fmtDelta(dWaste, 'h', true)} <span class="pt-small">(${(cmpM.q3 + cmpM.q4).toFixed(1)}h → ${(m.q3 + m.q4).toFixed(1)}h)</span></div>
              </div>
            </div>`;
        }
        compareHtml = `
          <div class="pt-card-subtle" style="margin-top:14px;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <strong>Compare With Saved Audit</strong>
              <select class="pt-select" id="pa-compare-select" style="max-width:340px;">
                <option value="">Select another audit to compare...</option>
                ${options}
              </select>
            </div>
            ${deltaGrid}
          </div>`;
      }

      return `
        <section class="pt-card pt-zone-results pt-stack" id="pa-results-section">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Audit Results · ${esc(formatDateNice(audit.date))}</h2>
              <div class="pt-small">${esc(audit.label || 'Weekly Time Audit')} · Total tracked: <strong class="pt-num">${m.totalHours}h</strong></div>
            </div>
            <span class="pt-badge ${m.q2Pct >= 40 ? 'pt-badge-success' : 'pt-badge-warning'}">
              ${m.q2Pct >= 40 ? 'Target Met: 40%+ in Q2 (Important, Not Urgent)' : 'Below 40% Target'}
            </span>
          </div>

          <div class="pt-pa-hero">
            <div>
              <div class="pt-kicker">Of your work hours this week…</div>
              <div class="pt-pa-hero-num">${m.q2Pct.toFixed(1)}%</div>
              <div class="pt-pa-hero-context">went to what actually matters (<strong class="pt-num">${m.q2}h</strong> of <strong class="pt-num">${m.totalHours}h</strong> in Q2: Important, Not Urgent).</div>
            </div>
            <div class="pt-pa-hero-note">
              Top academic performers protect <strong class="pt-num">40%+</strong> of their week in Q2 (Important, Not Urgent) before urgency swallows their schedule.
            </div>
          </div>

          <div>
            ${renderBarHtml(m)}
            <div class="pt-pa-legend" style="margin-top:10px;">
              <span class="pt-pa-legend-item"><span class="pt-pa-swatch" style="background:#dc2626"></span>Q1 (Urgent &amp; Important): <span class="pt-num">${m.q1}h (${m.q1Pct.toFixed(1)}%)</span></span>
              <span class="pt-pa-legend-item"><span class="pt-pa-swatch" style="background:#16a34a"></span>Q2 (Important, Not Urgent): <span class="pt-num">${m.q2}h (${m.q2Pct.toFixed(1)}%)</span></span>
              <span class="pt-pa-legend-item"><span class="pt-pa-swatch" style="background:#d97706"></span>Q3 (Urgent, Not Important): <span class="pt-num">${m.q3}h (${m.q3Pct.toFixed(1)}%)</span></span>
              <span class="pt-pa-legend-item"><span class="pt-pa-swatch" style="background:#4b5563"></span>Q4 (Not Urgent, Not Important): <span class="pt-num">${m.q4}h (${m.q4Pct.toFixed(1)}%)</span></span>
            </div>
          </div>

          ${m.reclaimed > 0 ? `
            <div class="pt-reality-check">
              <div class="pt-reality-check-head">The Reality Check · 25% Reclaim</div>
              <p>
                If you moved just <strong class="pt-num">${m.reclaimed}h</strong> (25% of Q3: Urgent, Not Important + Q4: Not Urgent, Not Important) into Q2 (Important, Not Urgent), your deep work would go from
                <strong class="pt-num">${m.q2}h</strong> to <strong class="pt-num">${m.newQ2}h</strong> per week.
                That's <strong class="pt-num">${m.yearlyExtra} extra hours</strong> of meaningful work per year.
              </p>
            </div>
          ` : ''}

          <div class="pt-grid-2">
            ${PA_QUADRANTS.map((q) => {
              const qData = audit[q.key] || { text: '', hours: 0 };
              const qH = Number(qData.hours) || 0;
              const qP = m.totalHours > 0 ? (qH / m.totalHours) * 100 : 0;
              return `
                <div class="pt-card-subtle" style="border-left:4px solid ${q.color};">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">
                    <strong>${esc(q.title)}</strong>
                    <span class="pt-mono pt-small"><strong>${qH}h</strong> (${qP.toFixed(1)}%)</span>
                  </div>
                  ${qData.text ? `<p class="pt-small" style="margin:6px 0;">${esc(qData.text)}</p>` : '<p class="pt-small" style="margin:6px 0;font-style:italic;">No tasks logged.</p>'}
                  <p class="pt-pa-insight">${esc(q.insight)}</p>
                </div>`;
            }).join('')}
          </div>

          ${compareHtml}
        </section>`;
    }

    function paint() {
      const count = populatedCount(state.draft);
      const selectedAudit = state.history.find((h) => h.id === state.selectedAuditId) || state.history[0] || null;
      const historyHtml = state.history.length ? `
        <section class="pt-card pt-zone-results pt-stack">
          <h2 class="pt-card-title" style="margin:0;">Saved Audit History (<span class="pt-num">${state.history.length}</span>)</h2>
          <div class="pt-stack" style="gap:8px;">
            ${state.history.map((h) => {
              const hm = paComputeMetrics(h);
              const isSel = selectedAudit && selectedAudit.id === h.id;
              return `
                <div class="pt-pa-history-row" style="${isSel ? 'border-color:var(--accent);background:var(--accent-soft);' : ''}">
                  <div>
                    <strong>${esc(formatDateNice(h.date))}</strong> · ${esc(h.label || 'Weekly Audit')}
                    <div class="pt-small">Total: <span class="pt-num">${hm.totalHours}h</span> · Q2 (Important, Not Urgent): <strong class="pt-num">${hm.q2Pct.toFixed(1)}%</strong> (<span class="pt-num">${hm.q2}h</span>) · Reclaimable: <span class="pt-num">+${hm.reclaimed}h/wk</span></div>
                  </div>
                  <div class="pt-btn-row">
                    <button type="button" class="pt-btn pt-btn-sm" data-pa-view="${esc(h.id)}">${isSel ? 'Viewing' : 'View'}</button>
                    <button type="button" class="pt-btn pt-btn-sm" data-pa-load="${esc(h.id)}">Load Into Matrix</button>
                    <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-pa-del="${esc(h.id)}" title="Delete snapshot">Delete</button>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </section>` : '';

      bodyEl.innerHTML = `
        <section class="pt-card pt-zone-input pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Map Last Week Across the 4 Quadrants</h2>
              <p class="pt-small">Fill in at least 2 quadrants (with both tasks and hours &gt; 0) to analyze your week.</p>
            </div>
            <span id="pa-ready-pill" class="pt-badge ${count >= 2 ? 'pt-badge-success' : 'pt-badge-warning'}">${count}/4 quadrants ready</span>
          </div>

          <div class="pt-pa-matrix-wrap">
            <div class="pt-pa-col-headers">
              <div></div>
              <div>Urgent</div>
              <div>Not Urgent</div>
            </div>
            <div class="pt-pa-row">
              <div class="pt-pa-row-label">Important</div>
              ${quadCardHtml(PA_QUADRANTS[0])}
              ${quadCardHtml(PA_QUADRANTS[1])}
            </div>
            <div class="pt-pa-row">
              <div class="pt-pa-row-label">Not Important</div>
              ${quadCardHtml(PA_QUADRANTS[2])}
              ${quadCardHtml(PA_QUADRANTS[3])}
            </div>
          </div>

          <div id="pa-validation-msg" class="pt-alert pt-alert-warning" style="display:none;"></div>

          <div class="pt-btn-row" style="justify-content:space-between;">
            <div class="pt-btn-row">
              <button type="button" class="pt-btn pt-btn-primary" id="pa-analyze-btn">Analyze &amp; Save Audit</button>
              <button type="button" class="pt-btn" id="pa-sample-btn">Load Sample Academic Week</button>
            </div>
            <button type="button" class="pt-btn pt-btn-ghost" id="pa-clear-btn">Clear Matrix</button>
          </div>
        </section>

        ${renderResultsHtml(selectedAudit)}
        ${historyHtml}
      `;

      // Live input listeners (no full re-render on keystroke to preserve cursor focus)
      const pill = bodyEl.querySelector('#pa-ready-pill');
      const valMsg = bodyEl.querySelector('#pa-validation-msg');

      function updateReadyBadge() {
        const c = populatedCount(state.draft);
        pill.textContent = `${c}/4 quadrants ready`;
        pill.className = `pt-badge ${c >= 2 ? 'pt-badge-success' : 'pt-badge-warning'}`;
        if (c >= 2) valMsg.style.display = 'none';
      }

      bodyEl.querySelectorAll('[data-pa-text]').forEach((el) => {
        el.addEventListener('input', () => {
          const k = el.getAttribute('data-pa-text');
          state.draft[k].text = el.value;
          save();
          updateReadyBadge();
        });
      });

      bodyEl.querySelectorAll('[data-pa-hours]').forEach((el) => {
        el.addEventListener('input', () => {
          const k = el.getAttribute('data-pa-hours');
          state.draft[k].hours = el.value;
          save();
          updateReadyBadge();
        });
      });

      bodyEl.querySelector('#pa-analyze-btn').addEventListener('click', () => {
        const c = populatedCount(state.draft);
        if (c < 2) {
          valMsg.textContent = 'Fill in at least 2 quadrants (with both tasks and hours > 0) to see your results.';
          valMsg.style.display = 'block';
          return;
        }
        const nextNum = state.history.reduce((mx, h) => {
          const match = /^Week Audit #(\d+)$/.exec(h.label || '');
          return match ? Math.max(mx, Number(match[1])) : mx;
        }, state.history.length) + 1;
        const entry = {
          id: uid('pa'),
          date: todayISO(),
          label: `Week Audit #${nextNum}`,
          q1: { text: state.draft.q1.text.trim(), hours: Number(state.draft.q1.hours) || 0 },
          q2: { text: state.draft.q2.text.trim(), hours: Number(state.draft.q2.hours) || 0 },
          q3: { text: state.draft.q3.text.trim(), hours: Number(state.draft.q3.hours) || 0 },
          q4: { text: state.draft.q4.text.trim(), hours: Number(state.draft.q4.hours) || 0 }
        };
        state.history.unshift(entry);
        state.selectedAuditId = entry.id;
        if (state.history.length > 1 && !state.compareAuditId) {
          state.compareAuditId = state.history[1].id;
        }
        save();
        paint();
        const res = bodyEl.querySelector('#pa-results-section');
        if (res) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      bodyEl.querySelector('#pa-sample-btn').addEventListener('click', () => {
        state.draft = {
          q1: { text: 'Reviewer #2 response revisions due Friday, urgent ethics/IRB amendment', hours: '11' },
          q2: { text: 'Methods & Discussion drafting for CHI manuscript, deep paper reading', hours: '8.5' },
          q3: { text: 'Committee syncs, Slack fire drills, admin reimbursement forms, ad-hoc favors', hours: '15' },
          q4: { text: 'Social media tabs between drafts, inbox refreshing, tinkering with LaTeX macros', hours: '6.5' }
        };
        save();
        paint();
      });

      bodyEl.querySelector('#pa-clear-btn').addEventListener('click', () => {
        state.draft = paDefaultState().draft;
        save();
        paint();
      });

      const cmpSel = bodyEl.querySelector('#pa-compare-select');
      if (cmpSel) {
        cmpSel.addEventListener('change', () => {
          state.compareAuditId = cmpSel.value || null;
          save();
          paint();
        });
      }

      bodyEl.querySelectorAll('[data-pa-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedAuditId = btn.getAttribute('data-pa-view');
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-pa-load]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = state.history.find((h) => h.id === btn.getAttribute('data-pa-load'));
          if (!found) return;
          state.draft = {
            q1: { text: found.q1.text || '', hours: String(found.q1.hours || '') },
            q2: { text: found.q2.text || '', hours: String(found.q2.hours || '') },
            q3: { text: found.q3.text || '', hours: String(found.q3.hours || '') },
            q4: { text: found.q4.text || '', hours: String(found.q4.hours || '') }
          };
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-pa-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-pa-del');
          state.history = state.history.filter((h) => h.id !== id);
          if (state.selectedAuditId === id) state.selectedAuditId = state.history[0] ? state.history[0].id : null;
          if (state.compareAuditId === id) state.compareAuditId = null;
          save();
          paint();
        });
      });
    }

    paint();
  }

  /* ========================================================================
     TOOL 2: LAUNCHPAD (Direction)
     ======================================================================== */
  function lpDefaultState() {
    return {
      subTab: 'sprint',
      wizardStep: 1,
      primeChecks: [false, false, false],
      draftSprint: {
        goal: '',
        startDate: todayISO(),
        rubric: { specific: 'medium', measurable: 'medium', achievable: 'medium', relevant: 'medium', timeBound: 'medium' },
        pleasureVision: '',
        painVision: ''
      },
      activeSprint: null, // { id, goal, startDate, endDate, pleasureVision, painVision, rubric }
      weeklyDraft: {
        lastWeekStatus: 'First week',
        workedWell: '',
        improveNext: '',
        milestone: '',
        visualize: '',
        barriers: [''],
        ifThenPlans: [{ ifPart: '', thenPart: '' }]
      },
      weeklyPlans: [],
      dailyDraft: {
        date: todayISO(),
        yesterdayStatus: 'First day',
        yesterdayTakeaway: '',
        wish: '',
        outcome: '',
        obstacle: '',
        planIf: '',
        planThen: ''
      },
      dailyWoops: [],
      monthlyDraft: {
        monthNum: 1,
        q1: '',
        q2: '',
        q3: ''
      },
      monthlyReflections: [],
      archivedSprints: []
    };
  }

  function lpSprintStats(sprint) {
    if (!sprint) return null;
    const elapsed = Math.max(1, daysBetweenISO(sprint.startDate, todayISO()) + 1);
    const currentWeek = Math.min(12, Math.max(1, Math.ceil(elapsed / 7)));
    const currentMonth = Math.ceil(currentWeek / 4);
    const isExpired = elapsed > 84;
    const pct = Math.min(100, Math.round((elapsed / 84) * 100));
    return { elapsed, currentWeek, currentMonth, isExpired, pct };
  }

  function renderLaunchPad(bodyEl) {
    let state = getToolData('launchpad', lpDefaultState());
    if (!state.draftSprint) state = lpDefaultState();

    let primeInterval = null;
    let primeSeconds = 90;
    let sprintStepErr = '';
    let dailySavedToast = false;

    function clearPrimeTimer() {
      if (primeInterval) {
        clearInterval(primeInterval);
        primeInterval = null;
      }
    }

    activeCleanup = clearPrimeTimer;

    function save() {
      setToolData('launchpad', state);
    }

    function smartHeuristics(goal) {
      const g = (goal || '').trim();
      const hasNumber = /\d/.test(g);
      const hasTime = /\b(by|before|within|weeks?|months?|days?|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|202\d|friday|monday|sunday)\b/i.test(g);
      const hasAction = /\b(submit|write|draft|complete|finish|publish|run|analyze|collect|defend|send|build)\b/i.test(g);
      return {
        specific: hasAction && g.length >= 25 ? 'Looks specific — concrete action verb present.' : 'Tip: Start with an unambiguous deliverable verb (submit, draft, run).',
        measurable: hasNumber ? 'Includes quantifiable scope or count.' : 'Tip: Add a number (e.g., 1 paper, 3,000 words, 3 experiments).',
        achievable: g.length > 0 ? 'Check your Power Audit hours: does this fit your weekly deep-work (Q2: Important, Not Urgent) budget?' : 'Enter a goal first.',
        relevant: 'Tie this directly to your next career milestone (degree, job market, grant).',
        timeBound: hasTime ? 'Deadline / time anchor detected.' : 'Tip: Include an explicit calendar date within 12 weeks.'
      };
    }

    function lpWeekMonFri() {
      const now = new Date();
      const day = now.getDay(); // 0 Sun..6 Sat
      const diffToMon = day === 0 ? -6 : 1 - day;
      const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMon);
      const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      return names.map((label, idx) => {
        const dt = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + idx);
        const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
        return { label, iso, shortDate: dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) };
      });
    }

    function renderSprintTab() {
      const active = state.activeSprint;
      const stats = lpSprintStats(active);

      if (active && !state.editingSprint) {
        const weekCards = [];
        for (let w = 1; w <= 12; w++) {
          if (w === 5) weekCards.push('<div class="pt-month-divider">Month 1 &rarr; Month 2</div>');
          if (w === 9) weekCards.push('<div class="pt-month-divider">Month 2 &rarr; Month 3</div>');
          const wStart = addDaysISO(active.startDate, (w - 1) * 7);
          const wEnd = addDaysISO(wStart, 6);
          const plan = state.weeklyPlans.find((p) => p.sprintId === active.id && p.weekNum === w);
          weekCards.push(`
            <div class="pt-week-card ${w === stats.currentWeek ? 'is-current' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>Week ${w}</strong>
                ${w === stats.currentWeek ? '<span class="pt-badge pt-badge-accent">Current</span>' : ''}
              </div>
              <div class="pt-small">${esc(formatDateNice(wStart))} – ${esc(formatDateNice(wEnd))}</div>
              <div style="margin-top:6px;">
                ${plan ? esc(plan.milestone) : '<span class="pt-small" style="font-style:italic;">No weekly milestone yet</span>'}
              </div>
            </div>`);
        }

        return `
          <section class="pt-card pt-zone-results pt-stack">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px;">
              <div>
                <div class="pt-badge pt-badge-accent">Active 12-Week Sprint · Week ${stats.currentWeek}/12 · Month ${stats.currentMonth}/3</div>
                <h2 class="pt-card-title" style="margin-top:8px;">${esc(active.goal)}</h2>
                <div class="pt-small">${esc(formatDateNice(active.startDate))} &rarr; ${esc(formatDateNice(active.endDate))} (<span class="pt-num">84</span> days · Day <span class="pt-num">${Math.min(84, stats.elapsed)}</span> of <span class="pt-num">84</span>)</div>
              </div>
              <div class="pt-btn-row">
                <button type="button" class="pt-btn pt-btn-sm" id="lp-edit-sprint">Edit Goal</button>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" id="lp-go-daily">Today's WOOP &rarr;</button>
                <button type="button" class="pt-btn pt-btn-sm" id="lp-archive-sprint">Complete &amp; Archive</button>
              </div>
            </div>

            <div class="pt-progress-track"><div class="pt-progress-fill" style="width:${stats.pct}%;"></div></div>

            ${stats.isExpired ? `
              <div class="pt-alert pt-alert-success">
                <strong>Sprint Complete (84 Days Reached)</strong> — Review your 12-week milestones below and click <strong>Complete &amp; Archive</strong> when you are ready to start your next sprint.
              </div>` : ''}

            <div class="pt-grid-2">
              <div class="pt-card-subtle" style="border-left:4px solid var(--success);">
                <strong>The Vision (Pleasure Anchor)</strong>
                <p class="pt-small" style="margin-top:4px;">${esc(active.pleasureVision)}</p>
              </div>
              <div class="pt-card-subtle" style="border-left:4px solid var(--danger);">
                <strong>The Cost (Pain Anchor)</strong>
                <p class="pt-small" style="margin-top:4px;">${esc(active.painVision)}</p>
              </div>
            </div>
          </section>

          <section class="pt-card pt-stack">
            <h3 class="pt-card-title" style="margin:0;">12-Week Sprint Overview</h3>
            <div class="pt-weeks-grid">${weekCards.join('')}</div>
          </section>`;
      }

      const step = state.wizardStep || 1;
      const d = state.draftSprint;
      const hints = smartHeuristics(d.goal);
      const endPreview = addDaysISO(d.startDate || todayISO(), 84);

      const stepLabels = [
        { n: 1, label: '1. Prime (90s)' },
        { n: 2, label: '2. Write SMART+' },
        { n: 3, label: '3. SMART+ Rubric' },
        { n: 4, label: '4. Emotional Anchor' }
      ];

      let stepBody = '';
      if (step === 1) {
        const primeItems = [
          'Put on an unstoppable song (change your physiological state first)',
          'Move your body — 20 jumping jacks, stretches, or a brisk 60-second walk',
          'Watch or recall a 2-minute clip of the academic life you are building'
        ];
        stepBody = `
          <div class="pt-stack">
            <div>
              <h3 class="pt-card-title">Step 1: Get Into the Right State (90-Second Prime)</h3>
              <p class="pt-muted">Do not write a 12-week goal while drained or cynical. Shift your state for 90 seconds first.</p>
            </div>
            <div class="pt-card-subtle" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
              <div>
                <strong>90-Second Prime Timer</strong>
                <div class="pt-small">Optional state-shift countdown</div>
              </div>
              <div class="pt-btn-row">
                <span id="lp-prime-clock" class="pt-mono" style="font-size:1.25rem;font-weight:700;">01:30</span>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" id="lp-prime-toggle">Start 90s</button>
              </div>
            </div>
            <div class="pt-stack" style="gap:8px;">
              ${primeItems.map((txt, idx) => `
                <label class="pt-radio-card">
                  <input type="checkbox" data-lp-prime="${idx}" ${state.primeChecks[idx] ? 'checked' : ''} />
                  <span>${esc(txt)}</span>
                </label>`).join('')}
            </div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn pt-btn-primary" data-lp-step="2">Next: Write Your Goal &rarr;</button>
            </div>
          </div>`;
      } else if (step === 2) {
        stepBody = `
          <div class="pt-stack">
            <div>
              <h3 class="pt-card-title">Step 2: Write Your 12-Week SMART+ Goal</h3>
              <p class="pt-small" style="margin-bottom:4px;"><strong>SMART+</strong> = Specific, Measurable, Achievable, Relevant, Time-bound + Emotional Anchoring (called <strong>SMARTER</strong> in Course 1).</p>
              <p class="pt-muted">One flagship academic outcome you can finish in 84 days. Example: <em>"I will submit a first-author paper to CHI 2027 by June 1st."</em></p>
            </div>
            <div class="pt-field">
              <div class="pt-field-head">
                <label class="pt-label" for="lp-goal-input">Your 12-Week Goal (min 10 characters)</label>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" id="lp-use-example">Insert Sample Paper Goal</button>
              </div>
              <textarea id="lp-goal-input" class="pt-textarea" placeholder="I will submit...">${esc(d.goal)}</textarea>
            </div>
            <div class="pt-grid-2">
              <div class="pt-field">
                <label class="pt-label" for="lp-start-date">Sprint Start Date</label>
                <input id="lp-start-date" type="date" class="pt-input" value="${esc(d.startDate || todayISO())}" />
              </div>
              <div class="pt-card-subtle">
                <div class="pt-small">84-Day Sprint End Date</div>
                <strong id="lp-end-preview">${esc(formatDateNice(endPreview))}</strong>
              </div>
            </div>
            <div id="lp-step2-err" class="pt-alert pt-alert-danger" style="display:${sprintStepErr ? 'block' : 'none'};">${esc(sprintStepErr)}</div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn" data-lp-step="1">&larr; Back</button>
              <button type="button" class="pt-btn pt-btn-primary" id="lp-to-step3">Next: Self-Check SMART+ Rubric &rarr;</button>
            </div>
          </div>`;
      } else if (step === 3) {
        const dims = [
          { key: 'specific', title: 'S — Specific', q: 'Is the exact deliverable crystal clear?' },
          { key: 'measurable', title: 'M — Measurable', q: 'Will you know objectively on Day 84 if it is done?' },
          { key: 'achievable', title: 'A — Achievable', q: 'Does it fit your realistic weekly deep-work (Q2: Important, Not Urgent) capacity?' },
          { key: 'relevant', title: 'R — Relevant', q: 'Does this move your actual career forward?' },
          { key: 'timeBound', title: 'T — Time-bound', q: 'Is it anchored to the 84-day sprint deadline?' }
        ];
        stepBody = `
          <div class="pt-stack">
            <div>
              <h3 class="pt-card-title">Step 3: Self-Check SMART+ (SMARTER) Rubric</h3>
              <p class="pt-muted">Review your goal critically: <em>"${esc(d.goal)}"</em></p>
            </div>
            <div class="pt-smart-grid">
              ${dims.map((dim) => `
                <div class="pt-smart-card">
                  <strong>${esc(dim.title)}</strong>
                  <div class="pt-small">${esc(dim.q)}</div>
                  <div class="pt-small" style="color:var(--accent);">${esc(hints[dim.key])}</div>
                  <select class="pt-select" data-lp-rubric="${esc(dim.key)}">
                    <option value="strong" ${d.rubric[dim.key] === 'strong' ? 'selected' : ''}>Strong</option>
                    <option value="medium" ${d.rubric[dim.key] === 'medium' ? 'selected' : ''}>Needs tightening</option>
                    <option value="weak" ${d.rubric[dim.key] === 'weak' ? 'selected' : ''}>Weak — revise</option>
                  </select>
                </div>`).join('')}
            </div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn" data-lp-step="2">&larr; Refine Goal Text</button>
              <button type="button" class="pt-btn pt-btn-primary" data-lp-step="4">Next: Emotional Anchoring &rarr;</button>
            </div>
          </div>`;
      } else {
        stepBody = `
          <div class="pt-stack">
            <div>
              <h3 class="pt-card-title">Step 4: Emotional Anchoring (Pleasure Vision &amp; Pain Cost)</h3>
              <p class="pt-muted">Pour real emotional juice into the goal so it pulls you forward on low-motivation mornings.</p>
            </div>
            <div class="pt-field">
              <label class="pt-label" for="lp-pleasure">The Vision (Pleasure) — What changes when this succeeds? What does Tuesday morning look like?</label>
              <textarea id="lp-pleasure" class="pt-textarea" placeholder="Imagine submitting it, closing your laptop guilt-free at 4pm...">${esc(d.pleasureVision)}</textarea>
            </div>
            <div class="pt-field">
              <label class="pt-label" for="lp-pain">The Cost (Pain) — If you let this slide, what stays the same and what do you lose?</label>
              <textarea id="lp-pain" class="pt-textarea" placeholder="Another semester watching the same draft sit untouched...">${esc(d.painVision)}</textarea>
            </div>
            <div id="lp-step4-err" class="pt-alert pt-alert-danger" style="display:none;"></div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn" data-lp-step="3">&larr; Back</button>
              <button type="button" class="pt-btn pt-btn-success" id="lp-lock-sprint">Lock In 12-Week Sprint</button>
              ${active ? '<button type="button" class="pt-btn pt-btn-ghost" id="lp-cancel-edit">Cancel Edit</button>' : ''}
            </div>
          </div>`;
      }

      return `
        <section class="pt-card pt-stack">
          <div class="pt-stepper">
            ${stepLabels.map((s) => `
              <button type="button" class="pt-step-pill ${step === s.n ? 'is-active' : step > s.n ? 'is-done' : ''}" data-lp-step="${s.n}">
                ${esc(s.label)}
              </button>`).join('')}
          </div>
          ${stepBody}
        </section>`;
    }

    function renderWeeklyTab() {
      const wd = state.weeklyDraft;
      const stats = lpSprintStats(state.activeSprint);
      const latestPlan = state.weeklyPlans[0] || null;
      const monFri = lpWeekMonFri();
      const todayStr = todayISO();
      const woopDoneCount = monFri.filter((d) => state.dailyWoops.some((w) => w.date === d.iso)).length;

      return `
        <section class="pt-card pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div class="pt-badge pt-badge-accent">10–15 Minute Sunday Ritual</div>
              <h2 class="pt-card-title" style="margin-top:8px;">5-Step Weekly Strategy</h2>
              <p class="pt-small">${state.activeSprint ? `Linked to Sprint Week ${stats.currentWeek}/12: "${esc(state.activeSprint.goal)}"` : 'Standalone Weekly Plan (works with or without a 12-Week Sprint).'}</p>
            </div>
            <span class="pt-badge ${woopDoneCount >= 4 ? 'pt-badge-success' : 'pt-badge-neutral'}">Mon–Fri Daily WOOP: ${woopDoneCount}/5</span>
          </div>

          <div class="pt-card-subtle pt-stack" style="gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <strong>This Week's Mon–Fri Daily WOOP (Wish · Outcome · Obstacle · Plan)</strong>
              <span class="pt-small">Click any day to log or review its Daily WOOP</span>
            </div>
            <div class="pt-lp-woop-strip">
              ${monFri.map((d) => {
                const entry = state.dailyWoops.find((w) => w.date === d.iso);
                const isToday = d.iso === todayStr;
                return `
                  <button type="button" class="pt-lp-woop-day ${entry ? 'is-done' : ''} ${isToday ? 'is-today' : ''}" data-lp-woop-day="${esc(d.iso)}">
                    <div style="display:flex;justify-content:space-between;width:100%;align-items:center;">
                      <strong>${d.label}</strong>
                      <span class="pt-small">${entry ? '✓' : '○'}</span>
                    </div>
                    <div class="pt-small">${esc(d.shortDate)}</div>
                    <div class="pt-small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">
                      ${entry ? esc(entry.wish.slice(0, 26)) + (entry.wish.length > 26 ? '…' : '') : 'Not logged'}
                    </div>
                  </button>`;
              }).join('')}
            </div>
          </div>

          <div class="pt-lp-step-section">
            <div class="pt-lp-step-title">Step 1 · Weekly Reflection</div>
            <div class="pt-field">
              <label class="pt-label">Did you achieve last week's milestone?</label>
              <div class="pt-btn-row">
                ${['Yes', 'Partially', 'No', 'First week'].map((opt) => `
                  <label class="pt-radio-card" style="padding:7px 12px;">
                    <input type="radio" name="lp-wk-status" value="${esc(opt)}" ${wd.lastWeekStatus === opt ? 'checked' : ''} />
                    <span>${esc(opt)}</span>
                  </label>`).join('')}
              </div>
            </div>
            <div class="pt-grid-2">
              <div class="pt-field">
                <label class="pt-label" for="lp-wk-worked">What worked well?</label>
                <textarea id="lp-wk-worked" class="pt-textarea" placeholder="Protected morning blocks, phone in another room...">${esc(wd.workedWell)}</textarea>
              </div>
              <div class="pt-field">
                <label class="pt-label" for="lp-wk-improve">What can you improve this week?</label>
                <textarea id="lp-wk-improve" class="pt-textarea" placeholder="Decline unessential meetings before noon...">${esc(wd.improveNext)}</textarea>
              </div>
            </div>
          </div>

          <div class="pt-lp-step-section">
            <div class="pt-lp-step-title">Step 2 · Weekly Milestone (Required)</div>
            <div class="pt-field">
              <label class="pt-label" for="lp-wk-milestone">What specific progress will you make this week?</label>
              <input id="lp-wk-milestone" type="text" class="pt-input" value="${esc(wd.milestone)}" placeholder="e.g., Complete full draft of Results section + 2 figures" />
            </div>
          </div>

          <div class="pt-lp-step-section">
            <div class="pt-lp-step-title">Step 3 · Visualize Success (Required)</div>
            <div class="pt-field">
              <label class="pt-label" for="lp-wk-visualize">Close your eyes. Imagine achieving this milestone on Friday. How will it feel?</label>
              <textarea id="lp-wk-visualize" class="pt-textarea" placeholder="Relief, momentum, entering the weekend without lingering guilt...">${esc(wd.visualize)}</textarea>
            </div>
          </div>

          <div class="pt-lp-step-section">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div class="pt-lp-step-title">Steps 4 &amp; 5 · Barriers &amp; 1-to-1 IF–THEN Plans (1–5)</div>
              ${wd.barriers.length < 5 ? '<button type="button" class="pt-btn pt-btn-sm" id="lp-add-barrier">+ Add Barrier</button>' : ''}
            </div>
            <p class="pt-small">Focus on internal obstacles (avoidance, email checking, perfectionism) and pair each with an automatic IF–THEN plan.</p>
            <div class="pt-stack" style="gap:10px;">
              ${wd.barriers.map((b, i) => {
                const pair = wd.ifThenPlans[i] || { ifPart: '', thenPart: '' };
                return `
                  <div class="pt-ifthen-row">
                    <div class="pt-field">
                      <div class="pt-field-head">
                        <label class="pt-label">Barrier #${i + 1} (IF trigger)</label>
                        ${wd.barriers.length > 1 ? `<button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-lp-rm-barrier="${i}">Remove</button>` : ''}
                      </div>
                      <input type="text" class="pt-input" data-lp-barrier="${i}" value="${esc(b)}" placeholder="e.g., Feel dread opening messy data" />
                    </div>
                    <div class="pt-field">
                      <label class="pt-label">THEN I will... (specific action)</label>
                      <input type="text" class="pt-input" data-lp-then="${i}" value="${esc(pair.thenPart)}" placeholder="e.g., open only Table 1 and run 1 summary script for 15 min" />
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>

          <div id="lp-wk-err" class="pt-alert pt-alert-danger" style="display:none;"></div>
          <div class="pt-btn-row">
            <button type="button" class="pt-btn pt-btn-primary" id="lp-save-weekly">Save Weekly Strategy</button>
          </div>
        </section>

        ${latestPlan ? `
          <section class="pt-card pt-zone-results pt-stack">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <h3 class="pt-card-title" style="margin:0;">Latest Saved Weekly Strategy (${esc(formatDateNice(latestPlan.date))})</h3>
              <span class="pt-badge pt-badge-success">Week ${latestPlan.weekNum || 1}</span>
            </div>
            <div class="pt-serif-prose"><strong>Milestone:</strong> ${esc(latestPlan.milestone)}</div>
            <div class="pt-small"><strong>Visualization:</strong> ${esc(latestPlan.visualize)}</div>
            <div class="pt-stack" style="gap:6px;">
              ${latestPlan.ifThenPlans.map((p) => `
                <div class="pt-card-subtle"><strong>IF</strong> ${esc(p.ifPart)} &rarr; <strong>THEN</strong> I will ${esc(p.thenPart)}</div>`).join('')}
            </div>
          </section>` : ''}`;
    }

    function dailyCardHtml(dd) {
      const hasCard = Boolean(dd.wish && dd.wish.trim());
      if (!hasCard) return '';
      const exportSummary = `DAILY WOOP (${dd.date})\nWish: ${dd.wish}\nOutcome: ${dd.outcome || '-'}\nObstacle: ${dd.obstacle || '-'}\nPlan: IF ${dd.planIf || dd.obstacle || '...'} THEN I will ${dd.planThen || '...'}`;
      return `
        <section class="pt-woop-export-card pt-stack" style="gap:10px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
            <strong class="pt-kicker" style="color:var(--accent);">Daily WOOP Summary Card · ${esc(formatDateNice(dd.date))}</strong>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn pt-btn-sm" id="lp-copy-woop">Copy Card</button>
              <button type="button" class="pt-btn pt-btn-sm" id="lp-dl-woop-md">Download .md</button>
              <button type="button" class="pt-btn pt-btn-sm" id="lp-dl-woop-svg">Download Card (.svg)</button>
            </div>
          </div>
          <div class="pt-woop-export-line"><span class="pt-kicker">W (Wish):</span> ${esc(dd.wish)}</div>
          <div class="pt-woop-export-line"><span class="pt-kicker">O (Outcome):</span> ${esc(dd.outcome || '—')}</div>
          <div class="pt-woop-export-line"><span class="pt-kicker">O (Obstacle):</span> ${esc(dd.obstacle || '—')}</div>
          <div class="pt-woop-export-line"><span class="pt-kicker">P (Plan):</span> IF ${esc(dd.planIf || dd.obstacle || '...')} &rarr; THEN I will ${esc(dd.planThen || '...')}</div>
          <textarea id="lp-woop-copy-src" class="sr-only" readonly>${esc(exportSummary)}</textarea>
        </section>`;
    }

    function renderDailyTab() {
      const dd = state.dailyDraft;
      const savedBanner = dailySavedToast ? '<span class="pt-badge pt-badge-success">Saved for ' + esc(formatDateNice(dd.date)) + '</span>' : '';

      return `
        <section class="pt-card pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div class="pt-badge pt-badge-accent">2–5 Minute Morning Ritual</div>
              <h2 class="pt-card-title" style="margin-top:8px;">Daily WOOP (Wish · Outcome · Obstacle · Plan)</h2>
              <p class="pt-small" style="margin:0;">Based on Mental Contrasting with Implementation Intentions (MCII).</p>
            </div>
            <input type="date" id="lp-daily-date" class="pt-input" style="max-width:170px;" value="${esc(dd.date || todayISO())}" />
          </div>

          <div class="pt-card-subtle pt-stack" style="gap:10px;">
            <strong>Yesterday's Check-in</strong>
            <div class="pt-btn-row">
              ${[
                { v: 'Yes', l: '👍 Yes' },
                { v: 'Partially', l: '🤏 Partially' },
                { v: 'No', l: '👎 No' },
                { v: 'First day', l: 'First day' }
              ].map((opt) => `
                <label class="pt-radio-card" style="padding:7px 12px;">
                  <input type="radio" name="lp-yest-status" value="${esc(opt.v)}" ${dd.yesterdayStatus === opt.v ? 'checked' : ''} />
                  <span>${opt.l}</span>
                </label>`).join('')}
            </div>
            <div class="pt-field">
              <label class="pt-label" for="lp-yest-take">One takeaway from yesterday?</label>
              <input id="lp-yest-take" type="text" class="pt-input" value="${esc(dd.yesterdayTakeaway)}" placeholder="What helped or got in the way?" />
            </div>
          </div>

          <div class="pt-grid-2">
            <div class="pt-field">
              <label class="pt-label" for="lp-woop-w">W · Wish (Required)</label>
              <textarea id="lp-woop-w" class="pt-textarea" placeholder="One specific goal for today toward your LaunchPad goal...">${esc(dd.wish)}</textarea>
            </div>
            <div class="pt-field">
              <label class="pt-label" for="lp-woop-o1">O · Outcome</label>
              <textarea id="lp-woop-o1" class="pt-textarea" placeholder="Best result you dare to dream from achieving this?">${esc(dd.outcome)}</textarea>
            </div>
            <div class="pt-field">
              <label class="pt-label" for="lp-woop-o2">O · Obstacle (Internal)</label>
              <textarea id="lp-woop-o2" class="pt-textarea" placeholder="What internal obstacle could stop you today?">${esc(dd.obstacle)}</textarea>
            </div>
            <div class="pt-stack" style="gap:8px;">
              <div class="pt-field">
                <label class="pt-label" for="lp-woop-p1">P · Plan — IF [this obstacle shows up...]</label>
                <input id="lp-woop-p1" type="text" class="pt-input" value="${esc(dd.planIf)}" placeholder="I feel the urge to check email first..." />
              </div>
              <div class="pt-field">
                <label class="pt-label" for="lp-woop-p2">THEN I will [specific action...]</label>
                <input id="lp-woop-p2" type="text" class="pt-input" value="${esc(dd.planThen)}" placeholder="put my phone in the hallway and write 150 words..." />
              </div>
            </div>
          </div>

          <div id="lp-daily-err" class="pt-alert pt-alert-danger" style="display:none;"></div>
          <div class="pt-btn-row">
            <button type="button" class="pt-btn pt-btn-primary" id="lp-save-daily">Save Daily WOOP</button>
            ${savedBanner}
          </div>
        </section>

        <div id="lp-woop-live-wrap">${dailyCardHtml(dd)}</div>`;
    }

    function renderMonthlyTab() {
      const md = state.monthlyDraft;
      const stats = lpSprintStats(state.activeSprint);
      const windows = {
        1: 'Recommended window: Weeks 4–5',
        2: 'Recommended window: Weeks 8–9',
        3: 'Recommended window: Weeks 11–12'
      };
      return `
        <section class="pt-card pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Monthly Reflection Check-in</h2>
              <p class="pt-small">${esc(windows[md.monthNum])}${stats ? ` (You are currently in Week ${stats.currentWeek}/12)` : ''}</p>
            </div>
            <select id="lp-month-select" class="pt-select" style="max-width:210px;">
              <option value="1" ${Number(md.monthNum) === 1 ? 'selected' : ''}>Month 1 (Weeks 1–4)</option>
              <option value="2" ${Number(md.monthNum) === 2 ? 'selected' : ''}>Month 2 (Weeks 5–8)</option>
              <option value="3" ${Number(md.monthNum) === 3 ? 'selected' : ''}>Month 3 (Weeks 9–12)</option>
            </select>
          </div>

          <div class="pt-field">
            <label class="pt-label" for="lp-m-q1">1. What choices did you make about how, when, or where you worked in the last 4 weeks? What did you learn about what works for you?</label>
            <textarea id="lp-m-q1" class="pt-textarea">${esc(md.q1)}</textarea>
          </div>
          <div class="pt-field">
            <label class="pt-label" for="lp-m-q2">2. What is one thing you can do now that you couldn't do, or didn't believe you could, 4 weeks ago?</label>
            <textarea id="lp-m-q2" class="pt-textarea">${esc(md.q2)}</textarea>
          </div>
          <div class="pt-field">
            <label class="pt-label" for="lp-m-q3">3. Who supported your progress, or who did you share it with? If nobody, what held you back from sharing?</label>
            <textarea id="lp-m-q3" class="pt-textarea">${esc(md.q3)}</textarea>
          </div>

          <div id="lp-monthly-err" class="pt-alert pt-alert-danger" style="display:none;"></div>
          <div class="pt-btn-row">
            <button type="button" class="pt-btn pt-btn-primary" id="lp-save-monthly">Save Monthly Check-in</button>
          </div>
        </section>`;
    }

    function renderArchiveTab() {
      return `
        <section class="pt-card pt-stack">
          <h2 class="pt-card-title" style="margin:0;">LaunchPad Archive</h2>
          <div>
            <strong>Completed / Archived 12-Week Sprints (${state.archivedSprints.length})</strong>
            <div class="pt-stack" style="gap:8px;margin-top:8px;">
              ${state.archivedSprints.length ? state.archivedSprints.map((s) => `
                <div class="pt-card-subtle" style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                  <div>
                    <strong>${esc(s.goal)}</strong>
                    <div class="pt-small">${esc(formatDateNice(s.startDate))} – ${esc(formatDateNice(s.endDate))}</div>
                  </div>
                  <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-lp-del-arch="sprint:${esc(s.id)}">Delete</button>
                </div>`).join('') : '<p class="pt-small">No archived sprints yet.</p>'}
            </div>
          </div>

          <div>
            <strong>Weekly Plans (${state.weeklyPlans.length})</strong>
            <div class="pt-stack" style="gap:8px;margin-top:8px;">
              ${state.weeklyPlans.length ? state.weeklyPlans.map((p) => `
                <div class="pt-card-subtle" style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                  <div>
                    <strong>${esc(formatDateNice(p.date))} · Week ${p.weekNum || 1}:</strong> ${esc(p.milestone)}
                    <div class="pt-small">Last week: ${esc(p.lastWeekStatus)} · IF-THEN rules: ${p.ifThenPlans.length}</div>
                  </div>
                  <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-lp-del-arch="weekly:${esc(p.id)}">Delete</button>
                </div>`).join('') : '<p class="pt-small">No weekly plans saved yet.</p>'}
            </div>
          </div>

          <div>
            <strong>Daily WOOP Log (${state.dailyWoops.length})</strong>
            <div class="pt-stack" style="gap:8px;margin-top:8px;">
              ${state.dailyWoops.length ? state.dailyWoops.map((w) => `
                <div class="pt-card-subtle" style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                  <div>
                    <strong>${esc(formatDateNice(w.date))} · Wish:</strong> ${esc(w.wish)}
                    <div class="pt-small">IF ${esc(w.planIf || w.obstacle || '...')} &rarr; THEN ${esc(w.planThen || '...')}</div>
                  </div>
                  <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-lp-del-arch="woop:${esc(w.id)}">Delete</button>
                </div>`).join('') : '<p class="pt-small">No daily WOOP entries saved yet.</p>'}
            </div>
          </div>

          <div>
            <strong>Monthly Check-ins (${state.monthlyReflections.length})</strong>
            <div class="pt-stack" style="gap:8px;margin-top:8px;">
              ${state.monthlyReflections.length ? state.monthlyReflections.map((m) => `
                <div class="pt-card-subtle" style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                  <div>
                    <strong>Month ${m.monthNum} (${esc(formatDateNice(m.date))})</strong>
                    <div class="pt-small"><strong>Learned:</strong> ${esc(m.q1 || '—')}</div>
                    <div class="pt-small"><strong>New capability:</strong> ${esc(m.q2 || '—')}</div>
                    <div class="pt-small"><strong>Support / Sharing:</strong> ${esc(m.q3 || '—')}</div>
                  </div>
                  <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-lp-del-arch="monthly:${esc(m.id)}">Delete</button>
                </div>`).join('') : '<p class="pt-small">No monthly check-ins saved yet.</p>'}
            </div>
          </div>
        </section>`;
    }

    function paint() {
      clearPrimeTimer();
      const tabs = [
        { id: 'sprint', label: '12-Week Sprint' },
        { id: 'weekly', label: 'Weekly Plan' },
        { id: 'daily', label: 'Daily WOOP' },
        { id: 'monthly', label: 'Monthly Check-in' },
        { id: 'archive', label: 'Archive' }
      ];
      let contentHtml = '';
      if (state.subTab === 'sprint') contentHtml = renderSprintTab();
      else if (state.subTab === 'weekly') contentHtml = renderWeeklyTab();
      else if (state.subTab === 'daily') contentHtml = renderDailyTab();
      else if (state.subTab === 'monthly') contentHtml = renderMonthlyTab();
      else contentHtml = renderArchiveTab();

      bodyEl.innerHTML = `
        <div class="pt-subtabs" role="tablist">
          ${tabs.map((t) => `<button type="button" class="pt-subtab ${state.subTab === t.id ? 'is-active' : ''}" data-lp-tab="${t.id}">${t.label}</button>`).join('')}
        </div>
        ${contentHtml}
      `;

      bodyEl.querySelectorAll('[data-lp-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.subTab = btn.getAttribute('data-lp-tab');
          save();
          paint();
        });
      });

      // Sprint listeners
      bodyEl.querySelectorAll('[data-lp-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = Number(btn.getAttribute('data-lp-step'));
          if (target >= 3 && (state.draftSprint.goal || '').trim().length < 10) {
            sprintStepErr = 'Write at least 10 characters for your 12-week goal before moving to Steps 3–4.';
            state.wizardStep = 2;
            save();
            paint();
            return;
          }
          sprintStepErr = '';
          state.wizardStep = target;
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-lp-prime]').forEach((chk) => {
        chk.addEventListener('change', () => {
          state.primeChecks[Number(chk.getAttribute('data-lp-prime'))] = chk.checked;
          save();
        });
      });

      const primeToggle = bodyEl.querySelector('#lp-prime-toggle');
      if (primeToggle) {
        const clock = bodyEl.querySelector('#lp-prime-clock');
        primeToggle.addEventListener('click', () => {
          if (primeInterval) {
            clearPrimeTimer();
            primeToggle.textContent = 'Resume 90s';
            return;
          }
          if (primeSeconds <= 0) primeSeconds = 90;
          primeToggle.textContent = 'Pause';
          primeInterval = setInterval(() => {
            if (!bodyEl.isConnected) { clearPrimeTimer(); return; }
            primeSeconds = Math.max(0, primeSeconds - 1);
            const mm = String(Math.floor(primeSeconds / 60)).padStart(2, '0');
            const ss = String(primeSeconds % 60).padStart(2, '0');
            clock.textContent = `${mm}:${ss}`;
            if (primeSeconds === 0) {
              clearPrimeTimer();
              primeToggle.textContent = 'State Primed!';
            }
          }, 1000);
        });
      }

      const goalInput = bodyEl.querySelector('#lp-goal-input');
      if (goalInput) {
        goalInput.addEventListener('input', () => {
          state.draftSprint.goal = goalInput.value;
          save();
        });
      }

      const useEx = bodyEl.querySelector('#lp-use-example');
      if (useEx && goalInput) {
        useEx.addEventListener('click', () => {
          goalInput.value = 'I will submit a first-author paper to CHI 2027 by June 1st, completing 3 protected Power Blocks per week.';
          state.draftSprint.goal = goalInput.value;
          save();
        });
      }

      const startDateEl = bodyEl.querySelector('#lp-start-date');
      if (startDateEl) {
        startDateEl.addEventListener('change', () => {
          state.draftSprint.startDate = startDateEl.value || todayISO();
          const prev = bodyEl.querySelector('#lp-end-preview');
          if (prev) prev.textContent = formatDateNice(addDaysISO(state.draftSprint.startDate, 84));
          save();
        });
      }

      const toStep3 = bodyEl.querySelector('#lp-to-step3');
      if (toStep3) {
        toStep3.addEventListener('click', () => {
          if ((state.draftSprint.goal || '').trim().length < 10) {
            const err = bodyEl.querySelector('#lp-step2-err');
            err.textContent = 'Write at least 10 characters for your 12-week goal before moving to the rubric check.';
            err.style.display = 'block';
            return;
          }
          sprintStepErr = '';
          state.wizardStep = 3;
          save();
          paint();
        });
      }

      bodyEl.querySelectorAll('[data-lp-rubric]').forEach((sel) => {
        sel.addEventListener('change', () => {
          state.draftSprint.rubric[sel.getAttribute('data-lp-rubric')] = sel.value;
          save();
        });
      });

      const plEl = bodyEl.querySelector('#lp-pleasure');
      if (plEl) plEl.addEventListener('input', () => { state.draftSprint.pleasureVision = plEl.value; save(); });
      const pnEl = bodyEl.querySelector('#lp-pain');
      if (pnEl) pnEl.addEventListener('input', () => { state.draftSprint.painVision = pnEl.value; save(); });

      const lockBtn = bodyEl.querySelector('#lp-lock-sprint');
      if (lockBtn) {
        lockBtn.addEventListener('click', () => {
          const d = state.draftSprint;
          const err = bodyEl.querySelector('#lp-step4-err');
          if ((d.goal || '').trim().length < 10) {
            sprintStepErr = 'Write at least 10 characters for your 12-week goal in Step 2 before locking in your sprint.';
            state.wizardStep = 2;
            save();
            paint();
            return;
          }
          if (!d.pleasureVision.trim() || !d.painVision.trim()) {
            err.textContent = 'Fill in both The Vision (Pleasure) and The Cost (Pain) to anchor your sprint.';
            err.style.display = 'block';
            return;
          }
          const start = d.startDate || todayISO();
          state.activeSprint = {
            id: state.activeSprint ? state.activeSprint.id : uid('sprint'),
            goal: d.goal.trim(),
            startDate: start,
            endDate: addDaysISO(start, 84),
            pleasureVision: d.pleasureVision.trim(),
            painVision: d.painVision.trim(),
            rubric: { ...d.rubric }
          };
          state.editingSprint = false;
          sprintStepErr = '';
          save();
          paint();
        });
      }

      const cancelEdit = bodyEl.querySelector('#lp-cancel-edit');
      if (cancelEdit) {
        cancelEdit.addEventListener('click', () => { state.editingSprint = false; save(); paint(); });
      }

      const editSprintBtn = bodyEl.querySelector('#lp-edit-sprint');
      if (editSprintBtn && state.activeSprint) {
        editSprintBtn.addEventListener('click', () => {
          state.draftSprint = {
            goal: state.activeSprint.goal,
            startDate: state.activeSprint.startDate,
            rubric: { ...(state.activeSprint.rubric || lpDefaultState().draftSprint.rubric) },
            pleasureVision: state.activeSprint.pleasureVision,
            painVision: state.activeSprint.painVision
          };
          state.editingSprint = true;
          state.wizardStep = 2;
          save();
          paint();
        });
      }

      const goDaily = bodyEl.querySelector('#lp-go-daily');
      if (goDaily) goDaily.addEventListener('click', () => { state.subTab = 'daily'; save(); paint(); });

      const archSprint = bodyEl.querySelector('#lp-archive-sprint');
      if (archSprint && state.activeSprint) {
        archSprint.addEventListener('click', () => {
          state.archivedSprints.unshift({ ...state.activeSprint, archivedAt: todayISO() });
          state.activeSprint = null;
          state.draftSprint = lpDefaultState().draftSprint;
          state.wizardStep = 1;
          save();
          paint();
        });
      }

      // Weekly Plan listeners
      bodyEl.querySelectorAll('[data-lp-woop-day]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const iso = btn.getAttribute('data-lp-woop-day');
          const existing = state.dailyWoops.find((w) => w.date === iso);
          if (existing) {
            state.dailyDraft = { ...existing };
          } else {
            state.dailyDraft = { ...lpDefaultState().dailyDraft, date: iso };
          }
          dailySavedToast = false;
          state.subTab = 'daily';
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('input[name="lp-wk-status"]').forEach((r) => {
        r.addEventListener('change', () => { state.weeklyDraft.lastWeekStatus = r.value; save(); });
      });
      const wkWorked = bodyEl.querySelector('#lp-wk-worked');
      if (wkWorked) wkWorked.addEventListener('input', () => { state.weeklyDraft.workedWell = wkWorked.value; save(); });
      const wkImp = bodyEl.querySelector('#lp-wk-improve');
      if (wkImp) wkImp.addEventListener('input', () => { state.weeklyDraft.improveNext = wkImp.value; save(); });
      const wkMil = bodyEl.querySelector('#lp-wk-milestone');
      if (wkMil) wkMil.addEventListener('input', () => { state.weeklyDraft.milestone = wkMil.value; save(); });
      const wkVis = bodyEl.querySelector('#lp-wk-visualize');
      if (wkVis) wkVis.addEventListener('input', () => { state.weeklyDraft.visualize = wkVis.value; save(); });

      bodyEl.querySelectorAll('[data-lp-barrier]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const i = Number(inp.getAttribute('data-lp-barrier'));
          state.weeklyDraft.barriers[i] = inp.value;
          state.weeklyDraft.ifThenPlans[i] = state.weeklyDraft.ifThenPlans[i] || { ifPart: '', thenPart: '' };
          state.weeklyDraft.ifThenPlans[i].ifPart = inp.value;
          save();
        });
      });

      bodyEl.querySelectorAll('[data-lp-then]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const i = Number(inp.getAttribute('data-lp-then'));
          state.weeklyDraft.ifThenPlans[i] = state.weeklyDraft.ifThenPlans[i] || { ifPart: state.weeklyDraft.barriers[i] || '', thenPart: '' };
          state.weeklyDraft.ifThenPlans[i].thenPart = inp.value;
          save();
        });
      });

      const addBar = bodyEl.querySelector('#lp-add-barrier');
      if (addBar) {
        addBar.addEventListener('click', () => {
          if (state.weeklyDraft.barriers.length < 5) {
            state.weeklyDraft.barriers.push('');
            state.weeklyDraft.ifThenPlans.push({ ifPart: '', thenPart: '' });
            save();
            paint();
          }
        });
      }

      bodyEl.querySelectorAll('[data-lp-rm-barrier]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-lp-rm-barrier'));
          state.weeklyDraft.barriers.splice(idx, 1);
          state.weeklyDraft.ifThenPlans.splice(idx, 1);
          save();
          paint();
        });
      });

      const saveWk = bodyEl.querySelector('#lp-save-weekly');
      if (saveWk) {
        saveWk.addEventListener('click', () => {
          const wd = state.weeklyDraft;
          const partialPair = wd.ifThenPlans.some((p) => (p.ifPart.trim() && !p.thenPart.trim()) || (!p.ifPart.trim() && p.thenPart.trim()));
          const validPairs = wd.ifThenPlans.filter((p) => p.ifPart.trim() && p.thenPart.trim());
          const wkErr = bodyEl.querySelector('#lp-wk-err');
          if (!wd.milestone.trim() || !wd.visualize.trim() || validPairs.length === 0) {
            wkErr.textContent = 'Please complete your Weekly Milestone, Visualize Success, and at least 1 complete IF–THEN pair.';
            wkErr.style.display = 'block';
            return;
          }
          if (partialPair) {
            wkErr.textContent = 'One of your IF–THEN rows is half-empty. Complete both Barrier (IF) and Action (THEN) or remove the incomplete row.';
            wkErr.style.display = 'block';
            return;
          }
          const spStats = lpSprintStats(state.activeSprint);
          state.weeklyPlans.unshift({
            id: uid('wp'),
            date: todayISO(),
            sprintId: state.activeSprint ? state.activeSprint.id : null,
            weekNum: spStats ? spStats.currentWeek : state.weeklyPlans.length + 1,
            lastWeekStatus: wd.lastWeekStatus,
            workedWell: wd.workedWell.trim(),
            improveNext: wd.improveNext.trim(),
            milestone: wd.milestone.trim(),
            visualize: wd.visualize.trim(),
            ifThenPlans: validPairs
          });
          save();
          paint();
        });
      }

      // Daily WOOP listeners (live-updating Summary Card without losing input focus)
      function bindWoopCardActions() {
        const copyWoop = bodyEl.querySelector('#lp-copy-woop');
        if (copyWoop) {
          copyWoop.addEventListener('click', () => {
            const src = bodyEl.querySelector('#lp-woop-copy-src');
            if (src) copyWithFeedback(src.value, copyWoop);
          });
        }
        const dlWoopMd = bodyEl.querySelector('#lp-dl-woop-md');
        if (dlWoopMd) {
          dlWoopMd.addEventListener('click', () => {
            const dd = state.dailyDraft;
            const mdText = `# Daily WOOP — ${dd.date}\n\n- **Wish:** ${dd.wish}\n- **Outcome:** ${dd.outcome || '—'}\n- **Obstacle:** ${dd.obstacle || '—'}\n- **Plan:** IF ${dd.planIf || dd.obstacle || '...'} THEN I will ${dd.planThen || '...'}\n\n## Yesterday Check-in\n- Completed: ${dd.yesterdayStatus}\n- Takeaway: ${dd.yesterdayTakeaway || '—'}\n`;
            downloadFile(`daily-woop-${dd.date}.md`, mdText, 'text/markdown;charset=utf-8');
          });
        }
        const dlWoopSvg = bodyEl.querySelector('#lp-dl-woop-svg');
        if (dlWoopSvg) {
          dlWoopSvg.addEventListener('click', () => {
            const dd = state.dailyDraft;
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420"><rect width="800" height="420" rx="18" fill="#0f172a"/><text x="44" y="56" fill="#93c5fd" font-family="sans-serif" font-size="16" font-weight="700">LAUNCHPAD DAILY WOOP · ${esc(dd.date)}</text><text x="44" y="110" fill="#f8fafc" font-family="Georgia,serif" font-size="24" font-weight="700">Wish: ${esc(dd.wish.slice(0, 62))}</text><text x="44" y="170" fill="#cbd5e1" font-family="sans-serif" font-size="16">Outcome: ${esc((dd.outcome || '—').slice(0, 75))}</text><text x="44" y="220" fill="#cbd5e1" font-family="sans-serif" font-size="16">Obstacle: ${esc((dd.obstacle || '—').slice(0, 75))}</text><rect x="44" y="260" width="712" height="110" rx="12" fill="#1e293b" stroke="#3b82f6"/><text x="64" y="298" fill="#93c5fd" font-family="sans-serif" font-size="14" font-weight="700">IMPLEMENTATION INTENTION</text><text x="64" y="334" fill="#ffffff" font-family="sans-serif" font-size="17">IF ${esc((dd.planIf || dd.obstacle || '...').slice(0, 65))} → THEN ${esc((dd.planThen || '...').slice(0, 65))}</text></svg>`;
            downloadFile(`daily-woop-${dd.date}.svg`, svg, 'image/svg+xml;charset=utf-8');
          });
        }
      }

      function refreshLiveWoopCard() {
        const wrap = bodyEl.querySelector('#lp-woop-live-wrap');
        if (!wrap) return;
        wrap.innerHTML = dailyCardHtml(state.dailyDraft);
        bindWoopCardActions();
      }

      const dDate = bodyEl.querySelector('#lp-daily-date');
      if (dDate) {
        dDate.addEventListener('change', () => {
          const nextDate = dDate.value || todayISO();
          const existing = state.dailyWoops.find((w) => w.date === nextDate);
          if (existing) {
            state.dailyDraft = { ...existing };
          } else {
            state.dailyDraft.date = nextDate;
          }
          dailySavedToast = false;
          save();
          paint();
        });
      }
      bodyEl.querySelectorAll('input[name="lp-yest-status"]').forEach((r) => {
        r.addEventListener('change', () => { state.dailyDraft.yesterdayStatus = r.value; save(); });
      });
      const yTake = bodyEl.querySelector('#lp-yest-take');
      if (yTake) yTake.addEventListener('input', () => { state.dailyDraft.yesterdayTakeaway = yTake.value; save(); });
      const wW = bodyEl.querySelector('#lp-woop-w');
      if (wW) wW.addEventListener('input', () => { state.dailyDraft.wish = wW.value; dailySavedToast = false; save(); refreshLiveWoopCard(); });
      const wO1 = bodyEl.querySelector('#lp-woop-o1');
      if (wO1) wO1.addEventListener('input', () => { state.dailyDraft.outcome = wO1.value; dailySavedToast = false; save(); refreshLiveWoopCard(); });
      const wO2 = bodyEl.querySelector('#lp-woop-o2');
      if (wO2) wO2.addEventListener('input', () => { state.dailyDraft.obstacle = wO2.value; dailySavedToast = false; save(); refreshLiveWoopCard(); });
      const wP1 = bodyEl.querySelector('#lp-woop-p1');
      if (wP1) wP1.addEventListener('input', () => { state.dailyDraft.planIf = wP1.value; dailySavedToast = false; save(); refreshLiveWoopCard(); });
      const wP2 = bodyEl.querySelector('#lp-woop-p2');
      if (wP2) wP2.addEventListener('input', () => { state.dailyDraft.planThen = wP2.value; dailySavedToast = false; save(); refreshLiveWoopCard(); });

      const saveDaily = bodyEl.querySelector('#lp-save-daily');
      if (saveDaily) {
        saveDaily.addEventListener('click', () => {
          const dd = state.dailyDraft;
          if (!dd.wish.trim()) {
            const err = bodyEl.querySelector('#lp-daily-err');
            err.textContent = 'Enter your Wish for today before saving.';
            err.style.display = 'block';
            return;
          }
          const existingIdx = state.dailyWoops.findIndex((w) => w.date === dd.date);
          const entry = { ...dd, id: existingIdx >= 0 ? state.dailyWoops[existingIdx].id : uid('woop'), savedAt: new Date().toISOString() };
          if (existingIdx >= 0) {
            state.dailyWoops[existingIdx] = entry;
          } else {
            state.dailyWoops.unshift(entry);
          }
          dailySavedToast = true;
          save();
          paint();
        });
      }

      bindWoopCardActions();

      // Monthly Check-in listeners
      const mSel = bodyEl.querySelector('#lp-month-select');
      if (mSel) mSel.addEventListener('change', () => { state.monthlyDraft.monthNum = Number(mSel.value); save(); paint(); });
      const mq1 = bodyEl.querySelector('#lp-m-q1');
      if (mq1) mq1.addEventListener('input', () => { state.monthlyDraft.q1 = mq1.value; save(); });
      const mq2 = bodyEl.querySelector('#lp-m-q2');
      if (mq2) mq2.addEventListener('input', () => { state.monthlyDraft.q2 = mq2.value; save(); });
      const mq3 = bodyEl.querySelector('#lp-m-q3');
      if (mq3) mq3.addEventListener('input', () => { state.monthlyDraft.q3 = mq3.value; save(); });
      const saveMonthly = bodyEl.querySelector('#lp-save-monthly');
      if (saveMonthly) {
        saveMonthly.addEventListener('click', () => {
          const md = state.monthlyDraft;
          if (!md.q1.trim() && !md.q2.trim() && !md.q3.trim()) {
            const err = bodyEl.querySelector('#lp-monthly-err');
            err.textContent = 'Write at least one reflection response before saving your Monthly Check-in.';
            err.style.display = 'block';
            return;
          }
          state.monthlyReflections.unshift({ ...state.monthlyDraft, id: uid('mr'), date: todayISO() });
          state.monthlyDraft = { monthNum: state.monthlyDraft.monthNum, q1: '', q2: '', q3: '' };
          save();
          state.subTab = 'archive';
          paint();
        });
      }

      // Archive delete listeners
      bodyEl.querySelectorAll('[data-lp-del-arch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [kind, id] = btn.getAttribute('data-lp-del-arch').split(':');
          if (kind === 'sprint') state.archivedSprints = state.archivedSprints.filter((x) => x.id !== id);
          else if (kind === 'weekly') state.weeklyPlans = state.weeklyPlans.filter((x) => x.id !== id);
          else if (kind === 'woop') state.dailyWoops = state.dailyWoops.filter((x) => x.id !== id);
          else if (kind === 'monthly') state.monthlyReflections = state.monthlyReflections.filter((x) => x.id !== id);
          save();
          paint();
        });
      });
    }

    paint();
  }

  /* ========================================================================
     TOOL 3: FOCUS RADAR (Execution)
     ======================================================================== */
  const FR_FACTORS = [
    {
      key: 'biology',
      name: 'Biology',
      desc: 'Sleep, energy, nutrition, and how your body supports your focus',
      lessonId: 'c2-m2-l1',
      lessonLabel: 'Module 2: Biological Focus',
      questions: [
        { id: 'B1', text: 'How well have you been sleeping over the past week?', low: '1: Poorly, irregular sleep', high: '10: Consistently well-rested' },
        { id: 'B2', text: 'How would you rate your energy during the work day in general?', low: '1: Constantly drained', high: '10: Consistently energized' },
        { id: 'B3', text: 'Do you structure your day so that your hardest tasks happen when you have the most cognitive energy?', low: '1: Never, tasks are random', high: '10: Always, hard work goes first' }
      ]
    },
    {
      key: 'psychology',
      name: 'Psychology',
      desc: 'Journaling, walking, mental state management, and self-talk',
      lessonId: 'c2-m3-l1',
      lessonLabel: 'Module 3: Psychological Focus',
      questions: [
        { id: 'P1', text: 'How often do you write or journal about your work progress and mental state?', low: '1: Never', high: '10: Daily practice' },
        { id: 'P2', text: 'How often do you take walks without your phone during the workday?', low: '1: Never', high: '10: Daily habit' },
        { id: 'P3', text: 'When you feel stuck or overwhelmed, do you have reliable strategies to overcome this state?', low: '1: No strategies or tools', high: '10: I have reliable strategies' }
      ]
    },
    {
      key: 'environment',
      name: 'Environment',
      desc: 'Your workspace, noise, lighting, clutter, and access to nature',
      lessonId: 'c2-m4-l1',
      lessonLabel: 'Module 4: Environmental Focus',
      questions: [
        { id: 'E1', text: 'How clean and distraction-free is your workspace right now?', low: '1: Cluttered and chaotic', high: '10: Clean and intentional' },
        { id: 'E2', text: 'How intentionally have you designed your ambient environment (noise, lighting, temperature) for focused work?', low: '1: Just work wherever', high: '10: Carefully designed for focus' },
        { id: 'E3', text: 'How much access do you have to nature or outdoor space during your workday?', low: '1: Zero access', high: '10: I go outside daily' }
      ]
    },
    {
      key: 'behavior',
      name: 'Behavior',
      desc: 'Task chunking, triggers, phone management, and work session design',
      lessonId: 'c2-m5-l1',
      lessonLabel: 'Module 5: Behavioral Focus',
      questions: [
        { id: 'V1', text: 'When you sit down to work, do you have a clear trigger or prompt that signals "focus time"?', low: '1: No, I just hope I start', high: '10: Yes, I have a reliable prompt' },
        { id: 'V2', text: 'Do you break large tasks into small, specific chunks before starting?', low: '1: Never, I tackle the whole thing', high: '10: Always, I chunk everything' },
        { id: 'V3', text: 'Where is your phone during focused work sessions?', low: '1: Right next to me, notifications on', high: '10: In another room or completely off' }
      ]
    },
    {
      key: 'social',
      name: 'Social',
      desc: 'Boundaries, availability, interruptions, and peer support',
      lessonId: 'c2-m6-l1',
      lessonLabel: 'Module 6: Social Focus',
      questions: [
        { id: 'S1', text: 'Do the people around you (lab mates, supervisor, family) respect your focused work time?', low: '1: They interrupt constantly', high: '10: They fully respect my focus time' },
        { id: 'S2', text: 'How comfortable are you saying "not right now" when someone wants your attention during deep work?', low: '1: I never say no', high: '10: I set boundaries confidently' },
        { id: 'S3', text: 'Do you feel pressure to be constantly available (email, Slack, messages) during the workday?', low: '1: Yes, always on', high: '10: No, I control my availability' }
      ]
    }
  ];

  const FR_TAGLINES = {
    biology: {
      needs_attention: "Low energy is silent — it looks like laziness but it's physiology.",
      room_to_grow: "You're leaving cognitive hours on the table."
    },
    psychology: {
      needs_attention: 'Mental noise is the most expensive focus tax in academia.',
      room_to_grow: 'Clarity compounds. A sharper mental state multiplies everything else.'
    },
    environment: {
      needs_attention: 'Your workspace is costing you 2–3 hours of deep work a day.',
      room_to_grow: 'Small friction adds up. Your environment is making focus harder than it needs to be.'
    },
    behavior: {
      needs_attention: 'Without systems, willpower does all the work — and willpower runs out.',
      room_to_grow: "You're relying on motivation where habits would serve you better."
    },
    social: {
      needs_attention: "Interruptions don't just cost you the time — they cost you the recovery time too.",
      room_to_grow: 'Your boundaries are close, but still porous enough to drain focus.'
    }
  };

  const FR_QUICK_WINS = {
    biology: {
      needs_attention: [
        'Start tracking your sleep for one week. Just write down when you went to bed and when you woke up. Awareness alone shifts behavior.',
        'Drink a full glass of water before your first work session each morning. Dehydration is one of the most common causes of brain fog.',
        'Move your hardest task to the first 2 hours of your day when your cognitive energy is highest.'
      ],
      room_to_grow: [
        'Try a 10-minute non-sleep deep rest (NSDR) session after lunch. Search "NSDR" on YouTube for guided versions.',
        'Structure your calendar so that all meetings and easy tasks are in the afternoon, and your mornings are protected for deep work.',
        'If you feel your energy dipping, look up at the ceiling for 10-15 seconds. It triggers a wakefulness signal in your brain.',
        'Before a work session, stare at a single dot or point on your screen for 30 seconds. Cognitive focus follows visual focus — this primes your brain to lock in.'
      ],
      strong: [
        'You are doing well here. Keep protecting your sleep and energy. Consider fine-tuning your task distribution to match your energy peaks even more precisely.',
        'Experiment with your nutrition timing. Some people focus better fasting, some need a light snack. Run the experiment.'
      ]
    },
    psychology: {
      needs_attention: [
        'Start a 5-minute journaling practice: write for 5 minutes before your first work session and 5 minutes after. Just dump what is on your mind. No structure needed.',
        'Take one walk today without your phone. Even 10 minutes. Notice what your mind does when it has nothing to scroll.',
        'When you feel stuck, write the problem down on paper before trying to solve it. Getting it out of your head frees up cognitive space.',
        'Stop scrolling on your breaks. If you switch from work to TikTok or news, your brain never actually rests. Sit with nothing for 5 minutes — unoccupied rest is how your brain consolidates what you just learned.'
      ],
      room_to_grow: [
        'Connect your journaling to your goals. Each morning, write down your one focus target for the day and why it matters to you (not just what it is).',
        'Build a daily walk into your routine. Attach it to something you already do (e.g., after lunch, after dropping off your child). Make it a prompt.',
        'When you catch yourself in negative self-talk ("I can\'t focus," "I\'m a procrastinator"), write it down and then rewrite it as an experiment: "I haven\'t found what works for me yet."'
      ],
      strong: [
        'Keep journaling and walking. These compound over time. Consider adding a brief visualization practice before difficult work sessions: spend 60 seconds imagining yourself completing the task and how that will feel.'
      ]
    },
    environment: {
      needs_attention: [
        'Clear your desk right now. Remove everything that is not directly needed for your current task. Clutter on your desk is clutter in your attention.',
        'If your workspace is noisy, try working with intentional background noise (lo-fi music, brown noise, or a cafe ambience app). Uncontrolled noise is the enemy, not all noise.',
        'Try working facing a wall or a window with a long view. Anything that reduces visual distractions in your peripheral vision.'
      ],
      room_to_grow: [
        'Experiment with your lighting. Make sure your screen is not the brightest thing in the room and that you have some natural light if possible.',
        'If you cannot control your workspace (open lab, shared office), invest in noise-canceling headphones and create a "focus signal" your colleagues can see (e.g., headphones on = do not disturb).',
        'Get outside at least once during your workday, even briefly. Nature exposure is proven to restore attention.'
      ],
      strong: [
        'Your environment is working for you. Look for small tweaks: could your monitor be at a better height? Could you add a plant? Small environmental upgrades compound.'
      ]
    },
    behavior: {
      needs_attention: [
        'Before your next work session, write down the ONE specific thing you will work on and how long you will work on it. Not "write paper" but "write 100 words of the methods section in 30 minutes."',
        'Put your phone in another room during your next work block. Not on silent. Not face down. In another room. The physical presence of a phone degrades focus even when it is turned off.',
        'Create one reliable prompt that signals "focus time." It could be a specific playlist, a specific location, putting on a specific hat, or opening a specific app. Train yourself to associate that prompt with deep work.'
      ],
      room_to_grow: [
        'Start chunking every large task before you begin. Spend 5 minutes breaking it into pieces where each piece takes 30 minutes or less. Then do just one piece.',
        'Build a pre-work routine: a 2-minute sequence you always do before starting a focus block. Same sequence every time. This becomes your behavioral prompt.',
        'Track your focus sessions this week. After each one, rate it 1-10 in your journal. You will start seeing patterns in what helps and what hurts.'
      ],
      strong: [
        'Your behavioral systems are solid. Experiment with increasing the length or intensity of your focus blocks. If you are doing 30 minutes, try 45. If 45 is easy, try 60. Build gradually.'
      ]
    },
    social: {
      needs_attention: [
        'Practice saying "I am in the middle of focused work, can we talk at [specific time]?" once this week. You are not being rude. You are being a good colleague by doing good work.',
        'Turn off email and messaging notifications during your focus blocks. If people need you urgently, they will find you. Everything else can wait.',
        'Talk to one person in your lab or department about the idea of mutual "focus hours" where you agree not to interrupt each other. Shared boundaries are easier to maintain than solo ones.'
      ],
      room_to_grow: [
        'Block visible "focus time" in your shared calendar so colleagues can see when you are unavailable. This sets expectations without requiring a conversation every time.',
        'If you work remotely, consider closing all communication apps (Slack, email, Teams) during focus blocks. Log out, not just minimize.',
        'Identify your one biggest social focus disruptor (a chatty colleague, a demanding supervisor, constant emails). Design one specific strategy to reduce its impact this week.'
      ],
      strong: [
        'Your social boundaries are working. Consider whether you can help others in your group build similar boundaries. A team that respects focus time collectively is stronger than individuals protecting their own time alone.'
      ]
    }
  };

  function frDefaultState() {
    const answers = {};
    FR_FACTORS.forEach((f) => f.questions.forEach((q) => { answers[q.id] = 5; }));
    const selfDraft = {
      current: { biology: 5, psychology: 5, environment: 5, behavior: 5, social: 5 },
      target: { biology: 8, psychology: 8, environment: 8, behavior: 8, social: 8 }
    };
    return {
      subTab: 'assess',
      answers,
      touched: {},
      assessments: [],
      selectedResultId: null,
      selfDraft,
      selfAssessments: []
    };
  }

  function frNormItem(x) {
    return Math.round(((x - 1) / 9 * 2) * 100) / 100;
  }

  function frNormSelf(x) {
    return Math.round(((x - 1) / 9) * 6 * 10) / 10;
  }

  function frFactorBand(score) {
    if (score <= 2) return { key: 'needs_attention', label: 'Needs attention', color: '#E74C3C', badge: 'pt-badge-danger' };
    if (score <= 4) return { key: 'room_to_grow', label: 'Room to grow', color: '#F39C12', badge: 'pt-badge-warning' };
    return { key: 'strong', label: 'Strong', color: '#27AE60', badge: 'pt-badge-success' };
  }

  function frOverallBand(rawTotal) {
    if (rawTotal <= 10) {
      return {
        key: 'rebuild',
        title: 'Focus infrastructure needs serious attention',
        desc: 'Your focus infrastructure needs serious attention. The good news: you have the most room for improvement, and even small changes will create noticeable results. Start with your weakest factor below.',
        badge: 'pt-badge-danger'
      };
    }
    if (rawTotal <= 18) {
      return {
        key: 'gaps',
        title: 'Some foundations, but significant gaps',
        desc: 'You have some foundations, but significant gaps are holding you back. Targeted improvements in your weak areas will compound into much stronger focus over the coming weeks.',
        badge: 'pt-badge-warning'
      };
    }
    if (rawTotal <= 24) {
      return {
        key: 'solid',
        title: 'Solid base with specific areas to strengthen',
        desc: 'You have a solid base. A few specific upgrades in your weaker areas will take your focus from good to consistently strong.',
        badge: 'pt-badge-accent'
      };
    }
    return {
      key: 'strong',
      title: 'Strong focus system',
      desc: 'Your focus system is strong. Maintain what is working and look for small optimizations. Your biggest gains now come from consistency and compounding.',
      badge: 'pt-badge-success'
    };
  }

  function frScoreAssessment(answers) {
    const factors = {};
    let sum = 0;
    FR_FACTORS.forEach((f) => {
      const s = f.questions.reduce((acc, q) => acc + frNormItem(Number(answers[q.id]) || 5), 0);
      const rounded = Math.round(s * 10) / 10;
      factors[f.key] = rounded;
      sum += rounded;
    });
    const rawTotal = Math.round(sum);
    const focusScore = Math.round((rawTotal / 30) * 100);
    let leakKey = FR_FACTORS[0].key;
    FR_FACTORS.forEach((f) => {
      if (factors[f.key] < factors[leakKey]) leakKey = f.key;
    });
    return { factors, rawTotal, focusScore, leakKey };
  }

  function buildRadarSvg(primaryScores, secondaryScores, labels) {
    const cx = 280;
    const cy = 196;
    const maxR = 116;
    const keys = FR_FACTORS.map((f) => f.key);
    const angleFor = (i) => (-Math.PI / 2) + (i * 2 * Math.PI / 5);
    const pt = (i, val) => {
      const r = (Math.max(0, Math.min(6, val)) / 6) * maxR;
      const a = angleFor(i);
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };

    const rings = [2, 4, 6].map((lvl) => {
      const pts = keys.map((_, i) => pt(i, lvl).map((n) => n.toFixed(1)).join(',')).join(' ');
      const [p0x, p0y] = pt(0, lvl);
      const [p1x, p1y] = pt(1, lvl);
      const mx = (p0x + p1x) / 2;
      const my = (p0y + p1y) / 2;
      return `<polygon points="${pts}" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="${lvl === 6 ? '' : '3 3'}" opacity="0.65" />
              <text x="${(mx + 4).toFixed(1)}" y="${(my - 3).toFixed(1)}" text-anchor="start" fill="var(--text-muted)" font-size="14" font-family="var(--font-sans)" stroke="var(--surface)" stroke-width="4" paint-order="stroke" style="font-variant-numeric:tabular-nums lining-nums;">${lvl}</text>`;
    }).join('');

    const axes = keys.map((k, i) => {
      const [x2, y2] = pt(i, 6);
      const [tx, ty] = pt(i, 7.35);
      const anchor = Math.abs(tx - cx) < 12 ? 'middle' : tx > cx ? 'start' : 'end';
      const f = FR_FACTORS[i];
      return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" opacity="0.6" />
              <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}" fill="var(--text-strong)" font-size="14" font-weight="600" font-family="var(--font-sans-strong, var(--font-sans))">${esc(f.name)} <tspan font-family="var(--font-sans)" font-size="14" font-weight="500" fill="var(--text)" style="font-variant-numeric:tabular-nums lining-nums;">(${primaryScores[k].toFixed(1)})</tspan></text>`;
    }).join('');

    const secPts = secondaryScores ? keys.map((k, i) => pt(i, secondaryScores[k]).map((n) => n.toFixed(1)).join(',')).join(' ') : '';
    const priPts = keys.map((k, i) => pt(i, primaryScores[k]).map((n) => n.toFixed(1)).join(',')).join(' ');

    const dots = keys.map((k, i) => {
      const [dx, dy] = pt(i, primaryScores[k]);
      return `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"><title>${FR_FACTORS[i].name}: ${primaryScores[k].toFixed(1)} / 6.0</title></circle>`;
    }).join('');

    const legendX = secondaryScores ? 160 : 238;
    return `
      <svg class="pt-fr-radar-svg" viewBox="0 0 560 396" role="img" aria-label="5-axis Focus Radar chart">
        ${rings}
        ${axes}
        ${secondaryScores ? `<polygon points="${secPts}" fill="color-mix(in oklch, var(--warning) 14%, transparent)" stroke="var(--warning)" stroke-width="2" stroke-dasharray="5 4" />` : ''}
        <polygon points="${priPts}" fill="color-mix(in oklch, var(--accent) 22%, transparent)" stroke="var(--accent)" stroke-width="2.5" />
        ${dots}
        <g transform="translate(${legendX}, 366)">
          <rect x="0" y="1" width="12" height="12" rx="2" fill="var(--accent)" />
          <text x="18" y="12" fill="var(--text)" font-size="14" font-weight="600" font-family="var(--font-sans)">${esc(labels.primary)}</text>
          ${secondaryScores ? `
            <rect x="140" y="1" width="12" height="12" rx="2" fill="var(--warning)" />
            <text x="158" y="12" fill="var(--text)" font-size="14" font-weight="600" font-family="var(--font-sans)">${esc(labels.secondary)}</text>` : ''}
        </g>
      </svg>`;
  }

  function renderFocusRadar(bodyEl) {
    let state = getToolData('focus-radar', frDefaultState());
    if (!state.answers) state = frDefaultState();
    if (!state.touched) state.touched = {};

    function save() {
      setToolData('focus-radar', state);
    }

    function frLessonLabel(f) {
      const utils = window.PowerTrio && window.PowerTrio.Utils;
      if (utils && typeof utils.findLessonById === 'function') {
        const found = utils.findLessonById(f.lessonId);
        if (found && found.module && found.module.number && found.module.title) {
          return `${found.module.number}: ${found.module.title}`;
        }
      }
      return f.lessonLabel;
    }

    function frTouchedCount() {
      let n = 0;
      FR_FACTORS.forEach((f) => f.questions.forEach((q) => { if (state.touched[q.id]) n += 1; }));
      return n;
    }

    function renderAssessTab() {
      const rated = frTouchedCount();
      return `
        <section class="pt-stack">
          <div class="pt-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
              <div>
                <h2 class="pt-card-title" style="margin:0;">15-Question Focus Assessment (~3 min)</h2>
                <p class="pt-small" style="margin-top:4px;">Rate each item honestly from 1 to 10 based on your past week. Self-reflection score, not a clinical assessment.</p>
              </div>
              <span class="pt-badge ${rated === 15 ? 'pt-badge-success' : 'pt-badge-neutral'}" id="fr-touched-count">${rated}/15 rated</span>
            </div>
          </div>
          ${FR_FACTORS.map((f) => `
            <div class="pt-fr-factor-block">
              <div class="pt-fr-factor-head">
                <h3 class="pt-card-title" style="margin:0;">${esc(f.name)}</h3>
                <p class="pt-small" style="margin:3px 0 0;">${esc(f.desc)}</p>
              </div>
              ${f.questions.map((q) => {
                const v = Number(state.answers[q.id]) || 5;
                return `
                  <div class="pt-fr-slider-row">
                    <div class="pt-fr-slider-top">
                      <label class="pt-label" for="fr-q-${esc(q.id)}"><span class="pt-mono pt-small">${esc(q.id)}</span> · ${esc(q.text)}</label>
                      <span class="pt-fr-val-pill" id="fr-val-${esc(q.id)}">${v} / 10</span>
                    </div>
                    <input id="fr-q-${esc(q.id)}" type="range" min="1" max="10" step="1" class="pt-slider" data-fr-q="${esc(q.id)}" value="${v}" />
                    <div class="pt-fr-anchors">
                      <span>${esc(q.low)}</span>
                      <span>${esc(q.high)}</span>
                    </div>
                  </div>`;
              }).join('')}
            </div>`).join('')}
          <div id="fr-submit-warn" class="pt-alert pt-alert-warning" style="display:none;"></div>
          <div class="pt-btn-row">
            <button type="button" class="pt-btn pt-btn-primary" id="fr-submit-btn">Calculate My Academic Focus Score</button>
          </div>
        </section>`;
    }

    function renderResultsTab() {
      const idx = state.selectedResultId
        ? state.assessments.findIndex((a) => a.id === state.selectedResultId)
        : 0;
      const current = idx >= 0 ? state.assessments[idx] : state.assessments[0];
      if (!current) {
        return `
          <section class="pt-card">
            <h2 class="pt-card-title">No Assessment Completed Yet</h2>
            <p class="pt-muted">Answer the 15-question assessment to generate your 5-axis Focus Radar, Academic Focus Score, and targeted Quick Wins.</p>
            <div class="pt-btn-row" style="margin-top:12px;">
              <button type="button" class="pt-btn pt-btn-primary" id="fr-start-assess">Take 15-Question Assessment</button>
            </div>
          </section>`;
      }
      const prev = state.assessments[idx + 1] || null;
      const band = frOverallBand(current.rawTotal);
      const leakFactor = FR_FACTORS.find((f) => f.key === current.leakKey);
      const leakScore = current.factors[current.leakKey];
      const leakBand = frFactorBand(leakScore);

      return `
        <section class="pt-card pt-zone-results pt-stack" id="fr-results-section">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Focus Radar Diagnosis · ${esc(formatDateNice(current.date))}</h2>
              <p class="pt-small">Raw score: <span class="pt-num">${current.rawTotal} / 30</span> · Academic Focus Score: <span class="pt-num">${current.focusScore} / 100</span></p>
            </div>
            <div class="pt-btn-row">
              ${state.assessments.length > 1 ? `
                <select id="fr-history-select" class="pt-select" style="max-width:230px;">
                  ${state.assessments.map((a, i) => `<option value="${esc(a.id)}" ${a.id === current.id ? 'selected' : ''}>#${state.assessments.length - i} · ${esc(formatDateNice(a.date))} (${a.focusScore}/100)</option>`).join('')}
                </select>` : ''}
              <button type="button" class="pt-btn pt-btn-sm" id="fr-export-md">Export .md</button>
              <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-fr-del-result="${esc(current.id)}">Delete</button>
            </div>
          </div>

          <div class="pt-fr-results-top">
            <div class="pt-fr-radar-wrap">
              ${buildRadarSvg(current.factors, prev ? prev.factors : null, { primary: 'Current', secondary: 'Previous' })}
            </div>
            <div class="pt-stack">
              <div class="pt-card-subtle">
                <div class="pt-kicker">Academic Focus Score</div>
                <div style="display:flex;align-items:baseline;gap:10px;margin:8px 0 10px;">
                  <span class="pt-fr-score-badge">${current.focusScore}</span>
                  <span class="pt-muted pt-mono pt-num">/ 100 &nbsp;(${current.rawTotal} / 30)</span>
                </div>
                <span class="pt-badge ${band.badge}">${esc(band.title)}</span>
                <p class="pt-serif-prose pt-small" style="margin-top:10px;color:var(--text);">${esc(band.desc)}</p>
              </div>

              <div class="pt-alert pt-alert-warning">
                <strong>Biggest Focus Leak: ${esc(leakFactor.name)} (<span class="pt-num">${leakScore.toFixed(1)} / 6.0</span>)</strong>
                <p class="pt-serif-prose pt-small" style="margin:5px 0 10px;color:var(--text);">${esc(FR_TAGLINES[leakFactor.key][leakBand.key] || 'Focus on raising this lowest-scoring factor first for the biggest focus payoff.')}</p>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" data-fr-lesson="${esc(leakFactor.lessonId)}">
                  Open ${esc(frLessonLabel(leakFactor))} &rarr;
                </button>
              </div>
            </div>
          </div>
        </section>

        <section class="pt-grid-2">
          ${FR_FACTORS.map((f) => {
            const sc = current.factors[f.key];
            const fb = frFactorBand(sc);
            const tag = FR_TAGLINES[f.key][fb.key];
            const wins = FR_QUICK_WINS[f.key][fb.key] || [];
            const prevSc = prev ? prev.factors[f.key] : null;
            const delta = prevSc !== null ? Math.round((sc - prevSc) * 10) / 10 : null;
            return `
              <div class="pt-card pt-fr-factor-card">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <div>
                    <h3 class="pt-card-title" style="margin:0;">${esc(f.name)}</h3>
                    <div class="pt-fr-factor-score">
                      ${sc.toFixed(1)} <span class="pt-small pt-mono">/ 6.0</span>
                      ${delta !== null ? `<span class="pt-badge pt-badge-mono ${delta >= 0 ? 'pt-badge-success' : 'pt-badge-danger'}" style="margin-left:6px;">${delta >= 0 ? '+' : ''}${delta.toFixed(1)}</span>` : ''}
                    </div>
                  </div>
                  <span class="pt-badge ${fb.badge}">${esc(fb.label)}</span>
                </div>

                ${tag ? `<p class="pt-fr-tagline">${esc(tag)}</p>` : ''}

                <div class="pt-fr-quickwin-box">
                  <div class="pt-kicker" style="color:var(--text-strong);">One thing to try</div>
                  <p>${esc(wins[0] || '')}</p>
                  ${wins.length > 1 ? `
                    <details style="margin-top:9px;">
                      <summary class="pt-small" style="cursor:pointer;font-weight:600;">All ${wins.length} Quick Wins for ${esc(f.name)} (${esc(fb.label)})</summary>
                      <ul class="pt-fr-quickwins-list">
                        ${wins.map((w) => `<li>${esc(w)}</li>`).join('')}
                      </ul>
                    </details>` : ''}
                </div>

                <div class="pt-fr-lesson-cta">
                  <button type="button" class="pt-btn pt-btn-sm" data-fr-lesson="${esc(f.lessonId)}">
                    Go to ${esc(frLessonLabel(f))} &rarr;
                  </button>
                </div>
              </div>`;
          }).join('')}
        </section>`;
    }

    function renderSelfTab() {
      const sd = state.selfDraft;
      const curScores = {};
      const tgtScores = {};
      FR_FACTORS.forEach((f) => {
        curScores[f.key] = frNormSelf(Number(sd.current[f.key]) || 5);
        tgtScores[f.key] = frNormSelf(Number(sd.target[f.key]) || 8);
      });

      return `
        <section class="pt-card pt-stack" id="fr-self-panel">
          <div>
            <h2 class="pt-card-title" style="margin:0;">Self-Assessment Mode (Current vs. Target)</h2>
            <p class="pt-small">For alumni &amp; rapid check-ins: rate Current vs. Target (1: Struggling — 10: Thriving) across the 5 factors.</p>
          </div>
          <div class="pt-fr-results-top">
            <div id="fr-self-radar-box" class="pt-fr-radar-wrap">
              ${buildRadarSvg(curScores, tgtScores, { primary: 'Current', secondary: 'Target' })}
            </div>
            <div class="pt-stack" style="gap:10px;">
              ${FR_FACTORS.map((f) => {
                const c = Number(sd.current[f.key]) || 5;
                const t = Number(sd.target[f.key]) || 8;
                const gap = Math.round((frNormSelf(t) - frNormSelf(c)) * 10) / 10;
                return `
                  <div class="pt-fr-slider-row">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <strong>${esc(f.name)}</strong>
                      <span class="pt-small pt-mono" id="fr-self-gap-${esc(f.key)}">Gap: ${gap >= 0 ? '+' : ''}${gap.toFixed(1)}</span>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                      <div>
                        <div class="pt-small">Current: <strong class="pt-mono pt-num" id="fr-self-c-val-${esc(f.key)}">${c}/10 (${frNormSelf(c).toFixed(1)}/6)</strong></div>
                        <input type="range" min="1" max="10" step="1" class="pt-slider" data-fr-self-c="${esc(f.key)}" value="${c}" />
                      </div>
                      <div>
                        <div class="pt-small">Target: <strong class="pt-mono pt-num" id="fr-self-t-val-${esc(f.key)}">${t}/10 (${frNormSelf(t).toFixed(1)}/6)</strong></div>
                        <input type="range" min="1" max="10" step="1" class="pt-slider" data-fr-self-t="${esc(f.key)}" value="${t}" />
                      </div>
                    </div>
                  </div>`;
              }).join('')}
              <div class="pt-btn-row">
                <button type="button" class="pt-btn pt-btn-primary" id="fr-save-self">Save Self-Assessment Snapshot</button>
              </div>
            </div>
          </div>
          ${state.selfAssessments.length ? `
            <div class="pt-stack" style="gap:6px;margin-top:8px;">
              <strong>Saved Self-Assessments (${state.selfAssessments.length})</strong>
              ${state.selfAssessments.slice(0, 5).map((sa) => `
                <div class="pt-card-subtle pt-small" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <span><strong>${esc(formatDateNice(sa.date))}</strong> · ${FR_FACTORS.map((f) => `${f.name}: ${sa.current[f.key].toFixed(1)}→${sa.target[f.key].toFixed(1)}`).join(' · ')}</span>
                  <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-fr-del-self="${esc(sa.id)}">Delete</button>
                </div>`).join('')}
            </div>` : ''}
        </section>`;
    }

    function paint() {
      const tabs = [
        { id: 'assess', label: '15-Question Assessment' },
        { id: 'results', label: `Results & Radar${state.assessments.length ? ` (${state.assessments.length})` : ''}` },
        { id: 'self', label: 'Self-Assess (Current vs Target)' }
      ];
      let html = '';
      if (state.subTab === 'assess') html = renderAssessTab();
      else if (state.subTab === 'results') html = renderResultsTab();
      else html = renderSelfTab();

      bodyEl.innerHTML = `
        <div class="pt-subtabs" role="tablist">
          ${tabs.map((t) => `<button type="button" class="pt-subtab ${state.subTab === t.id ? 'is-active' : ''}" data-fr-tab="${t.id}">${t.label}</button>`).join('')}
        </div>
        ${html}
      `;

      bodyEl.querySelectorAll('[data-fr-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.subTab = btn.getAttribute('data-fr-tab');
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-fr-q]').forEach((sl) => {
        sl.addEventListener('input', () => {
          const qid = sl.getAttribute('data-fr-q');
          const v = Number(sl.value);
          state.answers[qid] = v;
          state.touched[qid] = true;
          const badge = bodyEl.querySelector(`#fr-val-${qid}`);
          if (badge) badge.textContent = `${v} / 10`;
          const tc = bodyEl.querySelector('#fr-touched-count');
          if (tc) {
            const rated = frTouchedCount();
            tc.textContent = `${rated}/15 rated`;
            tc.className = `pt-badge ${rated === 15 ? 'pt-badge-success' : 'pt-badge-neutral'}`;
          }
          const warn = bodyEl.querySelector('#fr-submit-warn');
          if (warn) warn.style.display = 'none';
          save();
        });
      });

      function commitFocusAssessment() {
        const scored = frScoreAssessment(state.answers);
        const entry = {
          id: uid('fr'),
          date: todayISO(),
          answers: { ...state.answers },
          ...scored
        };
        state.assessments.unshift(entry);
        state.selectedResultId = entry.id;
        state.subTab = 'results';
        state.touched = {};
        save();
        paint();
      }

      const subBtn = bodyEl.querySelector('#fr-submit-btn');
      if (subBtn) {
        subBtn.addEventListener('click', () => {
          const rated = frTouchedCount();
          if (rated < 15) {
            const untouched = 15 - rated;
            const warn = bodyEl.querySelector('#fr-submit-warn');
            warn.innerHTML = `
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                <span><strong>${untouched} of 15 sliders</strong> haven't been moved from their default 5/10. Adjust your ratings above or confirm if 5/10 is accurate.</span>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" id="fr-confirm-submit-btn">Confirm &amp; Calculate Anyway</button>
              </div>`;
            warn.style.display = 'block';
            const cBtn = warn.querySelector('#fr-confirm-submit-btn');
            if (cBtn) cBtn.addEventListener('click', commitFocusAssessment);
            return;
          }
          commitFocusAssessment();
        });
      }

      const startAss = bodyEl.querySelector('#fr-start-assess');
      if (startAss) startAss.addEventListener('click', () => { state.subTab = 'assess'; save(); paint(); });

      const histSel = bodyEl.querySelector('#fr-history-select');
      if (histSel) histSel.addEventListener('change', () => { state.selectedResultId = histSel.value; save(); paint(); });

      const frExportBtn = bodyEl.querySelector('#fr-export-md');
      if (frExportBtn) {
        frExportBtn.addEventListener('click', () => {
          const idx = state.selectedResultId
            ? state.assessments.findIndex((a) => a.id === state.selectedResultId)
            : 0;
          const cur = idx >= 0 ? state.assessments[idx] : state.assessments[0];
          if (!cur) return;
          const b = frOverallBand(cur.rawTotal);
          const leak = FR_FACTORS.find((f) => f.key === cur.leakKey);
          const lines = [
            `# Focus Radar Diagnosis — ${cur.date}`,
            '',
            `- **Academic Focus Score:** ${cur.focusScore} / 100 (Raw: ${cur.rawTotal} / 30)`,
            `- **Band:** ${b.title}`,
            `- **Biggest Focus Leak:** ${leak.name} (${cur.factors[cur.leakKey].toFixed(1)} / 6.0)`,
            '',
            '## Factor Breakdown',
            ...FR_FACTORS.map((f) => {
              const sc = cur.factors[f.key];
              const fb = frFactorBand(sc);
              return `- **${f.name}:** ${sc.toFixed(1)} / 6.0 (${fb.label})`;
            }),
            ''
          ];
          downloadFile(`focus-radar-${cur.date}.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
        });
      }

      bodyEl.querySelectorAll('[data-fr-del-result]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-fr-del-result');
          state.assessments = state.assessments.filter((a) => a.id !== id);
          if (state.selectedResultId === id) state.selectedResultId = state.assessments[0] ? state.assessments[0].id : null;
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-fr-lesson]').forEach((btn) => {
        btn.addEventListener('click', () => {
          navigate('#lesson/' + btn.getAttribute('data-fr-lesson'));
        });
      });

      // Self-assess live SVG update without losing slider focus
      function refreshSelfRadar() {
        const box = bodyEl.querySelector('#fr-self-radar-box');
        if (!box) return;
        const cObj = {};
        const tObj = {};
        FR_FACTORS.forEach((f) => {
          cObj[f.key] = frNormSelf(Number(state.selfDraft.current[f.key]) || 5);
          tObj[f.key] = frNormSelf(Number(state.selfDraft.target[f.key]) || 8);
          const gEl = bodyEl.querySelector(`#fr-self-gap-${f.key}`);
          const gap = Math.round((tObj[f.key] - cObj[f.key]) * 10) / 10;
          if (gEl) gEl.textContent = `Gap: ${gap >= 0 ? '+' : ''}${gap.toFixed(1)}`;
        });
        box.innerHTML = buildRadarSvg(cObj, tObj, { primary: 'Current', secondary: 'Target' });
      }

      bodyEl.querySelectorAll('[data-fr-self-c]').forEach((sl) => {
        sl.addEventListener('input', () => {
          const k = sl.getAttribute('data-fr-self-c');
          const v = Number(sl.value);
          state.selfDraft.current[k] = v;
          const lbl = bodyEl.querySelector(`#fr-self-c-val-${k}`);
          if (lbl) lbl.textContent = `${v}/10 (${frNormSelf(v).toFixed(1)}/6)`;
          save();
          refreshSelfRadar();
        });
      });

      bodyEl.querySelectorAll('[data-fr-self-t]').forEach((sl) => {
        sl.addEventListener('input', () => {
          const k = sl.getAttribute('data-fr-self-t');
          const v = Number(sl.value);
          state.selfDraft.target[k] = v;
          const lbl = bodyEl.querySelector(`#fr-self-t-val-${k}`);
          if (lbl) lbl.textContent = `${v}/10 (${frNormSelf(v).toFixed(1)}/6)`;
          save();
          refreshSelfRadar();
        });
      });

      const saveSelf = bodyEl.querySelector('#fr-save-self');
      if (saveSelf) {
        saveSelf.addEventListener('click', () => {
          const cObj = {};
          const tObj = {};
          FR_FACTORS.forEach((f) => {
            cObj[f.key] = frNormSelf(Number(state.selfDraft.current[f.key]) || 5);
            tObj[f.key] = frNormSelf(Number(state.selfDraft.target[f.key]) || 8);
          });
          state.selfAssessments.unshift({ id: uid('sa'), date: todayISO(), current: cObj, target: tObj });
          save();
          paint();
        });
      }

      bodyEl.querySelectorAll('[data-fr-del-self]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-fr-del-self');
          state.selfAssessments = state.selfAssessments.filter((sa) => sa.id !== id);
          save();
          paint();
        });
      });
    }

    paint();
  }

  /* ========================================================================
     TOOL 4: GAINS JOURNAL (Automation)
     ======================================================================== */
  function gjDefaultState() {
    return {
      activeDate: todayISO(),
      entries: {},
      drafts: {}
    };
  }

  function gjComputeStreak(entries) {
    const dates = Object.keys(entries || {}).sort().reverse();
    if (!dates.length) return 0;
    let streak = 0;
    let cursor = todayISO();
    if (!entries[cursor]) {
      const yesterday = addDaysISO(cursor, -1);
      if (!entries[yesterday]) return 0;
      cursor = yesterday;
    }
    while (entries[cursor]) {
      streak += 1;
      cursor = addDaysISO(cursor, -1);
    }
    return streak;
  }

  function csvEscape(v) {
    const s = String(v || '').replace(/\r?\n/g, ' ');
    return `"${s.replace(/"/g, '""')}"`;
  }

  function renderGainsJournal(bodyEl) {
    let state = getToolData('gains-journal', gjDefaultState());
    if (!state.entries) state = gjDefaultState();
    if (!state.drafts) state.drafts = {};

    function save() {
      setToolData('gains-journal', state);
    }

    function blankEntry() {
      return {
        today_win_1: '', today_win_2: '', today_win_3: '',
        tomorrow_win_1: '', tomorrow_win_2: '', tomorrow_win_3: ''
      };
    }

    function loadDraftFor(dateStr) {
      if (state.drafts[dateStr]) return { ...state.drafts[dateStr] };
      if (state.entries[dateStr]) return { ...state.entries[dateStr] };
      return blankEntry();
    }

    let draft = loadDraftFor(state.activeDate);

    function paint() {
      const datesDesc = Object.keys(state.entries).sort().reverse();
      const streak = gjComputeStreak(state.entries);
      const totalEntries = datesDesc.length;

      // Group by YYYY-MM
      const groups = {};
      datesDesc.forEach((d) => {
        const ym = d.slice(0, 7);
        groups[ym] = groups[ym] || [];
        groups[ym].push(d);
      });

      const historyHtml = Object.keys(groups).length ? Object.keys(groups).map((ym) => {
        const [y, m] = ym.split('-').map(Number);
        const monthLabel = new Date(y, m - 1, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
        return `
          <div class="pt-stack" style="gap:8px;">
            <div class="pt-month-divider">${esc(monthLabel)}</div>
            ${groups[ym].map((d) => {
              const e = state.entries[d];
              return `
                <details class="pt-gj-day-card" ${d === state.activeDate ? 'open' : ''}>
                  <summary>
                    <span>${esc(formatDateNice(d))}</span>
                    <span class="pt-small">${esc(e.today_win_1)}</span>
                  </summary>
                  <div class="pt-grid-2" style="margin-top:10px;">
                    <div>
                      <strong class="pt-small">Today's Magic</strong>
                      <ol style="margin:4px 0 0;padding-left:18px;">
                        <li>${esc(e.today_win_1)}</li>
                        <li>${esc(e.today_win_2)}</li>
                        <li>${esc(e.today_win_3)}</li>
                      </ol>
                    </div>
                    <div>
                      <strong class="pt-small">Tomorrow's Victory</strong>
                      <ol style="margin:4px 0 0;padding-left:18px;">
                        <li>${esc(e.tomorrow_win_1)}</li>
                        <li>${esc(e.tomorrow_win_2)}</li>
                        <li>${esc(e.tomorrow_win_3)}</li>
                      </ol>
                    </div>
                  </div>
                  <div class="pt-btn-row" style="margin-top:10px;">
                    <button type="button" class="pt-btn pt-btn-sm" data-gj-edit="${esc(d)}">Edit Entry</button>
                    <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-gj-del="${esc(d)}">Delete</button>
                  </div>
                </details>`;
            }).join('')}
          </div>`;
      }).join('') : '<p class="pt-small">Your Gains Journal is empty. Log your first 3 wins today to start your streak!</p>';

      const winFields = (prefix, title, subtitle, placeholders) => `
        <div class="pt-card-subtle pt-stack" style="gap:10px;">
          <div>
            <strong>${esc(title)}</strong>
            <div class="pt-small">${esc(subtitle)}</div>
          </div>
          ${[1, 2, 3].map((n) => {
            const key = `${prefix}_win_${n}`;
            const val = draft[key] || '';
            return `
              <div class="pt-gj-win-row">
                <span class="pt-gj-num">${n}</span>
                <div class="pt-field">
                  <div class="pt-field-head">
                    <label class="pt-small" for="gj-${key}">Win #${n}</label>
                    <span class="pt-counter ${val.length > 200 ? 'is-over' : ''}" id="gj-cnt-${key}">${val.length}/200</span>
                  </div>
                  <input id="gj-${key}" type="text" maxlength="200" class="pt-input" data-gj-field="${key}" value="${esc(val)}" placeholder="${esc(placeholders[n - 1])}" />
                </div>
              </div>`;
          }).join('')}
        </div>`;

      bodyEl.innerHTML = `
        <section class="pt-card pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <div class="pt-badge pt-badge-accent">Stop Measuring the Gap · Start Celebrating the Gain</div>
              <p class="pt-small" style="margin-top:6px;">Based on <em>"The Gap and The Gain"</em> by Dan Sullivan &amp; Dr. Benjamin Hardy.</p>
            </div>
            <div class="pt-btn-row">
              <span class="pt-badge pt-badge-mono pt-badge-success">&#128293; ${streak}-day streak</span>
              <span class="pt-badge pt-badge-mono pt-badge-neutral">${totalEntries} ${totalEntries === 1 ? 'entry' : 'entries'} (${totalEntries * 3} wins logged · ${totalEntries * 3} planned)</span>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <label class="pt-label" for="gj-date-picker">Entry Date:</label>
              <input id="gj-date-picker" type="date" class="pt-input" style="max-width:170px;" value="${esc(state.activeDate)}" max="${esc(todayISO())}" />
            </div>
            <button type="button" class="pt-btn pt-btn-sm" id="gj-csv-btn" ${totalEntries === 0 ? 'disabled' : ''}>Download CSV</button>
          </div>

          <div class="pt-grid-2">
            ${winFields('today', "Review Today's Magic", 'Three wins you created today (work or life, big or tiny)', [
              'e.g., Finished 90-min Power Block on Methods before checking email',
              'e.g., Took a 20-min walk without my phone',
              'e.g., Sent concise draft to co-author'
            ])}
            ${winFields('tomorrow', "Design Tomorrow's Victory", "Three wins you'll make happen tomorrow", [
              'e.g., Open manuscript at 8:30 AM and write 200 words',
              'e.g., Keep phone in hallway during morning block',
              'e.g., Log off cleanly by 5:30 PM'
            ])}
          </div>

          <div id="gj-err" class="pt-alert pt-alert-danger" style="display:none;"></div>
          <div class="pt-btn-row">
            <button type="button" class="pt-btn pt-btn-primary" id="gj-save-btn">
              ${state.entries[state.activeDate] ? 'Update Entry' : "Save Today's Gains"}
            </button>
          </div>
        </section>

        <section class="pt-card pt-zone-results pt-stack">
          <h2 class="pt-card-title" style="margin:0;">Monthly Gains History</h2>
          ${historyHtml}
        </section>
      `;

      const picker = bodyEl.querySelector('#gj-date-picker');
      picker.addEventListener('change', () => {
        state.activeDate = picker.value || todayISO();
        draft = loadDraftFor(state.activeDate);
        save();
        paint();
      });

      bodyEl.querySelectorAll('[data-gj-field]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const k = inp.getAttribute('data-gj-field');
          draft[k] = inp.value;
          state.drafts[state.activeDate] = { ...draft };
          save();
          const cnt = bodyEl.querySelector(`#gj-cnt-${k}`);
          if (cnt) {
            cnt.textContent = `${inp.value.length}/200`;
            cnt.className = `pt-counter ${inp.value.length > 200 ? 'is-over' : ''}`;
          }
        });
      });

      bodyEl.querySelector('#gj-save-btn').addEventListener('click', () => {
        const keys = ['today_win_1', 'today_win_2', 'today_win_3', 'tomorrow_win_1', 'tomorrow_win_2', 'tomorrow_win_3'];
        const missing = keys.some((k) => !(draft[k] || '').trim());
        const err = bodyEl.querySelector('#gj-err');
        if (missing) {
          err.textContent = "Please fill in all 3 wins for Today's Magic and all 3 wins for Tomorrow's Victory (1–200 chars each).";
          err.style.display = 'block';
          return;
        }
        const clean = {};
        keys.forEach((k) => { clean[k] = draft[k].trim().slice(0, 200); });
        state.entries[state.activeDate] = clean;
        delete state.drafts[state.activeDate];
        save();
        paint();
      });

      bodyEl.querySelector('#gj-csv-btn').addEventListener('click', () => {
        const header = 'date_time,today_win_1,today_win_2,today_win_3,tomorrow_win_1,tomorrow_win_2,tomorrow_win_3';
        const rows = Object.keys(state.entries).sort().reverse().map((d) => {
          const e = state.entries[d];
          return [d, e.today_win_1, e.today_win_2, e.today_win_3, e.tomorrow_win_1, e.tomorrow_win_2, e.tomorrow_win_3].map(csvEscape).join(',');
        });
        downloadFile(`gains-journal-${todayISO()}.csv`, [header].concat(rows).join('\n'), 'text/csv;charset=utf-8');
      });

      bodyEl.querySelectorAll('[data-gj-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeDate = btn.getAttribute('data-gj-edit');
          draft = { ...state.entries[state.activeDate] };
          delete state.drafts[state.activeDate];
          save();
          paint();
          bodyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      bodyEl.querySelectorAll('[data-gj-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const d = btn.getAttribute('data-gj-del');
          delete state.entries[d];
          delete state.drafts[d];
          if (state.activeDate === d) draft = blankEntry();
          save();
          paint();
        });
      });
    }

    paint();
  }

  /* ========================================================================
     TOOL 5: MINDFLIP (Resilience)
     ======================================================================== */
  const MF_MASTER_DECK = [
    { id: 'mf-1', category: 'Direction', tags: ['eisenhower', 'q2'], front: 'Everything in my inbox and Slack feels urgent. I have no time for my actual research.', back: 'Urgency is not importance. Q3 tasks (Urgent, Not Important—like reactive emails and ad-hoc requests) borrow urgency from other people. Protect one Q2 Power Block (Important, Not Urgent deep work) before noon before touching your inbox.' },
    { id: 'mf-2', category: 'Direction', tags: ['planning-fallacy'], front: 'I can definitely finish this whole paper draft in one free Friday.', back: 'Planning Fallacy (Buehler et al., 1994): switch from optimistic best-case guesses (the inside view) to how long past papers actually took (the outside view)—break the paper into 12 weekly milestones.' },
    { id: 'mf-3', category: 'Direction', tags: ['mcii', 'woop'], front: 'I visualized my finished paper all morning, why do I still feel unmotivated to open the draft?', back: 'Indulging in positive fantasy alone lowers energization (Oettingen et al., 2009). Use WOOP (Wish, Outcome, Obstacle, Plan)—a practical form of Mental Contrasting with Implementation Intentions (MCII): pair your Wish and best Outcome with your internal Obstacle and an IF–THEN Plan.' },
    { id: 'mf-4', category: 'Direction', tags: ['implementation-intentions'], front: 'I just need stronger willpower to start writing on Monday mornings.', back: 'Implementation Intentions (medium-to-large effect, Cohen\'s d = 0.65 across 94 tests; Gollwitzer & Sheeran, 2006): pre-program "IF it is 8:30 AM at my desk, THEN I open section 3 for 25 minutes."' },
    { id: 'mf-5', category: 'Direction', tags: ['n1-protocol'], front: 'That famous professor writes at 5 AM, so I have to copy their routine or fail.', back: 'The N=1 Protocol (single-subject self-experiment): You are the laboratory. Test one variable per week, measure output vs. energy, and keep only what works for your life.' },
    { id: 'mf-6', category: 'Direction', tags: ['12-week-sprint'], front: 'My dissertation deadline is two years away, so skipping today does not matter.', back: 'Distant deadlines trigger delay decay in Temporal Motivation Theory (Steel, 2007): the farther away a deadline sits, the weaker its pull today. Compress horizons into 12-week sprints so every single week has visible stakes.' },
    { id: 'mf-7', category: 'Execution', tags: ['attention-residue'], front: 'It only takes 30 seconds to glance at an email while drafting my Methods section.', back: 'Attention Residue (Leroy, 2009): switching mid-task leaves your mind stuck on the unfinished email and lowers accuracy on the next task—while field studies show ~23 minutes to resume deep work after an interruption (Mark et al., 2005) and higher stress when rushing to catch up (Mark et al., 2008).' },
    { id: 'mf-8', category: 'Execution', tags: ['ready-to-resume'], front: 'I got interrupted mid-paragraph and now my whole afternoon is ruined.', back: 'Use a 60-second Ready-to-Resume note (Leroy & Glomb, 2018): jot down exactly where you stopped and the next micro-step so your brain releases lingering attention residue cleanly.' },
    { id: 'mf-9', category: 'Execution', tags: ['phone', 'brain-drain'], front: 'My phone is face-down on silent right next to my keyboard, so it cannot distract me.', back: 'Brain Drain (Ward et al., 2017): the mere physical presence of your smartphone reduces available working memory. Put it in another room.' },
    { id: 'mf-10', category: 'Execution', tags: ['parkinson'], front: 'I need an uninterrupted 6-hour block before I can make meaningful progress on a manuscript.', back: "Parkinson's Law: work expands to fill open days. Put a 90-minute Power Block (or 25-minute tiny starter floor) on the calendar and let the constraint sharpen output." },
    { id: 'mf-11', category: 'Execution', tags: ['biology', 'sleep'], front: 'I will stay up until 2 AM to finish reading these five papers and make up the sleep later.', back: "Lim & Dinges (2010): short-term total sleep deprivation (24–48 hours awake) impairs sustained attention with a large negative effect (Hedges' g = -0.776). Protect sleep first and match your hardest task to your peak energy window." },
    { id: 'mf-12', category: 'Execution', tags: ['environment', 'noise'], front: 'My office is noisy, or dead silence makes me restless, so I cannot concentrate.', back: 'Coffee Shop Effect (Mehta et al., 2012): moderate ambient noise (~70 decibels [dB], like a lively café) lifts creative processing, while clear desks and nature walks restore directed attention.' },
    { id: 'mf-13', category: 'Execution', tags: ['social', 'boundaries'], front: 'If I do not reply on Slack within 5 minutes, my advisor or lab will think I am slacking.', back: 'Hours and responsiveness are not research results. Script clear focus hours ("In deep work until 11:30 — let\'s sync then") and silence notifications.' },
    { id: 'mf-14', category: 'Automation', tags: ['bmap', 'fogg'], front: 'I skipped writing again today—I guess I am just lazy and lack discipline.', back: 'Fogg Behavior Model (Behavior = Motivation × Ability × Prompt, or B = MAP; Fogg, 2009): skipped writing is a design failure, not a character flaw. Don\'t wait for Motivation—make Ability effortless (50-word floor) and attach an obvious Prompt.' },
    { id: 'mf-15', category: 'Automation', tags: ['tiny-habits'], front: 'If I can only write 50 words today, why even bother opening the document?', back: 'A low-impact habit you do every day beats a heroic habit you quit on Wednesday. 50 words keeps the neural identity loop alive on bad days.' },
    { id: 'mf-16', category: 'Automation', tags: ['habit-stacking'], front: 'I always forget to start my writing or focus ritual at the right time.', back: 'Habit Stack onto an existing anchor: "After I pour my morning coffee, I will open my draft and write one sentence."' },
    { id: 'mf-17', category: 'Automation', tags: ['progress-principle'], front: 'Nothing feels rewarding in academia because papers take 18 months to get accepted.', back: "The Progress Principle (Amabile & Kramer, 2011): small daily wins occurred on 76% of participants' best workdays. Log 3 daily wins in Gains Journal to give your brain concrete feedback." },
    { id: 'mf-18', category: 'Automation', tags: ['bad-habits'], front: 'I keep falling back into morning doomscrolling before I start working.', back: 'Stop bad habits structurally: (1) Remove the prompt (phone out of bedroom/desk), (2) Break the 5-link habit chain (trigger → thought → easy access → routine → reward—interrupt any link, e.g., log out or add friction), (3) Replace the routine, or (4) Outgrow it.' },
    { id: 'mf-19', category: 'Resilience', tags: ['gap-and-gain'], front: 'I accomplished two big things this week, yet I still feel behind everyone else.', back: 'You are measuring in The Gap (comparing yourself to an ever-moving ideal). Measure backward in The Gain—against where you stood 4 weeks or 1 year ago.' },
    { id: 'mf-20', category: 'Resilience', tags: ['procrastination', 'emotion'], front: 'I procrastinated all morning because I am bad at time management.', back: 'Procrastination is short-term mood regulation (Sirois & Pychyl, 2013), not time management. Name the anxiety/dread and shrink the entry step to 5 minutes.' },
    { id: 'mf-21', category: 'Resilience', tags: ['imposter', 'both-and'], front: 'Either I am a competent researcher OR I feel completely lost right now.', back: 'Both/And Reframe (Dialectical Behavior Therapy; Linehan, 1993): hold two truths at once—"I feel overwhelmed right now AND I have concrete evidence of solving hard problems before."' },
    { id: 'mf-22', category: 'Resilience', tags: ['negativity-bias'], front: 'Reviewer 2 wrote three harsh sentences, so my entire study is worthless.', back: 'Negativity Bias (Baumeister et al., 2001): negative events and criticism hit markedly harder and longer than equal-sized wins (often experienced as 3–5× heavier). Zoom out with the 10-10-10 rule (will this matter in 10 minutes, 10 months, or 10 years?) and check your evidence file.' },
    { id: 'mf-23', category: 'Resilience', tags: ['pluralistic-ignorance'], front: 'Everyone else in my department seems effortless and confident while I am barely holding on.', back: 'Pluralistic Ignorance (falsely assuming everyone else feels effortlessly confident while hiding your own doubt; Prentice & Miller, 1993): systematic reviews report 9%–82% prevalence across studies depending on cutoff (Bravata et al., 2020) and 62% pooled prevalence among trainees/health providers (Salari et al., 2025). You are comparing your messy backstage to their curated CV.' },
    { id: 'mf-24', category: 'Resilience', tags: ['hedonic-treadmill'], front: 'Once I finally get this paper accepted / defend / land the grant, then I will finally feel happy.', back: 'Hedonic Treadmill: status milestones fade fast. Build an Academic Operating System where daily Walk · Work · Win feels sustainable right now.' }
  ];

  function mfDefaultState() {
    return {
      mode: 'free', // 'free' | 'session' | 'deck'
      categoryFilter: 'All',
      sessionCategory: 'All',
      freeIndex: 0,
      freeOrder: MF_MASTER_DECK.map((c) => c.id),
      isFlipped: false,
      personalCards: [],
      cardMeta: {}, // { [id]: { archived: bool, timesReviewed: number, lastReviewedAt: iso } }
      showArchived: false,
      searchQuery: '',
      editingCardId: null,
      session: null // { size, queue: [], index: 0, flippedThisCard: false, reviewedIds: [], completed: false }
    };
  }

  function renderMindFlip(bodyEl) {
    let state = getToolData('mindflip', mfDefaultState());
    if (!state.cardMeta) state = mfDefaultState();

    function save() {
      setToolData('mindflip', state);
    }

    function allCards() {
      return MF_MASTER_DECK.map((c) => ({ ...c, source: 'Master' }))
        .concat((state.personalCards || []).map((c) => ({ ...c, source: 'Personal' })));
    }

    function metaFor(id) {
      return state.cardMeta[id] || { archived: false, timesReviewed: 0, lastReviewedAt: null };
    }

    function activeCards(cat) {
      return allCards().filter((c) => {
        if (metaFor(c.id).archived) return false;
        if (!cat || cat === 'All') return true;
        if (cat === 'Personal') return c.source === 'Personal';
        return c.category === cat;
      });
    }

    function markReviewed(id) {
      const prev = metaFor(id);
      state.cardMeta[id] = {
        archived: Boolean(prev.archived),
        timesReviewed: (prev.timesReviewed || 0) + 1,
        lastReviewedAt: todayISO()
      };
      save();
    }

    function shuffleArr(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    function renderCardStage(card, index, total, flipped, showCount) {
      const m = metaFor(card.id);
      return `
        <div class="pt-mf-stage">
          <div class="pt-mf-card-3d ${flipped ? 'is-flipped' : ''}" id="mf-flip-card" role="button" tabindex="0" aria-label="Flip flashcard (Space or Click)">
            <div class="pt-mf-face pt-mf-front">
              <div class="pt-mf-card-head">
                <span class="pt-badge pt-badge-warning">Old Thought / Trap</span>
                <span class="pt-small pt-mono">${index + 1} / ${total}</span>
              </div>
              <div class="pt-mf-prompt-text pt-mf-prompt-front">${esc(card.front)}</div>
              <div class="pt-mf-card-foot">
                <span class="pt-kicker">${esc(card.category)} · ${esc(card.source)}</span>
                <span class="pt-small" style="font-weight:600;">Click or press Space to reveal reframe &rarr;</span>
              </div>
            </div>
            <div class="pt-mf-face pt-mf-back">
              <div class="pt-mf-card-head">
                <span class="pt-badge pt-badge-success">Evidence-Based Reframe</span>
                <span class="pt-small pt-mono" id="mf-rev-count">${esc(card.category)}${showCount ? ` · Reviewed ${m.timesReviewed}` : ''}</span>
              </div>
              <div class="pt-mf-prompt-text pt-mf-prompt-back">${esc(card.back)}</div>
              <div class="pt-mf-card-foot">
                <span class="pt-small pt-mono">${(card.tags || []).map((t) => `#${esc(t)}`).join(' ')}</span>
                <span class="pt-small">Click or Space to flip back</span>
              </div>
            </div>
          </div>
        </div>`;
    }

    function renderFreeMode() {
      const pool = activeCards(state.categoryFilter);
      const filterBarHtml = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div class="pt-btn-row">
            ${['All', 'Direction', 'Execution', 'Automation', 'Resilience', 'Personal'].map((cat) => `
              <button type="button" class="pt-btn pt-btn-sm ${state.categoryFilter === cat ? 'pt-btn-primary' : ''}" data-mf-cat="${cat}">${cat}</button>`).join('')}
          </div>
          ${pool.length ? '<button type="button" class="pt-btn pt-btn-sm" id="mf-shuffle-btn">&#128256; Shuffle</button>' : ''}
        </div>`;

      if (!pool.length) {
        return `
          <section class="pt-card pt-stack">
            ${filterBarHtml}
            <div class="pt-card-subtle pt-stack" style="gap:12px;">
              <p class="pt-muted" style="margin:0;">No active cards in "${esc(state.categoryFilter)}". Try "All" or add a Personal card in Deck Manager.</p>
              <div class="pt-btn-row">
                <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" data-mf-cat="All">Show All Cards</button>
                <button type="button" class="pt-btn pt-btn-sm" data-mf-open-deck="1">Open Deck Manager</button>
              </div>
            </div>
          </section>`;
      }

      const orderIds = (state.freeOrder || []).filter((id) => pool.some((c) => c.id === id));
      pool.forEach((c) => { if (!orderIds.includes(c.id)) orderIds.push(c.id); });
      state.freeOrder = orderIds;
      const idx = ((state.freeIndex % orderIds.length) + orderIds.length) % orderIds.length;
      state.freeIndex = idx;
      const card = pool.find((c) => c.id === orderIds[idx]) || pool[0];

      return `
        <section class="pt-card pt-stack">
          ${filterBarHtml}

          ${renderCardStage(card, idx, orderIds.length, state.isFlipped, true)}

          <div class="pt-btn-row pt-mf-controls">
            <button type="button" class="pt-btn" id="mf-prev-btn">&larr; Previous</button>
            <button type="button" class="pt-btn pt-btn-primary" id="mf-flip-btn">${state.isFlipped ? 'Show Front' : 'Reveal Reframe (Space)'}</button>
            <button type="button" class="pt-btn" id="mf-next-btn">Next &rarr;</button>
          </div>
        </section>`;
    }

    function renderSessionMode() {
      const sessCat = state.sessionCategory || 'All';
      const pool = activeCards(sessCat);
      const s = state.session;
      if (!s) {
        const catFilterHtml = `
          <div class="pt-btn-row">
            ${['All', 'Direction', 'Execution', 'Automation', 'Resilience', 'Personal'].map((cat) => `
              <button type="button" class="pt-btn pt-btn-sm ${sessCat === cat ? 'pt-btn-primary' : ''}" data-mf-sess-cat="${cat}">${cat}</button>`).join('')}
          </div>`;
        if (pool.length === 0) {
          return `
            <section class="pt-card pt-stack">
              ${catFilterHtml}
              <div>
                <h2 class="pt-card-title" style="margin:0;">No Active Cards Available</h2>
                <p class="pt-muted">No active cards in "${esc(sessCat)}". Pick another category or unarchive/add cards in Deck Manager.</p>
              </div>
              <div class="pt-btn-row">
                <button type="button" class="pt-btn pt-btn-primary pt-btn-sm" data-mf-open-deck="1">Open Deck Manager</button>
              </div>
            </section>`;
        }

        const presets = [
          { id: 'quick', label: 'Quick', count: 3, time: '2 min' },
          { id: 'standard', label: 'Standard', count: 5, time: '3 min' },
          { id: 'deep', label: 'Deep Dive', count: 10, time: '5 min' }
        ].filter((p) => pool.length >= p.count);
        if (pool.length > 10 || pool.length < 3 || !presets.some((p) => p.count === pool.length)) {
          presets.push({ id: 'all', label: 'Review All', count: pool.length, time: `${Math.max(1, Math.ceil(pool.length * 0.5))} min` });
        }

        return `
          <section class="pt-card pt-stack">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Start a Focused Retrieval Session</h2>
              <p class="pt-muted">Active cards in <strong>${esc(sessCat)}</strong>: <strong>${pool.length}</strong>. Flipping each card records a retrieval review.</p>
            </div>
            ${catFilterHtml}
            <div class="pt-grid-2">
              ${presets.map((p) => `
                <button type="button" class="pt-card-subtle" style="text-align:left;cursor:pointer;" data-mf-start="${p.count}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>${esc(p.label)}</strong>
                    <span class="pt-badge pt-badge-accent">${p.count} ${p.count === 1 ? 'card' : 'cards'} · ${esc(p.time)}</span>
                  </div>
                  <div class="pt-small" style="margin-top:4px;">Randomized spaced retrieval practice</div>
                </button>`).join('')}
            </div>
          </section>`;
      }

      if (s.completed) {
        return `
          <section class="pt-celebrate-box pt-stack">
            <div style="font-size:2.2rem;">&#127881;</div>
            <h2 class="pt-card-title" style="margin:0;">Session Complete!</h2>
            <p class="pt-muted">You retrieved and practiced <strong>${s.queue.length}</strong> cognitive reframes. That is how mental infrastructure compounds.</p>
            <div class="pt-btn-row" style="justify-content:center;">
              <button type="button" class="pt-btn pt-btn-primary" id="mf-session-reset">Start Another Session</button>
              <button type="button" class="pt-btn" id="mf-session-free">Back to Free Study</button>
            </div>
          </section>`;
      }

      const cardId = s.queue[s.index];
      const card = allCards().find((c) => c.id === cardId) || pool[0];
      const revCount = s.reviewedIds.length;
      const pct = Math.round((revCount / s.queue.length) * 100);

      return `
        <section class="pt-card pt-stack">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <strong>Progress: ${revCount} / ${s.queue.length} reviewed</strong>
            <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" id="mf-session-reset">End Session</button>
          </div>
          <div class="pt-progress-track"><div class="pt-progress-fill" style="width:${pct}%;"></div></div>

          ${renderCardStage(card, s.index, s.queue.length, state.isFlipped, true)}

          <div class="pt-btn-row pt-mf-controls">
            <button type="button" class="pt-btn" id="mf-sess-prev" ${s.index === 0 ? 'disabled' : ''}>&larr; Previous</button>
            <button type="button" class="pt-btn pt-btn-primary" id="mf-flip-btn">${state.isFlipped ? 'Flip Back' : 'Reveal Reframe (Space)'}</button>
            <button type="button" class="pt-btn pt-btn-success" id="mf-sess-next">
              ${s.index === s.queue.length - 1 ? 'Finish Session ✓' : 'Next Card →'}
            </button>
          </div>
        </section>`;
    }

    function renderDeckMode() {
      const cards = allCards();
      const activeCount = cards.filter((c) => !metaFor(c.id).archived).length;
      const archivedCount = cards.length - activeCount;
      const personalCount = (state.personalCards || []).length;
      const totalReviews = Object.values(state.cardMeta).reduce((acc, m) => acc + (m.timesReviewed || 0), 0);

      const q = (state.searchQuery || '').toLowerCase().trim();
      const filtered = cards.filter((c) => {
        const isArch = metaFor(c.id).archived;
        if (!state.showArchived && isArch) return false;
        if (state.categoryFilter !== 'All') {
          if (state.categoryFilter === 'Personal' && c.source !== 'Personal') return false;
          if (state.categoryFilter !== 'Personal' && c.category !== state.categoryFilter) return false;
        }
        if (!q) return true;
        return c.front.toLowerCase().includes(q)
          || c.back.toLowerCase().includes(q)
          || c.category.toLowerCase().includes(q)
          || (c.tags || []).some((t) => t.toLowerCase().includes(q));
      });

      const editTarget = state.editingCardId
        ? (state.personalCards || []).find((c) => c.id === state.editingCardId)
        : null;

      return `
        <section class="pt-card pt-stack">
          <div class="pt-grid-3">
            <div class="pt-card-subtle"><div class="pt-kicker">Active Cards</div><strong class="pt-mono pt-num" style="font-size:1.25rem;">${activeCount}</strong></div>
            <div class="pt-card-subtle"><div class="pt-kicker">Personal Cards</div><strong class="pt-mono pt-num" style="font-size:1.25rem;">${personalCount}</strong></div>
            <div class="pt-card-subtle"><div class="pt-kicker">Total Reviews · Archived</div><strong class="pt-mono pt-num" style="font-size:1.25rem;">${totalReviews} · ${archivedCount}</strong></div>
          </div>

          <div class="pt-card-subtle pt-stack" style="gap:10px;">
            <strong>${editTarget ? 'Edit Personal Card' : 'Add a Personal Reframe Card'}</strong>
            <div class="pt-grid-2">
              <div class="pt-field">
                <label class="pt-label" for="mf-new-front">Front (Old Thought / Cue)</label>
                <textarea id="mf-new-front" class="pt-textarea" placeholder="e.g., My code failed again so I must be a terrible researcher...">${esc(editTarget ? editTarget.front : '')}</textarea>
              </div>
              <div class="pt-field">
                <label class="pt-label" for="mf-new-back">Back (Evidence-Based Reframe)</label>
                <textarea id="mf-new-back" class="pt-textarea" placeholder="e.g., Debugging is data collection, not a referendum on intelligence.">${esc(editTarget ? editTarget.back : '')}</textarea>
              </div>
            </div>
            <div class="pt-grid-2">
              <div class="pt-field">
                <label class="pt-label" for="mf-new-cat">Category</label>
                <select id="mf-new-cat" class="pt-select">
                  ${['Direction', 'Execution', 'Automation', 'Resilience'].map((cat) => `<option value="${cat}" ${editTarget && editTarget.category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
                </select>
              </div>
              <div class="pt-field">
                <label class="pt-label" for="mf-new-tags">Tags (comma-separated)</label>
                <input id="mf-new-tags" type="text" class="pt-input" value="${esc(editTarget ? (editTarget.tags || []).join(', ') : '')}" placeholder="e.g., n1-experiment, writing" />
              </div>
            </div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn pt-btn-primary pt-btn-sm" id="mf-save-card-btn">${editTarget ? 'Update Personal Card' : '+ Add Personal Card'}</button>
              ${editTarget ? '<button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" id="mf-cancel-edit-btn">Cancel</button>' : ''}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
            <input id="mf-search" type="search" class="pt-input" style="max-width:300px;" value="${esc(state.searchQuery)}" placeholder="Search front, back, category, tags..." />
            <div class="pt-btn-row">
              <select id="mf-deck-cat" class="pt-select" style="max-width:160px;">
                ${['All', 'Direction', 'Execution', 'Automation', 'Resilience', 'Personal'].map((c) => `<option value="${c}" ${state.categoryFilter === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
              <button type="button" class="pt-btn pt-btn-sm" id="mf-toggle-archived">${state.showArchived ? 'Hide Archived' : 'Show Archived'}</button>
            </div>
          </div>

          <div class="pt-stack" style="gap:10px;">
            ${filtered.map((c) => {
              const m = metaFor(c.id);
              return `
                <div class="pt-mf-deck-item ${m.archived ? 'is-archived' : ''}">
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
                    <div class="pt-btn-row" style="gap:6px;">
                      <span class="pt-badge pt-badge-accent">${esc(c.category)}</span>
                      <span class="pt-badge ${c.source === 'Personal' ? 'pt-badge-success' : 'pt-badge-neutral'}">${esc(c.source)}</span>
                      <span class="pt-small pt-mono">Reviews: ${m.timesReviewed}</span>
                    </div>
                    <div class="pt-btn-row" style="gap:6px;">
                      ${c.source === 'Personal' ? `
                        <button type="button" class="pt-btn pt-btn-sm" data-mf-edit="${esc(c.id)}">Edit</button>
                        <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-mf-del="${esc(c.id)}">Delete</button>` : ''}
                      <button type="button" class="pt-btn pt-btn-sm" data-mf-arch="${esc(c.id)}">${m.archived ? 'Unarchive' : 'Archive'}</button>
                    </div>
                  </div>
                  <div class="pt-mf-deck-front"><span class="pt-kicker">Front:</span> ${esc(c.front)}</div>
                  <div class="pt-mf-deck-back"><span class="pt-kicker">Reframe:</span> ${esc(c.back)}</div>
                </div>`;
            }).join('')}
          </div>
        </section>`;
    }

    function paint() {
      const modes = [
        { id: 'free', label: 'Free Study' },
        { id: 'session', label: 'Study Session' },
        { id: 'deck', label: 'Deck Manager' }
      ];
      let html = '';
      if (state.mode === 'free') html = renderFreeMode();
      else if (state.mode === 'session') html = renderSessionMode();
      else html = renderDeckMode();

      bodyEl.innerHTML = `
        <div class="pt-subtabs" role="tablist">
          ${modes.map((m) => `<button type="button" class="pt-subtab ${state.mode === m.id ? 'is-active' : ''}" data-mf-mode="${m.id}">${m.label}</button>`).join('')}
        </div>
        ${html}
      `;

      bodyEl.querySelectorAll('[data-mf-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.mode = btn.getAttribute('data-mf-mode');
          state.isFlipped = false;
          save();
          paint();
        });
      });

      function handleFlip() {
        state.isFlipped = !state.isFlipped;
        let flippedCard = null;
        if (state.isFlipped) {
          if (state.mode === 'free') {
            const pool = activeCards(state.categoryFilter);
            const cid = (state.freeOrder || [])[state.freeIndex];
            flippedCard = pool.find((c) => c.id === cid) || pool[0];
            if (flippedCard) markReviewed(flippedCard.id);
          } else if (state.mode === 'session' && state.session && !state.session.completed) {
            const cid = state.session.queue[state.session.index];
            if (!state.session.reviewedIds.includes(cid)) {
              state.session.reviewedIds.push(cid);
              markReviewed(cid);
            }
          }
        }
        save();
        const cardEl = bodyEl.querySelector('#mf-flip-card');
        if (cardEl && state.mode === 'free') {
          cardEl.classList.toggle('is-flipped', state.isFlipped);
          const fbtn = bodyEl.querySelector('#mf-flip-btn');
          if (fbtn) fbtn.textContent = state.isFlipped ? 'Show Front' : 'Reveal Reframe (Space)';
          const revEl = bodyEl.querySelector('#mf-rev-count');
          if (revEl && flippedCard) {
            revEl.textContent = `${flippedCard.category} · Reviewed ${metaFor(flippedCard.id).timesReviewed}`;
          }
        } else {
          paint();
        }
      }

      const flipCard = bodyEl.querySelector('#mf-flip-card');
      if (flipCard) flipCard.addEventListener('click', handleFlip);
      const flipBtn = bodyEl.querySelector('#mf-flip-btn');
      if (flipBtn) flipBtn.addEventListener('click', handleFlip);

      bodyEl.querySelectorAll('[data-mf-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.categoryFilter = btn.getAttribute('data-mf-cat');
          state.freeIndex = 0;
          state.isFlipped = false;
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-mf-open-deck]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.mode = 'deck';
          state.isFlipped = false;
          save();
          paint();
        });
      });

      const shufBtn = bodyEl.querySelector('#mf-shuffle-btn');
      if (shufBtn) {
        shufBtn.addEventListener('click', () => {
          state.freeOrder = shuffleArr(activeCards(state.categoryFilter).map((c) => c.id));
          state.freeIndex = 0;
          state.isFlipped = false;
          save();
          paint();
        });
      }

      const prevBtn = bodyEl.querySelector('#mf-prev-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          state.freeIndex -= 1;
          state.isFlipped = false;
          save();
          paint();
        });
      }

      const nextBtn = bodyEl.querySelector('#mf-next-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          state.freeIndex += 1;
          state.isFlipped = false;
          save();
          paint();
        });
      }

      // Session listeners
      bodyEl.querySelectorAll('[data-mf-sess-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.sessionCategory = btn.getAttribute('data-mf-sess-cat');
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-mf-start]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cnt = Number(btn.getAttribute('data-mf-start'));
          const q = shuffleArr(activeCards(state.sessionCategory || 'All').map((c) => c.id)).slice(0, cnt);
          state.session = { size: cnt, queue: q, index: 0, reviewedIds: [], completed: false };
          state.isFlipped = false;
          save();
          paint();
        });
      });

      const sessPrev = bodyEl.querySelector('#mf-sess-prev');
      if (sessPrev) {
        sessPrev.addEventListener('click', () => {
          if (state.session.index > 0) {
            state.session.index -= 1;
            state.isFlipped = false;
            save();
            paint();
          }
        });
      }

      const sessNext = bodyEl.querySelector('#mf-sess-next');
      if (sessNext) {
        sessNext.addEventListener('click', () => {
          const cid = state.session.queue[state.session.index];
          if (!state.session.reviewedIds.includes(cid)) {
            state.session.reviewedIds.push(cid);
            markReviewed(cid);
          }
          if (state.session.index >= state.session.queue.length - 1) {
            state.session.completed = true;
          } else {
            state.session.index += 1;
          }
          state.isFlipped = false;
          save();
          paint();
        });
      }

      const sessReset = bodyEl.querySelector('#mf-session-reset');
      if (sessReset) sessReset.addEventListener('click', () => { state.session = null; state.isFlipped = false; save(); paint(); });
      const sessFree = bodyEl.querySelector('#mf-session-free');
      if (sessFree) sessFree.addEventListener('click', () => { state.session = null; state.mode = 'free'; state.isFlipped = false; save(); paint(); });

      // Deck Manager listeners
      const saveCardBtn = bodyEl.querySelector('#mf-save-card-btn');
      if (saveCardBtn) {
        saveCardBtn.addEventListener('click', () => {
          const f = (bodyEl.querySelector('#mf-new-front').value || '').trim();
          const b = (bodyEl.querySelector('#mf-new-back').value || '').trim();
          const cat = bodyEl.querySelector('#mf-new-cat').value;
          const tags = (bodyEl.querySelector('#mf-new-tags').value || '').split(',').map((t) => t.trim()).filter(Boolean);
          if (!f || !b) return;
          if (state.editingCardId) {
            const target = state.personalCards.find((c) => c.id === state.editingCardId);
            if (target) { target.front = f; target.back = b; target.category = cat; target.tags = tags; }
            state.editingCardId = null;
          } else {
            state.personalCards.unshift({ id: uid('pmf'), front: f, back: b, category: cat, tags });
          }
          save();
          paint();
        });
      }

      const cancelEditBtn = bodyEl.querySelector('#mf-cancel-edit-btn');
      if (cancelEditBtn) cancelEditBtn.addEventListener('click', () => { state.editingCardId = null; save(); paint(); });

      const searchEl = bodyEl.querySelector('#mf-search');
      if (searchEl) {
        searchEl.addEventListener('input', () => {
          state.searchQuery = searchEl.value;
          const pos = searchEl.selectionStart;
          save();
          paint();
          const newS = bodyEl.querySelector('#mf-search');
          if (newS) { newS.focus(); try { newS.setSelectionRange(pos, pos); } catch (e) {} }
        });
      }

      const deckCat = bodyEl.querySelector('#mf-deck-cat');
      if (deckCat) deckCat.addEventListener('change', () => { state.categoryFilter = deckCat.value; save(); paint(); });

      const togArch = bodyEl.querySelector('#mf-toggle-archived');
      if (togArch) togArch.addEventListener('click', () => { state.showArchived = !state.showArchived; save(); paint(); });

      bodyEl.querySelectorAll('[data-mf-edit]').forEach((btn) => {
        btn.addEventListener('click', () => { state.editingCardId = btn.getAttribute('data-mf-edit'); save(); paint(); });
      });

      bodyEl.querySelectorAll('[data-mf-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-mf-del');
          state.personalCards = state.personalCards.filter((c) => c.id !== id);
          delete state.cardMeta[id];
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-mf-arch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-mf-arch');
          const m = metaFor(id);
          state.cardMeta[id] = { ...m, archived: !m.archived };
          save();
          paint();
        });
      });
    }

    // Keyboard shortcuts for Free Study & Session
    function onKeyDown(e) {
      if (!bodyEl.isConnected) {
        document.removeEventListener('keydown', onKeyDown);
        return;
      }
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (state.mode !== 'free' && state.mode !== 'session') return;
      if (e.code === 'Space') {
        e.preventDefault();
        const fb = bodyEl.querySelector('#mf-flip-btn');
        if (fb) fb.click();
      } else if (e.code === 'ArrowRight') {
        const nb = bodyEl.querySelector('#mf-next-btn') || bodyEl.querySelector('#mf-sess-next');
        if (nb && !nb.disabled) nb.click();
      } else if (e.code === 'ArrowLeft') {
        const pb = bodyEl.querySelector('#mf-prev-btn') || bodyEl.querySelector('#mf-sess-prev');
        if (pb && !pb.disabled) pb.click();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    activeCleanup = () => document.removeEventListener('keydown', onKeyDown);
    paint();
  }

  /* ========================================================================
     TOOL 6: IMPOSTER RESET PROTOCOL (Resilience)
     ======================================================================== */
  const IRP_NORMALIZATION_FACTS = [
    'Even tenured professors with 100+ publications report imposter feelings.',
    'Albert Einstein once said: "The exaggerated esteem in which my lifework is held makes me very ill at ease."',
    'Up to 73% of medical students reported moderate-to-severe imposter feelings in a cross-sectional study (Neufeld et al., 2023).',
    'Imposter feelings are more common in high-achievers. Your doubt is a side effect of your standards.',
    'Maya Angelou published 11 books and still said: "I have written 11 books, but each time I think, \'Uh oh, they\'re going to find me out now.\'"',
    "Research shows imposter feelings peak during transitions like a new role, new project, or new environment. It's a signal of growth.",
    'A systematic review of 62 studies (N = 14,161) found imposter prevalence ranging from 9% to 82% across screening tools (Bravata et al., 2020), and a 2025 meta-analysis of 30 studies (N = 11,483) found a 62% pooled prevalence among trainees and health providers (Salari et al., 2025).',
    "The fact that you're here doing this exercise means you're already ahead of most people who just white-knuckle through self-doubt.",
    'Imposter feelings are strongest in people who care deeply about quality. Your doubt reflects how high your standards are.',
    "Neil Gaiman once stood at a party thinking he didn't belong, then met Neil Armstrong, who felt the same way."
  ];

  const IRP_BOTH_AND_TEMPLATES = [
    "I feel like a fraud right now AND studies show most trainees experience this (~62% pooled; Salari et al., 2025)—my data proves I'm competent.",
    "I'm doubting myself AND I have concrete evidence of my capabilities.",
    "This feels overwhelming AND I've successfully navigated challenges like this before.",
    "I'm questioning my abilities AND my track record shows consistent growth."
  ];

  const IRP_ACTION_LABELS = {
    'simple-interaction': 'Simple Low-Stakes Interaction',
    'recall-interaction': 'Recalled Positive Interaction'
  };

  function irpDefaultState() {
    return {
      step: 0, // 0..6
      seenFactIndices: [],
      currentFactIdx: 0,
      draft: {
        trigger: '',
        evidence_1: '',
        evidence_2: '',
        evidence_3: '',
        evidence_4: '',
        evidence_5: '',
        reframed_narrative: '',
        gratitude: '',
        action_type: 'simple-interaction',
        action_details: ''
      },
      history: []
    };
  }

  function renderImposterReset(bodyEl) {
    let state = getToolData('imposter-reset', irpDefaultState());
    if (!state.draft) state = irpDefaultState();

    let timers = [];
    let irpStepErr = '';
    function clearTimers() {
      timers.forEach((t) => clearInterval(t));
      timers = [];
    }
    activeCleanup = clearTimers;

    function save() {
      setToolData('imposter-reset', state);
    }

    function irpValidateStep(stepNum, d) {
      if (stepNum === 1) {
        if ((d.trigger || '').trim().length < 10) return 'Write at least 10 characters naming the imposter thought.';
      } else if (stepNum === 2) {
        const reqOk = [d.evidence_1, d.evidence_2, d.evidence_3].every((x) => (x || '').trim().length >= 5);
        if (!reqOk) return 'Enter at least 3 objective evidence points (minimum 5 characters each).';
      } else if (stepNum === 3) {
        const val = (d.reframed_narrative || '').trim();
        if (val.length < 20) return 'Write at least 20 characters for your Both/And reframe.';
        if (val.toLowerCase() === (d.trigger || '').trim().toLowerCase()) {
          return 'Your reframe should differ from the original imposter thought—add the "AND [evidence]" synthesis.';
        }
      } else if (stepNum === 4) {
        if ((d.gratitude || '').trim().length < 10) return 'Write at least 10 characters acknowledging one strength or progress point.';
      } else if (stepNum === 5) {
        if ((d.action_details || '').trim().length < 10) return 'Describe your low-stakes connection or recalled positive interaction (min 10 chars).';
      }
      return '';
    }

    function irpFirstIncompleteStep(d) {
      for (let st = 1; st <= 5; st += 1) {
        if (irpValidateStep(st, d)) return st;
      }
      return 6;
    }

    function pickNextFact() {
      let seen = state.seenFactIndices || [];
      if (seen.length >= IRP_NORMALIZATION_FACTS.length) seen = [];
      const avail = IRP_NORMALIZATION_FACTS.map((_, i) => i).filter((i) => !seen.includes(i));
      const pick = avail[Math.floor(Math.random() * avail.length)] || 0;
      seen.push(pick);
      state.seenFactIndices = seen;
      state.currentFactIdx = pick;
      save();
      return IRP_NORMALIZATION_FACTS[pick];
    }

    function toMarkdown(item) {
      const ev = [item.evidence_1, item.evidence_2, item.evidence_3, item.evidence_4, item.evidence_5]
        .filter((x) => x && x.trim())
        .map((x, i) => `${i + 1}. ${x}`)
        .join('\n');
      const actionLabel = IRP_ACTION_LABELS[item.action_type] || item.action_type || 'Low-Stakes Action';
      return `# Imposter Reset Protocol — ${item.date}\n\n## 1. Imposter Thought\n> ${item.trigger}\n\n## 2. Objective Evidence\n${ev}\n\n## 3. Dialectical Both/And Reframe\n${item.reframed_narrative}\n\n## 4. Gratitude & Compassion\n${item.gratitude}\n\n## 5. Low-Stakes Action (${actionLabel})\n${item.action_details}\n`;
    }

    function paint() {
      clearTimers();
      const s = state.step;
      const d = state.draft;
      const stepsMeta = [
        '0. Ground', '1. Spot', '2. Evidence', '3. Rewrite', '4. Compassion', '5. Connect', '6. Complete'
      ];

      let stepHtml = '';
      if (s === 0) {
        stepHtml = `
          <div class="pt-stack">
            <div class="pt-grid-3">
              <div class="pt-card-subtle"><strong class="pt-irp-stat-num">62%</strong><div class="pt-small">pooled prevalence across 30 studies (Salari et al., 2025; ~70% widely cited lifetime estimate, Sakulku &amp; Alexander, 2011)</div></div>
              <div class="pt-card-subtle"><strong class="pt-irp-stat-num">9%–82%</strong><div class="pt-small">prevalence range across 62 studies, clustering high in trainees (Bravata et al., 2020; up to 73% in Neufeld et al., 2023)</div></div>
              <div class="pt-card-subtle"><strong class="pt-irp-stat-num">5 Minutes</strong><div class="pt-small">structured evidence audit + Both/And reframe</div></div>
            </div>
            <details class="pt-card-subtle pt-irp-why">
              <summary>Why This Protocol Works (3 Evidence-Based Mechanisms)</summary>
              <div class="pt-irp-why-list">
                <div>
                  <strong>01. Selection Bias of the Brain</strong>
                  <p class="pt-small" style="margin-top:4px;">Threat scanning magnifies gaps and filters out competence. An objective evidence audit forces your working memory to weigh verifiable mastery facts.</p>
                </div>
                <div>
                  <strong>02. Why Generic Affirmations Fail Researchers</strong>
                  <p class="pt-small" style="margin-top:4px;">Empty cheerleading triggers analytical pushback. Dialectical "Both/And" reframing (Linehan, 1993) holds honest self-doubt alongside documented proof.</p>
                </div>
                <div>
                  <strong>03. Breaking Pluralistic Ignorance</strong>
                  <p class="pt-small" style="margin-top:4px;">Academics routinely assume peers feel effortlessly confident while hiding private doubt (Prentice &amp; Miller, 1993). One low-stakes connection breaks isolation.</p>
                </div>
              </div>
            </details>
            <div class="pt-breath-stage">
              <div class="pt-breath-circle"><span id="irp-breath-label">Inhale (4s)</span></div>
              <p class="pt-irp-guidance" style="text-align:center;max-width:46ch;">Take one slow breath. 4 seconds in, 4 seconds out. Interrupt the spiral before answering it.</p>
              <div class="pt-btn-row">
                <button type="button" class="pt-btn pt-btn-primary" id="irp-ready-btn" disabled>I'm Ready (<span id="irp-countdown" class="pt-mono pt-num">12</span>s)</button>
                <button type="button" class="pt-btn pt-btn-ghost" id="irp-skip-btn">Skip Timer &amp; Begin &rarr;</button>
              </div>
            </div>
          </div>`;
      } else if (s === 1) {
        stepHtml = `
          <div class="pt-stack">
            <div>
              <h2 class="pt-card-title">Step 1: Spot the Imposter Thought (1 Min)</h2>
              <p class="pt-irp-guidance">Externalize the exact harsh sentence in your head. This selection bias of the brain is common across academia (~62% pooled prevalence in Salari et al., 2025; ~70% widely cited lifetime estimate discussed in Sakulku &amp; Alexander, 2011).</p>
            </div>
            <div class="pt-field">
              <div class="pt-field-head">
                <label class="pt-label" for="irp-trigger">What is the imposter voice saying right now? (10–200 chars)</label>
                <span class="pt-counter" id="irp-cnt-trigger">${d.trigger.length}/200</span>
              </div>
              <textarea id="irp-trigger" maxlength="200" class="pt-textarea" placeholder="e.g., Everyone else in this lab knows what they are doing and I was admitted by mistake...">${esc(d.trigger)}</textarea>
            </div>
            <div id="irp-err" class="pt-alert pt-alert-danger" style="display:${irpStepErr ? 'block' : 'none'};">${esc(irpStepErr)}</div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn" data-irp-step="0">&larr; Back</button>
              <button type="button" class="pt-btn pt-btn-primary" id="irp-next-1">Next: Collect Objective Evidence &rarr;</button>
            </div>
          </div>`;
      } else if (s === 2) {
        const fact = IRP_NORMALIZATION_FACTS[state.currentFactIdx] || IRP_NORMALIZATION_FACTS[0];
        const evFields = [
          { id: 'evidence_1', label: 'Data Point 1 *', req: true },
          { id: 'evidence_2', label: 'Data Point 2 *', req: true },
          { id: 'evidence_3', label: 'Data Point 3 *', req: true },
          { id: 'evidence_4', label: 'Data Point 4 (Optional)', req: false },
          { id: 'evidence_5', label: 'Data Point 5 (Optional)', req: false }
        ];
        stepHtml = `
          <div class="pt-stack">
            <div>
              <h2 class="pt-card-title">Step 2: Collect 3–5 Objective Evidence Points (1 Min)</h2>
              <p class="pt-irp-guidance">List facts, not opinions—verifiable evidence cannot be argued away. Documenting concrete mastery achievements counters imposter feelings and rebuilds self-efficacy (Clance &amp; Imes, 1978; Bandura, 1977).</p>
            </div>
            <div class="pt-alert pt-alert-accent" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
              <span id="irp-fact-text" class="pt-irp-quote" style="margin:0;">${esc(fact)}</span>
              <button type="button" class="pt-btn pt-btn-sm" id="irp-new-fact">Another Fact</button>
            </div>
            <div class="pt-card-subtle pt-small">
              <strong>Pick from these 4 categories:</strong>
              <ul style="margin:6px 0 0;padding-left:18px;">
                <li><strong>Something I was selected for</strong> (admission, scholarship, fellowship, TA post)</li>
                <li><strong>A skill I demonstrated recently</strong> (code that ran, analysis, feedback given)</li>
                <li><strong>A moment someone acknowledged my work</strong> (advisor note, peer or student comment)</li>
                <li><strong>Something difficult I completed</strong> (lit review, grant, presentation, coursework)</li>
              </ul>
            </div>
            <div class="pt-stack" style="gap:10px;">
              ${evFields.map((ef) => `
                <div class="pt-field">
                  <div class="pt-field-head">
                    <label class="pt-label" for="irp-${ef.id}">${esc(ef.label)}</label>
                    <span class="pt-counter" id="irp-cnt-${ef.id}">${(d[ef.id] || '').length}/150</span>
                  </div>
                  <input id="irp-${ef.id}" type="text" maxlength="150" class="pt-input" data-irp-field="${ef.id}" value="${esc(d[ef.id] || '')}" placeholder="Write a specific fact with names, dates, or numbers..." />
                </div>`).join('')}
            </div>
            <div id="irp-err" class="pt-alert pt-alert-danger" style="display:${irpStepErr ? 'block' : 'none'};">${esc(irpStepErr)}</div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn" data-irp-step="1">&larr; Back</button>
              <button type="button" class="pt-btn pt-btn-primary" id="irp-next-2">Next: Rewrite Your Story &rarr;</button>
            </div>
          </div>`;
      } else if (s === 3) {
        stepHtml = `
          <div class="pt-stack">
            <div>
              <h2 class="pt-card-title">Step 3: Rewrite Your Story with Dialectical "Both/And" (1 Min)</h2>
              <p class="pt-irp-guidance">Imposter feelings span 9%–82% across 62 studies depending on cutoff (Bravata et al., 2020) and 62% pooled among trainees (Salari et al., 2025). Hold both the feeling AND the facts simultaneously (Dialectical Behavior Therapy; Linehan, 1993).</p>
            </div>
            <div class="pt-card-subtle">
              <div class="pt-kicker">Your original imposter thought</div>
              <div class="pt-irp-quote">"${esc(d.trigger)}"</div>
            </div>
            <div class="pt-stack" style="gap:8px;">
              <strong class="pt-small">Click a "Both/And" template to insert &amp; customize:</strong>
              ${IRP_BOTH_AND_TEMPLATES.map((tpl, i) => `
                <button type="button" class="pt-template-chip" data-irp-tpl="${i}">"${esc(tpl)}"</button>`).join('')}
            </div>
            <div class="pt-field">
              <div class="pt-field-head">
                <label class="pt-label" for="irp-reframed">Your Reframed Statement (20–300 chars)</label>
                <span class="pt-counter" id="irp-cnt-reframed">${d.reframed_narrative.length}/300</span>
              </div>
              <textarea id="irp-reframed" maxlength="300" class="pt-textarea" placeholder="Use 'Both/And': '[Your feeling] AND [The factual evidence]...' ">${esc(d.reframed_narrative)}</textarea>
            </div>
            <div id="irp-err" class="pt-alert pt-alert-danger" style="display:${irpStepErr ? 'block' : 'none'};">${esc(irpStepErr)}</div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn" data-irp-step="2">&larr; Back</button>
              <button type="button" class="pt-btn pt-btn-primary" id="irp-next-3">Next: Build Compassion &rarr;</button>
            </div>
          </div>`;
      } else if (s === 4) {
        stepHtml = `
          <div class="pt-stack">
            <div>
              <h2 class="pt-card-title">Step 4: Build Compassion (1 Min)</h2>
              <p class="pt-irp-guidance">Acknowledge one strength or progress point you are grateful for to counter negativity bias.</p>
            </div>
            <div class="pt-card-subtle pt-small">
              <strong>Prompts:</strong> Personal qualities (persistence, curiosity) · Skills developed (writing, coding, teaching) · Support systems · Opportunities · Growth moments
            </div>
            <div class="pt-field">
              <div class="pt-field-head">
                <label class="pt-label" for="irp-gratitude">Your Gratitude Statement (10–200 chars)</label>
                <span class="pt-counter" id="irp-cnt-gratitude">${d.gratitude.length}/200</span>
              </div>
              <textarea id="irp-gratitude" maxlength="200" class="pt-textarea" placeholder="e.g., I'm grateful for my persistence through messy data analysis and my mentor's candid feedback.">${esc(d.gratitude)}</textarea>
            </div>
            <div id="irp-err" class="pt-alert pt-alert-danger" style="display:${irpStepErr ? 'block' : 'none'};">${esc(irpStepErr)}</div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn" data-irp-step="3">&larr; Back</button>
              <button type="button" class="pt-btn pt-btn-primary" id="irp-next-4">Next: Take Action &amp; Connect &rarr;</button>
            </div>
          </div>`;
      } else if (s === 5) {
        stepHtml = `
          <div class="pt-stack">
            <div>
              <h2 class="pt-card-title">Step 5: Take Action &amp; Connect (1 Min)</h2>
              <p class="pt-irp-guidance">Sharing doubts with peers breaks pluralistic ignorance—the illusion that everyone else feels effortlessly confident (Prentice &amp; Miller, 1993). Take one low-stakes step to break isolation.</p>
            </div>
            <div class="pt-stack" style="gap:8px;">
              <label class="pt-radio-card">
                <input type="radio" name="irp-act-type" value="simple-interaction" ${d.action_type === 'simple-interaction' ? 'checked' : ''} />
                <div>
                  <strong>Simple interaction (low stakes)</strong>
                  <div class="pt-small">Send a thank-you email, comment on a colleague's paper, or ask a simple question in group chat.</div>
                </div>
              </label>
              <label class="pt-radio-card">
                <input type="radio" name="irp-act-type" value="recall-interaction" ${d.action_type === 'recall-interaction' ? 'checked' : ''} />
                <div>
                  <strong>Recall a positive interaction</strong>
                  <div class="pt-small">Remember a past moment when a colleague, advisor, or student validated your work.</div>
                </div>
              </label>
            </div>
            <div class="pt-field">
              <div class="pt-field-head">
                <label class="pt-label" for="irp-act-details">Your Action Plan or Recalled Interaction (10–300 chars)</label>
                <span class="pt-counter" id="irp-cnt-act">${d.action_details.length}/300</span>
              </div>
              <textarea id="irp-act-details" maxlength="300" class="pt-textarea" placeholder="Describe the concrete micro-interaction...">${esc(d.action_details)}</textarea>
            </div>
            <div id="irp-err" class="pt-alert pt-alert-danger" style="display:${irpStepErr ? 'block' : 'none'};">${esc(irpStepErr)}</div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn" data-irp-step="4">&larr; Back</button>
              <button type="button" class="pt-btn pt-btn-success" id="irp-finish-btn">Complete Reset Protocol ✓</button>
            </div>
          </div>`;
      } else {
        const latest = state.history[0];
        const actLabel = latest ? (IRP_ACTION_LABELS[latest.action_type] || latest.action_type) : '';
        stepHtml = latest ? `
          <div class="pt-celebrate-box pt-stack" style="text-align:left;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
              <div>
                <span class="pt-badge pt-badge-success">Protocol Complete</span>
                <h2 class="pt-card-title" style="margin:6px 0 0;">Confidence Re-Aligned With Your Evidence</h2>
              </div>
              <div class="pt-btn-row">
                <button type="button" class="pt-btn pt-btn-sm" id="irp-dl-latest">Download Markdown (.md)</button>
                <button type="button" class="pt-btn pt-btn-sm" id="irp-copy-latest">Copy Summary</button>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" id="irp-new-reset">Start New Reset</button>
              </div>
            </div>
            <div><strong>Thought Spotted:</strong> "${esc(latest.trigger)}"</div>
            <div><strong>Both/And Reframe:</strong> ${esc(latest.reframed_narrative)}</div>
            <div><strong>Action (${esc(actLabel)}):</strong> ${esc(latest.action_details)}</div>
          </div>` : '';
      }

      const historyHtml = state.history.length ? `
        <section class="pt-card pt-zone-results pt-stack">
          <h3 class="pt-card-title" style="margin:0;">Completion History (<span class="pt-num">${state.history.length}</span>)</h3>
          <div class="pt-stack" style="gap:8px;">
            ${state.history.map((h) => `
              <details class="pt-gj-day-card">
                <summary>
                  <span>${esc(formatDateNice(h.date))} · "${esc(h.trigger.slice(0, 65))}${h.trigger.length > 65 ? '...' : ''}"</span>
                  <button type="button" class="pt-btn pt-btn-sm" data-irp-dl="${esc(h.id)}">Export .md</button>
                </summary>
                <div class="pt-stack" style="gap:6px;margin-top:10px;">
                  <div><strong>Evidence:</strong> ${[h.evidence_1, h.evidence_2, h.evidence_3, h.evidence_4, h.evidence_5].filter(Boolean).map(esc).join(' · ')}</div>
                  <div><strong>Reframe:</strong> ${esc(h.reframed_narrative)}</div>
                  <div><strong>Gratitude:</strong> ${esc(h.gratitude)}</div>
                  <div><strong>Action (${esc(IRP_ACTION_LABELS[h.action_type] || h.action_type)}):</strong> ${esc(h.action_details)}</div>
                </div>
              </details>`).join('')}
          </div>
        </section>` : '';

      bodyEl.innerHTML = `
        <section class="pt-card pt-stack">
          <div class="pt-irp-disclaimer">
            <span><strong>Note:</strong> This is a self-reflection tool, not therapy or psychological advice.</span>
            <span class="pt-small">All entries stay locally in your browser.</span>
          </div>
          <div class="pt-stepper">
            ${stepsMeta.map((lbl, idx) => `
              <button type="button" class="pt-step-pill ${s === idx ? 'is-active' : s > idx ? 'is-done' : ''}" data-irp-step="${idx}" ${idx === 6 && s !== 6 ? 'disabled' : ''}>${lbl}</button>`).join('')}
          </div>
          ${stepHtml}
        </section>
        ${historyHtml}
      `;

      // Stepper clicks — enforce validation before allowing forward jumps past incomplete steps
      bodyEl.querySelectorAll('[data-irp-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = Number(btn.getAttribute('data-irp-step'));
          if (target === 6 && state.step !== 6) return;
          if (target <= state.step || target <= 1) {
            irpStepErr = '';
            state.step = target;
            save();
            paint();
            return;
          }
          const firstBad = irpFirstIncompleteStep(state.draft);
          if (target > firstBad) {
            irpStepErr = irpValidateStep(firstBad, state.draft);
            state.step = firstBad;
            save();
            paint();
            return;
          }
          irpStepErr = '';
          state.step = target;
          save();
          paint();
        });
      });

      // Step 0 timers
      if (s === 0) {
        const bLbl = bodyEl.querySelector('#irp-breath-label');
        const readyBtn = bodyEl.querySelector('#irp-ready-btn');
        const skipBtn = bodyEl.querySelector('#irp-skip-btn');
        let sec = 0;
        let remain = 12;
        const iv = setInterval(() => {
          if (!bodyEl.isConnected) { clearTimers(); return; }
          sec += 1;
          const phase = (sec % 8) < 4 ? 'Inhale (4s)' : 'Exhale (4s)';
          if (bLbl) bLbl.textContent = phase;
          if (remain > 0) {
            remain -= 1;
            if (remain === 0 && readyBtn) {
              readyBtn.disabled = false;
              readyBtn.textContent = "I'm Ready →";
            } else {
              const cd = bodyEl.querySelector('#irp-countdown');
              if (cd) cd.textContent = String(remain);
            }
          }
        }, 1000);
        timers.push(iv);

        if (readyBtn) readyBtn.addEventListener('click', () => { irpStepErr = ''; state.step = 1; save(); paint(); });
        if (skipBtn) skipBtn.addEventListener('click', () => { irpStepErr = ''; state.step = 1; save(); paint(); });
      }

      // Step 1
      const trigEl = bodyEl.querySelector('#irp-trigger');
      if (trigEl) {
        trigEl.addEventListener('input', () => {
          state.draft.trigger = trigEl.value;
          const c = bodyEl.querySelector('#irp-cnt-trigger');
          if (c) c.textContent = `${trigEl.value.length}/200`;
          save();
        });
      }
      const n1 = bodyEl.querySelector('#irp-next-1');
      if (n1) {
        n1.addEventListener('click', () => {
          const msg = irpValidateStep(1, state.draft);
          if (msg) {
            const err = bodyEl.querySelector('#irp-err');
            err.textContent = msg;
            err.style.display = 'block';
            return;
          }
          irpStepErr = '';
          pickNextFact();
          state.step = 2;
          save();
          paint();
        });
      }

      // Step 2
      const factBtn = bodyEl.querySelector('#irp-new-fact');
      if (factBtn) {
        factBtn.addEventListener('click', () => {
          const f = pickNextFact();
          const ft = bodyEl.querySelector('#irp-fact-text');
          if (ft) ft.textContent = f;
        });
      }
      bodyEl.querySelectorAll('[data-irp-field]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const k = inp.getAttribute('data-irp-field');
          state.draft[k] = inp.value;
          const c = bodyEl.querySelector(`#irp-cnt-${k}`);
          if (c) c.textContent = `${inp.value.length}/150`;
          save();
        });
      });
      const n2 = bodyEl.querySelector('#irp-next-2');
      if (n2) {
        n2.addEventListener('click', () => {
          const msg = irpValidateStep(2, state.draft);
          if (msg) {
            const err = bodyEl.querySelector('#irp-err');
            err.textContent = msg;
            err.style.display = 'block';
            return;
          }
          irpStepErr = '';
          state.step = 3;
          save();
          paint();
        });
      }

      // Step 3
      const refEl = bodyEl.querySelector('#irp-reframed');
      if (refEl) {
        refEl.addEventListener('input', () => {
          state.draft.reframed_narrative = refEl.value;
          const c = bodyEl.querySelector('#irp-cnt-reframed');
          if (c) c.textContent = `${refEl.value.length}/300`;
          save();
        });
      }
      bodyEl.querySelectorAll('[data-irp-tpl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tpl = IRP_BOTH_AND_TEMPLATES[Number(btn.getAttribute('data-irp-tpl'))];
          if (refEl && tpl) {
            refEl.value = tpl;
            state.draft.reframed_narrative = tpl;
            const c = bodyEl.querySelector('#irp-cnt-reframed');
            if (c) c.textContent = `${tpl.length}/300`;
            save();
            refEl.focus();
          }
        });
      });
      const n3 = bodyEl.querySelector('#irp-next-3');
      if (n3) {
        n3.addEventListener('click', () => {
          const msg = irpValidateStep(3, state.draft);
          if (msg) {
            const err = bodyEl.querySelector('#irp-err');
            err.textContent = msg;
            err.style.display = 'block';
            return;
          }
          irpStepErr = '';
          state.step = 4;
          save();
          paint();
        });
      }

      // Step 4
      const gratEl = bodyEl.querySelector('#irp-gratitude');
      if (gratEl) {
        gratEl.addEventListener('input', () => {
          state.draft.gratitude = gratEl.value;
          const c = bodyEl.querySelector('#irp-cnt-gratitude');
          if (c) c.textContent = `${gratEl.value.length}/200`;
          save();
        });
      }
      const n4 = bodyEl.querySelector('#irp-next-4');
      if (n4) {
        n4.addEventListener('click', () => {
          const msg = irpValidateStep(4, state.draft);
          if (msg) {
            const err = bodyEl.querySelector('#irp-err');
            err.textContent = msg;
            err.style.display = 'block';
            return;
          }
          irpStepErr = '';
          state.step = 5;
          save();
          paint();
        });
      }

      // Step 5
      bodyEl.querySelectorAll('input[name="irp-act-type"]').forEach((r) => {
        r.addEventListener('change', () => { state.draft.action_type = r.value; save(); });
      });
      const actEl = bodyEl.querySelector('#irp-act-details');
      if (actEl) {
        actEl.addEventListener('input', () => {
          state.draft.action_details = actEl.value;
          const c = bodyEl.querySelector('#irp-cnt-act');
          if (c) c.textContent = `${actEl.value.length}/300`;
          save();
        });
      }
      const finBtn = bodyEl.querySelector('#irp-finish-btn');
      if (finBtn) {
        finBtn.addEventListener('click', () => {
          const firstBad = irpFirstIncompleteStep(state.draft);
          if (firstBad <= 5) {
            irpStepErr = irpValidateStep(firstBad, state.draft);
            if (firstBad !== state.step) {
              state.step = firstBad;
              save();
              paint();
            } else {
              const err = bodyEl.querySelector('#irp-err');
              err.textContent = irpStepErr;
              err.style.display = 'block';
            }
            return;
          }
          irpStepErr = '';
          const completed = { id: uid('irp'), date: todayISO(), ...state.draft };
          state.history.unshift(completed);
          state.draft = irpDefaultState().draft;
          state.step = 6;
          save();
          paint();
        });
      }

      // Step 6 & History Exports
      const dlLatest = bodyEl.querySelector('#irp-dl-latest');
      if (dlLatest && state.history[0]) {
        dlLatest.addEventListener('click', () => {
          downloadFile(`imposter-reset-${state.history[0].date}.md`, toMarkdown(state.history[0]), 'text/markdown;charset=utf-8');
        });
      }
      const cpLatest = bodyEl.querySelector('#irp-copy-latest');
      if (cpLatest && state.history[0]) {
        cpLatest.addEventListener('click', () => copyWithFeedback(toMarkdown(state.history[0]), cpLatest));
      }
      const newReset = bodyEl.querySelector('#irp-new-reset');
      if (newReset) {
        newReset.addEventListener('click', () => { state.step = 0; save(); paint(); });
      }
      bodyEl.querySelectorAll('[data-irp-dl]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const item = state.history.find((h) => h.id === btn.getAttribute('data-irp-dl'));
          if (item) downloadFile(`imposter-reset-${item.date}.md`, toMarkdown(item), 'text/markdown;charset=utf-8');
        });
      });
    }

    paint();
  }

  /* ========================================================================
     TOOL 7: WALK · WORK · WIN + WEEKLY FOCUS PLANNER (Quick Start)
     ======================================================================== */
  const WWW_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const WFP_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  function parseTimeToken(tok) {
    const m = String(tok || '').trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
    if (!m) return null;
    let h = Number(m[1]);
    const min = m[2] ? Number(m[2]) : 0;
    const ampm = (m[3] || '').toLowerCase();
    if (ampm === 'pm' && h < 12) h += 12;
    if (ampm === 'am' && h === 12) h = 0;
    if (h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
  }

  function parseBlockTimeRange(timeStr, fallbackMins) {
    const dur = Math.max(15, Number(fallbackMins) || 45);
    const raw = String(timeStr || '').trim();
    if (raw) {
      const parts = raw.split(/\s*(?:–|—|-|\bto\b)\s*/i).filter(Boolean);
      if (parts.length >= 2) {
        const s = parseTimeToken(parts[0]);
        let e = parseTimeToken(parts[1]);
        if (s !== null && e !== null) {
          if (e <= s && e + 12 * 60 > s && e + 12 * 60 <= 23 * 60 + 59) e += 12 * 60;
          if (e <= s) e = Math.min(23 * 60 + 59, s + dur);
          return { startMins: s, endMins: e };
        }
      }
      const single = parseTimeToken(parts[0]);
      if (single !== null) {
        return { startMins: single, endMins: Math.min(23 * 60 + 59, single + dur) };
      }
    }
    const defStart = 9 * 60;
    return { startMins: defStart, endMins: Math.min(23 * 60 + 59, defStart + dur) };
  }

  function getUpcomingWeekdayDate(dayName, refDate) {
    const targetIsoDow = { Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5 }[dayName] || 1;
    const now = refDate ? new Date(refDate) : new Date();
    const jsDow = now.getDay();
    let offset;
    if (jsDow === 6) offset = targetIsoDow + 1;
    else if (jsDow === 0) offset = targetIsoDow;
    else offset = targetIsoDow - jsDow;
    const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}${m}${d}`;
  }

  function escapeIcsText(str) {
    return String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/\r?\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  function formatIcsDateTime(ymd, minsFromMidnight) {
    const clamped = Math.max(0, Math.min(23 * 60 + 59, Number(minsFromMidnight) || 0));
    const hh = String(Math.floor(clamped / 60)).padStart(2, '0');
    const mm = String(clamped % 60).padStart(2, '0');
    return `${ymd}T${hh}${mm}00`;
  }

  function buildPlannerIcs(planner, refDate) {
    const p = planner || {};
    const blocks = p.blocks || {};
    const tinyWins = Array.isArray(p.tinyWins) ? p.tinyWins : [];
    const activeDays = WFP_DAYS.filter((d) => {
      const blk = blocks[d];
      return blk && (blk.booked || String(blk.winIndex === undefined ? '' : blk.winIndex).trim() !== '' || (blk.time || '').trim() !== '');
    });
    if (!activeDays.length) return { ics: '', count: 0 };

    const now = refDate ? new Date(refDate) : new Date();
    const stamp =
      `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(now.getUTCDate()).padStart(2, '0')}` +
      `T${String(now.getUTCHours()).padStart(2, '0')}${String(now.getUTCMinutes()).padStart(2, '0')}${String(now.getUTCSeconds()).padStart(2, '0')}Z`;

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Edge Academia//Weekly Focus Planner//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    activeDays.forEach((day) => {
      const blk = blocks[day] || {};
      const winIdx = String(blk.winIndex === undefined ? '' : blk.winIndex).trim();
      const tw = winIdx !== '' ? tinyWins[Number(winIdx)] : null;
      const winText = tw && (tw.text || '').trim() ? tw.text.trim() : '';
      const fallbackMins = tw && tw.mins ? Number(tw.mins) : 45;
      const range = parseBlockTimeRange(blk.time, fallbackMins);
      const ymd = getUpcomingWeekdayDate(day, refDate);

      const summaryTitle = winText
        ? `Power Block — ${winText}`
        : (p.northStar || '').trim()
          ? `Power Block — ${p.northStar.trim()}`
          : `Power Block (${day})`;

      const descParts = [];
      if ((p.northStar || '').trim()) descParts.push(`North Star: ${p.northStar.trim()}`);
      if ((p.emotionalJuice || '').trim()) descParts.push(`Why: ${p.emotionalJuice.trim()}`);
      if (winText) descParts.push(`Tiny Win: ${winText} (${fallbackMins}m)`);
      if ((blk.where || '').trim()) descParts.push(`Where: ${blk.where.trim()}`);
      descParts.push('One block, one Tiny Win — Edge Academia Weekly Focus Planner.');

      lines.push(
        'BEGIN:VEVENT',
        `UID:ea-wfp-${ymd}-${day.toLowerCase()}@edgeacademia.local`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${formatIcsDateTime(ymd, range.startMins)}`,
        `DTEND:${formatIcsDateTime(ymd, range.endMins)}`,
        `SUMMARY:${escapeIcsText(summaryTitle)}`
      );
      if ((blk.where || '').trim()) {
        lines.push(`LOCATION:${escapeIcsText(blk.where.trim())}`);
      }
      lines.push(
        `DESCRIPTION:${escapeIcsText(descParts.join('\n'))}`,
        'BEGIN:VALARM',
        'TRIGGER:-PT15M',
        'ACTION:DISPLAY',
        'DESCRIPTION:Power Block starts in 15 minutes',
        'END:VALARM',
        'END:VEVENT'
      );
    });

    lines.push('END:VCALENDAR');
    return { ics: lines.join('\r\n') + '\r\n', count: activeDays.length };
  }

  function wwwDefaultState() {
    const days = {};
    WWW_DAYS.forEach((d) => { days[d] = { walk: false, work: false, win: false }; });
    const blocks = {};
    WFP_DAYS.forEach((d) => { blocks[d] = { booked: false, time: '', where: '', winIndex: '' }; });
    return {
      subTab: 'www', // 'www' | 'planner'
      www: {
        weekLabel: todayISO(),
        resultGoal: '',
        days
      },
      planner: {
        northStar: '',
        emotionalJuice: '',
        tinyWins: [
          { text: '', mins: '45', done: false },
          { text: '', mins: '30', done: false },
          { text: '', mins: '30', done: false },
          { text: '', mins: '25', done: false },
          { text: '', mins: '25', done: false }
        ],
        blocks,
        distraction: '',
        mitigationPlan: '',
        commitReduce: false,
        vizSuccess: '',
        vizFail: '',
        sessionsCompleted: 0,
        goalAccomplished: '',
        weekFeeling: '',
        succeededAt: '',
        empoweringNext: ''
      },
      archive: []
    };
  }

  function renderWWWTracker(bodyEl) {
    let state = getToolData('www-tracker', wwwDefaultState());
    if (!state.www || !state.planner) state = wwwDefaultState();
    state.planner.blocks = state.planner.blocks || {};
    WFP_DAYS.forEach((d) => {
      const existing = state.planner.blocks[d] || {};
      state.planner.blocks[d] = {
        booked: Boolean(existing.booked),
        time: existing.time || '',
        where: existing.where || '',
        winIndex: existing.winIndex === undefined || existing.winIndex === null ? '' : String(existing.winIndex)
      };
    });

    function save() {
      setToolData('www-tracker', state);
    }

    function countFullDays(days) {
      return WWW_DAYS.filter((d) => {
        const r = days[d] || {};
        return r.walk && r.work && r.win;
      }).length;
    }

    function countActiveDays(days) {
      return WWW_DAYS.filter((d) => {
        const r = days[d] || {};
        return r.walk || r.work || r.win;
      }).length;
    }

    function renderWWWTab() {
      const w = state.www;
      const fullDays = countFullDays(w.days);
      const activeDays = countActiveDays(w.days);
      return `
        <section class="pt-card pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Your One-Week Walk · Work · Win Tracker</h2>
              <p class="pt-small">Five out of seven beats burning out by Wednesday. Three tiny moves, done before lunch.</p>
            </div>
            <div class="pt-btn-row">
              <span id="www-streak-badge" class="pt-badge ${fullDays >= 5 ? 'pt-badge-success' : 'pt-badge-accent'}">
                Full Walk · Work · Win Days: ${fullDays}/7
              </span>
              <span id="www-active-badge" class="pt-badge pt-badge-neutral">Active: ${activeDays}/7</span>
            </div>
          </div>

          <div class="pt-field">
            <label class="pt-label" for="www-result-goal">This week's ONE career-altering result:</label>
            <input id="www-result-goal" type="text" class="pt-input" value="${esc(w.resultGoal)}" placeholder="e.g., Draft the complete Methods & Results sections of Paper 2" />
          </div>

          <div class="pt-www-table-wrap">
            <table class="pt-www-table">
              <thead>
                <tr>
                  <th>Day</th>
                  <th class="is-center">1. Walked?<div class="pt-www-th-sub">20–45m (tiny: 10m)</div></th>
                  <th class="is-center">2. Power Block done<div class="pt-www-th-sub">90m deep work (tiny: 25m)</div></th>
                  <th class="is-center">3. 3 wins logged<div class="pt-www-th-sub">Nightly (tiny: 1 win)</div></th>
                  <th class="is-center">Status</th>
                </tr>
              </thead>
              <tbody>
                ${WWW_DAYS.map((day) => {
                  const row = w.days[day] || { walk: false, work: false, win: false };
                  const allDone = row.walk && row.work && row.win;
                  return `
                    <tr>
                      <td><strong>${day}</strong></td>
                      <td class="is-center"><input type="checkbox" class="pt-www-checkbox" data-www-day="${day}" data-www-col="walk" ${row.walk ? 'checked' : ''} aria-label="${day} Walked" /></td>
                      <td class="is-center"><input type="checkbox" class="pt-www-checkbox" data-www-day="${day}" data-www-col="work" ${row.work ? 'checked' : ''} aria-label="${day} Power Block done" /></td>
                      <td class="is-center"><input type="checkbox" class="pt-www-checkbox" data-www-day="${day}" data-www-col="win" ${row.win ? 'checked' : ''} aria-label="${day} 3 wins logged" /></td>
                      <td class="is-center" id="www-row-stat-${day}">
                        <span class="pt-badge ${allDone ? 'pt-badge-success' : 'pt-badge-neutral'}">${allDone ? '3/3 ✓' : `${(row.walk ? 1 : 0) + (row.work ? 1 : 0) + (row.win ? 1 : 0)}/3`}</span>
                      </td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>

          <details class="pt-card-subtle">
            <summary style="cursor:pointer;font-weight:700;">Protocol &amp; Tiny-Version Floor Reference</summary>
            <div class="pt-grid-3" style="margin-top:10px;">
              <div>
                <strong>1. WALK</strong>
                <p class="pt-small">20–45m outdoors, no audio on hard days. <em>Tiny:</em> 10m out the door. <em>Identity:</em> "I'm an academic who moves daily."</p>
              </div>
              <div>
                <strong>2. WORK</strong>
                <p class="pt-small">One 90m important-not-urgent (Q2) Power Block before email/Slack, phone in another room. <em>Tiny:</em> 25m on the one thing. <em>Identity:</em> "I do my most important work before letting in any chaos to my day."</p>
              </div>
              <div>
                <strong>3. WIN</strong>
                <p class="pt-small">Log 3 wins at night to build your evidence file. <em>Tiny:</em> 1 win. <em>Identity:</em> "I make progress, I notice my progress, and my brain repeats it."</p>
              </div>
            </div>
          </details>

          <div class="pt-btn-row" id="www-archive-row">
            <button type="button" class="pt-btn pt-btn-sm" id="www-archive-week">Archive This Week &amp; Start Fresh</button>
          </div>
          <div id="www-archive-confirm" class="pt-alert pt-alert-warning" style="display:none;"></div>
        </section>`;
    }

    function renderStep1StatusHtml(p) {
      const hasNs = Boolean((p.northStar || '').trim());
      const hasWhy = Boolean((p.emotionalJuice || '').trim());
      if (!hasNs) {
        return `<span class="pt-badge pt-badge-neutral">Step 1 · 3 min</span><span class="pt-small">Pick ONE North Star goal that alone makes Friday a good week.</span>`;
      }
      if (!hasWhy) {
        return `<span class="pt-badge pt-badge-warning">Missing Your Why</span><span class="pt-small">Don't leave this blank—you'll need the emotional juice by Wednesday.</span>`;
      }
      return `<span class="pt-badge pt-badge-success">Wish + Outcome locked ✓</span><span class="pt-small">Ready for Step 2: slice into 3–5 Tiny Wins.</span>`;
    }

    function buildWinSelectOptionsHtml(tinyWins, selectedIdx) {
      const selStr = selectedIdx === undefined || selectedIdx === null ? '' : String(selectedIdx);
      const list = Array.isArray(tinyWins) ? tinyWins : [];
      const opts = ['<option value="">— Assign 1 Tiny Win —</option>'];
      let filledCount = 0;
      list.forEach((tw, idx) => {
        const txt = (tw && tw.text ? tw.text : '').trim();
        const isSel = selStr === String(idx);
        if (txt) filledCount += 1;
        if (txt || isSel) {
          const label = txt ? `#${idx + 1} · ${txt} (${tw.mins || '30'}m)` : `#${idx + 1} · (Tiny Win #${idx + 1} unfilled)`;
          opts.push(`<option value="${idx}" ${isSel ? 'selected' : ''}>${esc(label)}</option>`);
        }
      });
      if (filledCount === 0) {
        opts.push('<option value="" disabled>Fill Tiny Wins in Step 2 first...</option>');
      }
      return opts.join('');
    }

    function renderBlocksSummaryHtml(p) {
      const blocks = p.blocks || {};
      const bookedCount = WFP_DAYS.filter((d) => blocks[d] && blocks[d].booked).length;
      const filledWins = (p.tinyWins || [])
        .map((tw, i) => ({ tw, i }))
        .filter((x) => (x.tw && x.tw.text ? x.tw.text : '').trim().length > 0);
      const slottedSet = new Set();
      WFP_DAYS.forEach((d) => {
        const blk = blocks[d];
        if (blk && blk.winIndex !== '' && (blk.booked || (blk.time || '').trim() !== '')) {
          slottedSet.add(String(blk.winIndex));
        }
      });
      if (filledWins.length === 0) {
        const bCls = bookedCount > 0 ? 'pt-badge-accent' : 'pt-badge-neutral';
        return `<span class="pt-badge ${bCls}">${bookedCount} / 5 booked</span><span class="pt-small">Assign 1 Tiny Win + When + Where per Power Block, then lock them in your calendar.</span>`;
      }
      const slottedCount = filledWins.filter((x) => slottedSet.has(String(x.i))).length;
      const missingCount = filledWins.length - slottedCount;
      const allSlotted = missingCount === 0;
      const bCls = allSlotted ? 'pt-badge-success' : (bookedCount > 0 || slottedCount > 0 ? 'pt-badge-accent' : 'pt-badge-neutral');
      const cue = allSlotted
        ? 'All Tiny Wins have a time slot ✓ — decision made in advance'
        : `${missingCount} Tiny Win${missingCount === 1 ? '' : 's'} still ${missingCount === 1 ? 'a wish' : 'wishes'} — give each a day &amp; time!`;
      return `<span class="pt-badge ${bCls}">${bookedCount} / 5 booked</span><span class="pt-small"><strong>${slottedCount}/${filledWins.length} Tiny Wins slotted</strong> · ${cue}</span>`;
    }

    function renderTinyWinsSummaryHtml(tinyWins) {
      const filled = (tinyWins || []).filter((tw) => (tw.text || '').trim().length > 0);
      const count = filled.length;
      const doneCount = filled.filter((tw) => tw.done).length;
      const totalMins = filled.reduce((acc, tw) => acc + (Number(tw.mins) || 0), 0);
      const hrs = (totalMins / 60).toFixed(1).replace(/\.0$/, '');
      let cue = '';
      if (count === 0) {
        cue = 'Aim for 3–5 verb-led wins (25–50 min each)';
      } else if (count < 3) {
        cue = 'Add up to 3–5 wins to cover your week';
      } else {
        cue = 'Scoped to 3–5 tiny wins ✓ — confirm they fit your real Mon–Fri slots';
      }
      const badgeClass = count >= 3 ? 'pt-badge-success' : (count > 0 ? 'pt-badge-accent' : 'pt-badge-neutral');
      return `
        <span class="pt-badge ${badgeClass}">${count} / 3–5 wins</span>
        <span class="pt-small"><strong>${totalMins} min</strong> (~${hrs} hrs) · ${doneCount}/${count} done · ${cue}</span>`;
    }

    function renderPlannerTab() {
      const p = state.planner;
      const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
      const tinyWinPlaceholders = [
        'e.g., Outline 3.2',
        'e.g., Draft method p.1',
        'e.g., Pull 5 citations',
        'e.g., Export Fig 2',
        'e.g., Email co-author'
      ];
      return `
        <section class="pt-stack">
          <div class="pt-card pt-stack">
            <div>
              <div class="pt-badge pt-badge-accent">Weekly Focus Planner · For Academics to Just Get It Done</div>
              <h2 class="pt-card-title" style="margin-top:8px;">Step 1 · Choose Your 1-Week North Star Goal</h2>
              <p class="pt-small">If you finished the week with only this ONE goal done, you'd still call it a good week. Even mid-week, plan the rest of this week.</p>
            </div>
            <div class="pt-field">
              <label class="pt-label" for="wfp-northstar">What is the ONE goal that would make this week a big win?</label>
              <input id="wfp-northstar" type="text" class="pt-input" value="${esc(p.northStar)}" placeholder="e.g., Submit ethics amendment &amp; draft full Introduction" />
            </div>
            <div class="pt-field">
              <label class="pt-label" for="wfp-juice">Why? Pour in some real emotional juice. How would you feel? What will it unlock?</label>
              <textarea id="wfp-juice" class="pt-textarea" placeholder="Don't leave this blank—write how finishing feels and what it unlocks (you'll need it by Wednesday)...">${esc(p.emotionalJuice)}</textarea>
              <p class="pt-small" style="margin-top:6px;">Tip: Tell one trusted human your North Star for the week—saying it out loud makes it far more real.</p>
            </div>
            <div id="wfp-ns-status" class="pt-card-subtle" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              ${renderStep1StatusHtml(p)}
            </div>
            <details class="pt-card-subtle pt-irp-why">
              <summary>Why One North Star Works · Guilt Lists &amp; MCII (Oettingen et al., 2015)</summary>
              <div class="pt-irp-why-list">
                <div>
                  <strong>01. Escape the Monday Guilt List</strong>
                  <p class="pt-small" style="margin-top:4px;">A 40-item to-do list treats "reply to the dean" and "finish results" as equals—so your week goes to urgent noise. One North Star stops busy-but-stuck Fridays.</p>
                </div>
                <div>
                  <strong>02. MCII Time-Management Science</strong>
                  <p class="pt-small" style="margin-top:4px;">Oettingen et al. (2015) tested MCII (Mental Contrasting with Implementation Intentions) on students: pairing Goal + Outcome with Obstacle + Plan led to more scheduled study time.</p>
                </div>
                <div>
                  <strong>03. Don't Skip the Why</strong>
                  <p class="pt-small" style="margin-top:4px;">Step 1 is your Wish and Outcome; Steps 3–4 add your Plan and Obstacle. Write how finishing feels—you'll lean on that fuel by Wednesday.</p>
                </div>
              </div>
            </details>
          </div>

          <div class="pt-card pt-stack">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Step 2 · Break It Down into 3–5 Tiny Wins</h2>
              <p class="pt-small">Make them laughably doable: 3–5 concrete 25–50 minute tasks, each starting with an action verb. If one takes &gt;50 min in your head, split it.</p>
            </div>
            <div class="pt-stack" style="gap:8px;">
              ${p.tinyWins.map((tw, idx) => `
                <div class="pt-wfp-tw-row">
                  <input type="checkbox" class="pt-www-checkbox" data-wfp-tw-done="${idx}" ${tw.done ? 'checked' : ''} aria-label="Tiny win ${idx + 1} completed" />
                  <input type="text" class="pt-input" data-wfp-tw-text="${idx}" value="${esc(tw.text)}" placeholder="${tinyWinPlaceholders[idx] || `Tiny win #${idx + 1} (25–50m)`}" />
                  <select class="pt-select" data-wfp-tw-mins="${idx}">
                    ${['25', '30', '45', '50'].map((m) => `<option value="${m}" ${tw.mins === m ? 'selected' : ''}>${m}m</option>`).join('')}
                  </select>
                </div>`).join('')}
            </div>
            <div id="wfp-tw-summary" class="pt-card-subtle" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
              <div id="wfp-tw-summary-text" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                ${renderTinyWinsSummaryHtml(p.tinyWins)}
              </div>
              <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" id="wfp-shrink-ns-btn">Can't fit in 1 week? Shrink Step 1 ↑</button>
            </div>
            <details class="pt-card-subtle pt-irp-why">
              <summary>Why Tiny Wins Work · Before/After Examples &amp; Research (2 Studies)</summary>
              <div class="pt-irp-why-list">
                <div>
                  <strong>01. Before → After Slicing</strong>
                  <p class="pt-small" style="margin-top:4px;"><em>"Write chapter 3"</em> has nothing you can pick up at 9:15 on a Tuesday. Slice it into verb-first 25–50m wins: <em>"Outline 3.2 in bullets"</em>, <em>"Draft the first paragraph of the method"</em>, <em>"Pull the five citations for the intro"</em>.</p>
                </div>
                <div>
                  <strong>02. Beat the Planning Fallacy</strong>
                  <p class="pt-small" style="margin-top:4px;">Buehler et al. (1994) found thesis students guessed ~34 days on average, took ~56, and &lt;1/3 finished on time. Willpower won't fix optimistic forecasts—smaller tasks will, because it's hard to badly misjudge a 30-minute job.</p>
                </div>
                <div>
                  <strong>03. 5 Wins &gt; 1 Daily Setback</strong>
                  <p class="pt-small" style="margin-top:4px;">Amabile &amp; Kramer (2011; ~12,000 diary entries) found progress on meaningful work is the #1 daily motivator, and setbacks hurt &gt;2× as much as progress helps. Rules: start with a verb, split anything &gt;50m, and shrink Step 1 if 3–5 wins won't fit this week.</p>
                </div>
              </div>
            </details>
          </div>

          <div class="pt-card pt-stack">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Step 3 · Schedule Non-Negotiable Focus Blocks (Mon–Fri)</h2>
              <p class="pt-small">A task without a time slot is a wish. Assign one Tiny Win per Power Block with a specific When and Where, then put them in your calendar before email and Slack.</p>
            </div>
            <div class="pt-wfp-day-grid">
              ${days.map((d) => {
                const blk = p.blocks[d] || { booked: false, time: '', where: '', winIndex: '' };
                return `
                  <div class="pt-wfp-day-card ${blk.booked ? 'is-booked' : ''}" data-wfp-day-card="${d}">
                    <div class="pt-wfp-day-head">
                      <label style="display:flex;align-items:center;gap:8px;font-weight:700;cursor:pointer;">
                        <input type="checkbox" class="pt-www-checkbox" data-wfp-blk-chk="${d}" ${blk.booked ? 'checked' : ''} />
                        <span>${d}</span>
                      </label>
                      <span class="pt-badge ${blk.booked ? 'pt-badge-success' : 'pt-badge-neutral'}" data-wfp-blk-badge="${d}">${blk.booked ? 'Booked' : 'Open'}</span>
                    </div>
                    <label class="pt-wfp-day-field-label" for="wfp-blk-win-${d}">Tiny Win (1 per block)</label>
                    <select id="wfp-blk-win-${d}" class="pt-select" data-wfp-blk-win="${d}" aria-label="${d} Tiny Win">
                      ${buildWinSelectOptionsHtml(p.tinyWins, blk.winIndex)}
                    </select>
                    <label class="pt-wfp-day-field-label" for="wfp-blk-time-${d}">When</label>
                    <input id="wfp-blk-time-${d}" type="text" class="pt-input" data-wfp-blk-time="${d}" value="${esc(blk.time)}" placeholder="When (e.g., 08:30–09:15)" />
                    <label class="pt-wfp-day-field-label" for="wfp-blk-where-${d}">Where</label>
                    <input id="wfp-blk-where-${d}" type="text" class="pt-input" data-wfp-blk-where="${d}" value="${esc(blk.where)}" placeholder="Where (e.g., Library desk)" />
                  </div>`;
              }).join('')}
            </div>
            <div id="wfp-blk-summary" class="pt-card-subtle" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
              <div id="wfp-blk-summary-text" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                ${renderBlocksSummaryHtml(p)}
              </div>
              <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" id="wfp-export-ics">Download Calendar Blocks (.ics)</button>
            </div>
            <div id="wfp-ics-notice" class="pt-alert pt-alert-warning" style="display:none;"></div>
            <details class="pt-card-subtle pt-irp-why">
              <summary>Why Time Slots Work · 94 Studies, Mental Quiet &amp; 3 Rules</summary>
              <div class="pt-irp-why-list">
                <div>
                  <strong>01. 94 Studies (d = 0.65)</strong>
                  <p class="pt-small" style="margin-top:4px;">Gollwitzer &amp; Sheeran (2006) pooled 94 tests on attaching a When and Where to a goal. Implementation intentions work because when Tuesday 9am arrives, the decision was already made on Sunday.</p>
                </div>
                <div>
                  <strong>02. Quiet the Nagging Brain</strong>
                  <p class="pt-small" style="margin-top:4px;">Masicampo &amp; Baumeister (2011) showed unfinished goals intrude while you teach or read—and making one concrete timed plan makes those intrusive reminders stop before you even start.</p>
                </div>
                <div>
                  <strong>03. Three Rules That Keep Blocks Alive</strong>
                  <p class="pt-small" style="margin-top:4px;">(1) Use the earliest hour you own before email/Slack. (2) One block, one Tiny Win—Parkinson's Law gives 25–50m an edge. (3) Decline conflicts like you would over your supervisor.</p>
                </div>
              </div>
            </details>
          </div>

          <div class="pt-card pt-stack">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Step 4 · Identify &amp; Limit Your #1 Distraction + Success &amp; Failure (Dual-Valence) Visualization</h2>
              <p class="pt-small">Name the derailer, commit to cutting it, and visualize both succeeding (pleasure) and failing to finish (cost).</p>
            </div>
            <div class="pt-grid-2">
              <div class="pt-field">
                <label class="pt-label" for="wfp-distract">#1 Distraction This Week</label>
                <input id="wfp-distract" type="text" class="pt-input" value="${esc(p.distraction)}" placeholder="e.g., Opening email/Slack before my Power Block" />
              </div>
              <div class="pt-field">
                <label class="pt-label" for="wfp-mitigate">Mitigation Plan</label>
                <input id="wfp-mitigate" type="text" class="pt-input" value="${esc(p.mitigationPlan)}" placeholder="e.g., Phone in hallway + email closed until 11:00" />
              </div>
            </div>
            <label class="pt-radio-card">
              <input type="checkbox" id="wfp-commit-reduce" ${p.commitReduce ? 'checked' : ''} />
              <span>I commit to actively reducing this distraction during every scheduled focus block this week.</span>
            </label>
            <div class="pt-grid-2">
              <div class="pt-field">
                <label class="pt-label" for="wfp-viz-ok">Visualize Succeeding at Every Tiny Win</label>
                <textarea id="wfp-viz-ok" class="pt-textarea" placeholder="How it feels on Friday afternoon when all 5 tiny wins are checked off...">${esc(p.vizSuccess)}</textarea>
              </div>
              <div class="pt-field">
                <label class="pt-label" for="wfp-viz-fail">Visualize Failing to Finish (Turn Fear Into Fuel)</label>
                <textarea id="wfp-viz-fail" class="pt-textarea" placeholder="What stays stuck and the stress carried into next week if I let it slide...">${esc(p.vizFail)}</textarea>
              </div>
            </div>
          </div>

          <div class="pt-card pt-zone-results pt-stack">
            <div>
              <h2 class="pt-card-title" style="margin:0;">Step 5 · End-of-Week Reflection</h2>
              <p class="pt-small">Remember: The secret to productivity in academia isn't doing more. It's doing the right things consistently.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;">
              <div>
                <div class="pt-label" style="margin-bottom:6px;">Focus sessions completed: <strong class="pt-mono">${p.sessionsCompleted} / 5</strong></div>
                <div class="pt-btn-row">
                  ${[0, 1, 2, 3, 4, 5].map((n) => `
                    <button type="button" class="pt-session-pill ${p.sessionsCompleted === n ? 'is-active' : ''}" data-wfp-sess="${n}">${n}</button>`).join('')}
                </div>
              </div>
              <div>
                <div class="pt-label" style="margin-bottom:6px;">Did I accomplish my North Star Goal?</div>
                <div class="pt-btn-row">
                  ${['Yes', 'No'].map((opt) => `
                    <label class="pt-radio-card" style="padding:7px 12px;">
                      <input type="radio" name="wfp-goal-ok" value="${opt}" ${p.goalAccomplished === opt ? 'checked' : ''} />
                      <span>${opt}</span>
                    </label>`).join('')}
                </div>
              </div>
            </div>
            <div class="pt-field">
              <label class="pt-label" for="wfp-feel">How do I feel about my week?</label>
              <input id="wfp-feel" type="text" class="pt-input" value="${esc(p.weekFeeling)}" placeholder="Calm, proud, clearer on what moves the needle..." />
            </div>
            <div class="pt-grid-2">
              <div class="pt-field">
                <label class="pt-label" for="wfp-succ">Celebrate Wins: "This week, I succeeded at..."</label>
                <input id="wfp-succ" type="text" class="pt-input" value="${esc(p.succeededAt)}" placeholder="..." />
              </div>
              <div class="pt-field">
                <label class="pt-label" for="wfp-emp">One Empowering Sentence: "Next week, I will..."</label>
                <input id="wfp-emp" type="text" class="pt-input" value="${esc(p.empoweringNext)}" placeholder="..." />
              </div>
            </div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn pt-btn-primary" id="wfp-export-md">Export Weekly Focus Plan (.md)</button>
              <button type="button" class="pt-btn" id="wfp-print-btn">Print Paper Planner</button>
              <button type="button" class="pt-btn" id="wfp-reset-btn">Archive &amp; Start New Week</button>
            </div>
            <div id="wfp-reset-confirm" class="pt-alert pt-alert-warning" style="display:none;"></div>
          </div>
        </section>`;
    }

    function paint() {
      const fullDays = countFullDays(state.www.days);
      const archHtml = state.archive.length ? `
        <section class="pt-card pt-zone-results pt-stack">
          <h3 class="pt-card-title" style="margin:0;">Archived Weeks (<span class="pt-num">${state.archive.length}</span>)</h3>
          <div class="pt-stack" style="gap:8px;">
            ${state.archive.map((a) => `
              <div class="pt-card-subtle pt-small" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <span>
                  <strong>${esc(formatDateNice(a.archivedAt))}</strong> ·
                  ${a.type === 'www' ? `Walk · Work · Win: ${a.fullDays}/7 full days · Goal: ${esc(a.resultGoal || '—')}` : `Planner: ${a.sessionsCompleted}/5 sessions · North Star: ${esc(a.northStar || '—')}`}
                </span>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-www-del-arch="${esc(a.id)}">Delete</button>
              </div>`).join('')}
          </div>
        </section>` : '';

      bodyEl.innerHTML = `
        <div class="pt-subtabs" role="tablist">
          <button type="button" class="pt-subtab ${state.subTab === 'www' ? 'is-active' : ''}" data-www-tab="www">
            7-Day Walk · Work · Win Tracker (${fullDays}/7)
          </button>
          <button type="button" class="pt-subtab ${state.subTab === 'planner' ? 'is-active' : ''}" data-www-tab="planner">
            5-Step Weekly Focus Planner (${state.planner.sessionsCompleted}/5)
          </button>
        </div>
        ${state.subTab === 'www' ? renderWWWTab() : renderPlannerTab()}
        ${archHtml}
      `;

      bodyEl.querySelectorAll('[data-www-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.subTab = btn.getAttribute('data-www-tab');
          save();
          paint();
        });
      });

      // WWW listeners
      const goalIn = bodyEl.querySelector('#www-result-goal');
      if (goalIn) {
        goalIn.addEventListener('input', () => { state.www.resultGoal = goalIn.value; save(); });
      }

      bodyEl.querySelectorAll('[data-www-day]').forEach((chk) => {
        chk.addEventListener('change', () => {
          const day = chk.getAttribute('data-www-day');
          const col = chk.getAttribute('data-www-col');
          state.www.days[day][col] = chk.checked;
          save();

          const row = state.www.days[day];
          const doneCnt = (row.walk ? 1 : 0) + (row.work ? 1 : 0) + (row.win ? 1 : 0);
          const cell = bodyEl.querySelector(`#www-row-stat-${day}`);
          if (cell) {
            cell.innerHTML = `<span class="pt-badge ${doneCnt === 3 ? 'pt-badge-success' : 'pt-badge-neutral'}">${doneCnt === 3 ? '3/3 ✓' : `${doneCnt}/3`}</span>`;
          }
          const f = countFullDays(state.www.days);
          const a = countActiveDays(state.www.days);
          const sb = bodyEl.querySelector('#www-streak-badge');
          const ab = bodyEl.querySelector('#www-active-badge');
          if (sb) {
            sb.textContent = `Full Walk · Work · Win Days: ${f}/7`;
            sb.className = `pt-badge ${f >= 5 ? 'pt-badge-success' : 'pt-badge-accent'}`;
          }
          if (ab) ab.textContent = `Active: ${a}/7`;
          const tabBtn = bodyEl.querySelector('[data-www-tab="www"]');
          if (tabBtn) tabBtn.textContent = `7-Day Walk · Work · Win Tracker (${f}/7)`;
        });
      });

      const archWww = bodyEl.querySelector('#www-archive-week');
      if (archWww) {
        archWww.addEventListener('click', () => {
          const doArchiveWww = () => {
            state.archive.unshift({
              id: uid('www'),
              type: 'www',
              archivedAt: todayISO(),
              resultGoal: state.www.resultGoal,
              fullDays: countFullDays(state.www.days),
              days: JSON.parse(JSON.stringify(state.www.days))
            });
            state.www = wwwDefaultState().www;
            save();
            paint();
          };
          const hasWwwContent = Boolean((state.www.resultGoal || '').trim() || countActiveDays(state.www.days) > 0);
          if (!hasWwwContent) {
            doArchiveWww();
            return;
          }
          const cBox = bodyEl.querySelector('#www-archive-confirm');
          cBox.innerHTML = `
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <span>Archive this week's Walk · Work · Win log and clear the table for a fresh week?</span>
              <div class="pt-btn-row">
                <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" id="www-confirm-arch">Confirm &amp; Start Fresh</button>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" id="www-cancel-arch">Cancel</button>
              </div>
            </div>`;
          cBox.style.display = 'block';
          cBox.querySelector('#www-confirm-arch').addEventListener('click', doArchiveWww);
          cBox.querySelector('#www-cancel-arch').addEventListener('click', () => { cBox.style.display = 'none'; });
        });
      }

      // Weekly Focus Planner listeners
      function updateStep1Status() {
        const stEl = bodyEl.querySelector('#wfp-ns-status');
        if (stEl) stEl.innerHTML = renderStep1StatusHtml(state.planner);
      }

      const ns = bodyEl.querySelector('#wfp-northstar');
      if (ns) ns.addEventListener('input', () => { state.planner.northStar = ns.value; save(); updateStep1Status(); });
      const jc = bodyEl.querySelector('#wfp-juice');
      if (jc) jc.addEventListener('input', () => { state.planner.emotionalJuice = jc.value; save(); updateStep1Status(); });

      function syncStep3WinSelects() {
        bodyEl.querySelectorAll('[data-wfp-blk-win]').forEach((sel) => {
          const d = sel.getAttribute('data-wfp-blk-win');
          const blk = state.planner.blocks[d] || {};
          sel.innerHTML = buildWinSelectOptionsHtml(state.planner.tinyWins, blk.winIndex);
        });
      }

      function updateBlocksSummary() {
        const sumEl = bodyEl.querySelector('#wfp-blk-summary-text');
        if (sumEl) sumEl.innerHTML = renderBlocksSummaryHtml(state.planner);
        const noticeEl = bodyEl.querySelector('#wfp-ics-notice');
        if (noticeEl) noticeEl.style.display = 'none';
      }

      function updateTinyWinsSummary() {
        const sumEl = bodyEl.querySelector('#wfp-tw-summary-text');
        if (sumEl) sumEl.innerHTML = renderTinyWinsSummaryHtml(state.planner.tinyWins);
        syncStep3WinSelects();
        updateBlocksSummary();
      }

      bodyEl.querySelectorAll('[data-wfp-tw-done]').forEach((chk) => {
        chk.addEventListener('change', () => {
          state.planner.tinyWins[Number(chk.getAttribute('data-wfp-tw-done'))].done = chk.checked;
          save();
          updateTinyWinsSummary();
        });
      });
      bodyEl.querySelectorAll('[data-wfp-tw-text]').forEach((inp) => {
        inp.addEventListener('input', () => {
          state.planner.tinyWins[Number(inp.getAttribute('data-wfp-tw-text'))].text = inp.value;
          save();
          updateTinyWinsSummary();
        });
      });
      bodyEl.querySelectorAll('[data-wfp-tw-mins]').forEach((sel) => {
        sel.addEventListener('change', () => {
          state.planner.tinyWins[Number(sel.getAttribute('data-wfp-tw-mins'))].mins = sel.value;
          save();
          updateTinyWinsSummary();
        });
      });
      const shrinkNsBtn = bodyEl.querySelector('#wfp-shrink-ns-btn');
      if (shrinkNsBtn) {
        shrinkNsBtn.addEventListener('click', () => {
          const nsInput = bodyEl.querySelector('#wfp-northstar');
          if (nsInput) {
            nsInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            nsInput.focus();
          }
        });
      }

      bodyEl.querySelectorAll('[data-wfp-blk-chk]').forEach((chk) => {
        chk.addEventListener('change', () => {
          const d = chk.getAttribute('data-wfp-blk-chk');
          state.planner.blocks[d].booked = chk.checked;
          save();
          const card = chk.closest('.pt-wfp-day-card');
          if (card) card.classList.toggle('is-booked', chk.checked);
          const badge = bodyEl.querySelector(`[data-wfp-blk-badge="${d}"]`);
          if (badge) {
            badge.className = `pt-badge ${chk.checked ? 'pt-badge-success' : 'pt-badge-neutral'}`;
            badge.textContent = chk.checked ? 'Booked' : 'Open';
          }
          updateBlocksSummary();
        });
      });
      bodyEl.querySelectorAll('[data-wfp-blk-win]').forEach((sel) => {
        sel.addEventListener('change', () => {
          const d = sel.getAttribute('data-wfp-blk-win');
          state.planner.blocks[d].winIndex = sel.value;
          save();
          updateBlocksSummary();
        });
      });
      bodyEl.querySelectorAll('[data-wfp-blk-time]').forEach((inp) => {
        inp.addEventListener('input', () => {
          state.planner.blocks[inp.getAttribute('data-wfp-blk-time')].time = inp.value;
          save();
          updateBlocksSummary();
        });
      });
      bodyEl.querySelectorAll('[data-wfp-blk-where]').forEach((inp) => {
        inp.addEventListener('input', () => {
          state.planner.blocks[inp.getAttribute('data-wfp-blk-where')].where = inp.value;
          save();
        });
      });

      const icsBtn = bodyEl.querySelector('#wfp-export-ics');
      if (icsBtn) {
        icsBtn.addEventListener('click', () => {
          const res = buildPlannerIcs(state.planner);
          const noticeEl = bodyEl.querySelector('#wfp-ics-notice');
          if (!res.count) {
            if (noticeEl) {
              noticeEl.textContent = 'Tick at least one weekday or assign a Tiny Win / time slot in Step 3 before downloading your calendar file.';
              noticeEl.style.display = 'block';
            }
            return;
          }
          if (noticeEl) noticeEl.style.display = 'none';
          downloadFile(`weekly-focus-blocks-${todayISO()}.ics`, res.ics, 'text/calendar;charset=utf-8');
        });
      }

      const dist = bodyEl.querySelector('#wfp-distract');
      if (dist) dist.addEventListener('input', () => { state.planner.distraction = dist.value; save(); });
      const mit = bodyEl.querySelector('#wfp-mitigate');
      if (mit) mit.addEventListener('input', () => { state.planner.mitigationPlan = mit.value; save(); });
      const cred = bodyEl.querySelector('#wfp-commit-reduce');
      if (cred) cred.addEventListener('change', () => { state.planner.commitReduce = cred.checked; save(); });
      const vok = bodyEl.querySelector('#wfp-viz-ok');
      if (vok) vok.addEventListener('input', () => { state.planner.vizSuccess = vok.value; save(); });
      const vfl = bodyEl.querySelector('#wfp-viz-fail');
      if (vfl) vfl.addEventListener('input', () => { state.planner.vizFail = vfl.value; save(); });

      bodyEl.querySelectorAll('[data-wfp-sess]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.planner.sessionsCompleted = Number(btn.getAttribute('data-wfp-sess'));
          save();
          paint();
        });
      });
      bodyEl.querySelectorAll('input[name="wfp-goal-ok"]').forEach((r) => {
        r.addEventListener('change', () => { state.planner.goalAccomplished = r.value; save(); });
      });
      const feel = bodyEl.querySelector('#wfp-feel');
      if (feel) feel.addEventListener('input', () => { state.planner.weekFeeling = feel.value; save(); });
      const succ = bodyEl.querySelector('#wfp-succ');
      if (succ) succ.addEventListener('input', () => { state.planner.succeededAt = succ.value; save(); });
      const emp = bodyEl.querySelector('#wfp-emp');
      if (emp) emp.addEventListener('input', () => { state.planner.empoweringNext = emp.value; save(); });

      const expBtn = bodyEl.querySelector('#wfp-export-md');
      if (expBtn) {
        expBtn.addEventListener('click', () => {
          const p = state.planner;
          const winsMd = p.tinyWins.filter((t) => t.text.trim()).map((t) => `- [${t.done ? 'x' : ' '}] ${t.text} (${t.mins}m)`).join('\n') || '- (none)';
          const blkMd = WFP_DAYS.map((d) => {
            const b = p.blocks[d] || {};
            const wi = String(b.winIndex === undefined ? '' : b.winIndex).trim();
            const tw = wi !== '' ? p.tinyWins[Number(wi)] : null;
            const winPart = tw && (tw.text || '').trim() ? ` · ${tw.text.trim()} (${tw.mins || '30'}m)` : '';
            const whenPart = (b.time || '').trim() ? ` · When: ${b.time.trim()}` : '';
            const wherePart = (b.where || '').trim() ? ` · Where: ${b.where.trim()}` : '';
            return `- [${b.booked ? 'x' : ' '}] ${d}${whenPart}${wherePart}${winPart}`;
          }).join('\n');
          const md = `# Weekly Focus Planner (${todayISO()})\n\n## 1. North Star Goal\n${p.northStar || '—'}\n\n**Emotional Juice:** ${p.emotionalJuice || '—'}\n\n## 2. Tiny Wins (25–50m)\n${winsMd}\n\n## 3. Non-Negotiable Focus Blocks\n${blkMd}\n\n## 4. #1 Distraction & Success / Failure (Dual-Valence) Visualization\n- Distraction: ${p.distraction || '—'}\n- Plan: ${p.mitigationPlan || '—'}\n- Committed to reducing distraction: ${p.commitReduce ? 'Yes' : 'No'}\n- Success Visualization: ${p.vizSuccess || '—'}\n- Failure Cost: ${p.vizFail || '—'}\n\n## 5. End-of-Week Reflection\n- Focus sessions: ${p.sessionsCompleted}/5\n- Accomplished North Star: ${p.goalAccomplished || '—'}\n- How I felt about the week: ${p.weekFeeling || '—'}\n- This week, I succeeded at: ${p.succeededAt || '—'}\n- Next week, I will: ${p.empoweringNext || '—'}\n`;
          downloadFile(`weekly-focus-planner-${todayISO()}.md`, md, 'text/markdown;charset=utf-8');
        });
      }

      const printBtn = bodyEl.querySelector('#wfp-print-btn');
      if (printBtn) {
        printBtn.addEventListener('click', () => {
          window.print();
        });
      }

      const resetBtn = bodyEl.querySelector('#wfp-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          const doArchivePlanner = () => {
            state.archive.unshift({
              id: uid('wfp'),
              type: 'planner',
              archivedAt: todayISO(),
              northStar: state.planner.northStar,
              sessionsCompleted: state.planner.sessionsCompleted,
              snapshot: JSON.parse(JSON.stringify(state.planner))
            });
            state.planner = wwwDefaultState().planner;
            save();
            paint();
          };
          const p = state.planner;
          const hasBlocks = WFP_DAYS.some((d) => {
            const b = (p.blocks && p.blocks[d]) || {};
            return b.booked || (b.time || '').trim() || (b.where || '').trim() || String(b.winIndex || '').trim() !== '';
          });
          const hasPlannerContent = Boolean(
            (p.northStar || '').trim() || (p.emotionalJuice || '').trim() || p.sessionsCompleted > 0 ||
            (p.tinyWins || []).some((t) => (t.text || '').trim()) || hasBlocks || (p.succeededAt || '').trim()
          );
          if (!hasPlannerContent) {
            doArchivePlanner();
            return;
          }
          const cBox = bodyEl.querySelector('#wfp-reset-confirm');
          cBox.innerHTML = `
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <span>Archive this Weekly Focus Plan and clear all 5 steps for a new week?</span>
              <div class="pt-btn-row">
                <button type="button" class="pt-btn pt-btn-sm pt-btn-primary" id="wfp-confirm-arch">Confirm &amp; Start New Week</button>
                <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" id="wfp-cancel-arch">Cancel</button>
              </div>
            </div>`;
          cBox.style.display = 'block';
          cBox.querySelector('#wfp-confirm-arch').addEventListener('click', doArchivePlanner);
          cBox.querySelector('#wfp-cancel-arch').addEventListener('click', () => { cBox.style.display = 'none'; });
        });
      }

      bodyEl.querySelectorAll('[data-www-del-arch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-www-del-arch');
          state.archive = state.archive.filter((a) => a.id !== id);
          save();
          paint();
        });
      });
    }

    paint();
  }

  /* ========================================================================
     TOOL 8: GOLDEN BEHAVIORS MATRIX (Automation)
     ======================================================================== */
  const GB_SAMPLE_HABITS = [
    {
      name: 'Morning manuscript writing before email',
      impact: 9,
      ease: 8,
      tinyStarter: 'Open my active draft and write 50 rough words (or 1 sentence)',
      anchor: 'After I pour my first cup of coffee at my desk'
    },
    {
      name: 'Phone-free midday recovery walk',
      impact: 8,
      ease: 9,
      tinyStarter: 'Step outside for a 10-minute walk without my phone',
      anchor: 'After I finish eating lunch'
    },
    {
      name: '5 AM four-hour thesis writing marathon',
      impact: 9,
      ease: 3,
      tinyStarter: 'Shrink to a single 25-minute Power Block after breakfast',
      anchor: 'After I close Slack at 9:00 AM'
    },
    {
      name: 'Re-color-coding Zotero tags and PDF folders',
      impact: 3,
      ease: 8,
      tinyStarter: 'Cap reference housekeeping to 5 minutes on Friday afternoons',
      anchor: 'After I log my Friday wins'
    },
    {
      name: 'Manually reformatting citations mid-draft',
      impact: 2,
      ease: 2,
      tinyStarter: 'Defer all formatting to submission week using a reference manager',
      anchor: 'Only after co-authors approve the draft text'
    }
  ];

  function gbDefaultState() {
    return {
      habits: [],
      activeHabitId: null
    };
  }

  function gbClassify(impact, ease) {
    const imp = Number(impact) || 1;
    const eas = Number(ease) || 1;
    if (imp >= 6 && eas >= 6) {
      return {
        key: 'golden',
        rank: 0,
        label: 'Golden Behaviors',
        shortLabel: 'Golden Behavior',
        note: 'High Impact, High Ease — Start here',
        badge: 'pt-badge-success',
        fill: 'var(--success)'
      };
    }
    if (imp >= 6 && eas < 6) {
      return {
        key: 'heroic',
        rank: 1,
        label: 'Heroic Traps',
        shortLabel: 'Heroic Trap',
        note: 'High Impact, Hard to Sustain — Shrink to a 50-word floor',
        badge: 'pt-badge-warning',
        fill: 'var(--warning)'
      };
    }
    if (imp < 6 && eas >= 6) {
      return {
        key: 'busywork',
        rank: 2,
        label: 'Safe Busywork',
        shortLabel: 'Safe Busywork',
        note: 'Easy, Low Impact',
        badge: 'pt-badge-accent',
        fill: 'var(--accent)'
      };
    }
    return {
      key: 'drop',
      rank: 3,
      label: 'Drop It',
      shortLabel: 'Drop It',
      note: 'Hard & Low Impact',
      badge: 'pt-badge-danger',
      fill: 'var(--danger)'
    };
  }

  function buildGoldenScatterSvg(habits, activeHabitId) {
    const W = 760;
    const H = 500;
    const padL = 78;
    const padR = 28;
    const padT = 32;
    const padB = 64;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const toX = (ease) => padL + (((Math.max(1, Math.min(10, Number(ease) || 1)) - 0.5) / 10) * plotW);
    const toY = (impact) => padT + plotH - (((Math.max(1, Math.min(10, Number(impact) || 1)) - 0.5) / 10) * plotH);

    // Threshold 5.5 cleanly separates < 6 (1..5) and >= 6 (6..10)
    const midX = toX(5.5);
    const midY = toY(5.5);
    const rightW = (padL + plotW) - midX;
    const leftW = midX - padL;
    const topH = midY - padT;
    const botH = (padT + plotH) - midY;

    const ticks = [1, 3, 5, 6, 8, 10];
    const gridLines = ticks.map((t) => {
      const gx = toX(t).toFixed(1);
      const gy = toY(t).toFixed(1);
      return `
        <line x1="${gx}" y1="${padT}" x2="${gx}" y2="${padT + plotH}" stroke="var(--border)" stroke-width="1" opacity="0.45" />
        <line x1="${padL}" y1="${gy}" x2="${padL + plotW}" y2="${gy}" stroke="var(--border)" stroke-width="1" opacity="0.45" />
        <text x="${gx}" y="${padT + plotH + 22}" text-anchor="middle" fill="var(--text-muted)" font-size="14" font-family="var(--font-sans)" style="font-variant-numeric:tabular-nums lining-nums;">${t}</text>
        <text x="${padL - 12}" y="${(Number(gy) + 5).toFixed(1)}" text-anchor="end" fill="var(--text-muted)" font-size="14" font-family="var(--font-sans)" style="font-variant-numeric:tabular-nums lining-nums;">${t}</text>`;
    }).join('');

    // Pass 1: Compute plotted dot coordinates with safe separation for colliding (ease, impact)
    const seen = {};
    const dots = (habits || []).map((h, idx) => {
      const coordKey = `${h.ease}-${h.impact}`;
      const dupIdx = seen[coordKey] || 0;
      seen[coordKey] = dupIdx + 1;
      const ringOffsets = [
        [0, 0],
        [-28, 18],
        [28, -18],
        [-28, -18],
        [28, 18],
        [0, 32],
        [0, -32]
      ];
      const [ox, oy] = ringOffsets[dupIdx % ringOffsets.length];
      const cx = Math.max(padL + 20, Math.min(padL + plotW - 20, toX(h.ease) + ox));
      const cy = Math.max(padT + 20, Math.min(padT + plotH - 20, toY(h.impact) + oy));
      const q = gbClassify(h.impact, h.ease);
      const isAct = h.id === activeHabitId;
      const labelText = h.name.length > 22 ? h.name.slice(0, 21) + '…' : h.name;
      return { h, idx, cx, cy, q, isAct, labelText };
    });

    // Reserve bounding boxes for quadrant corner titles and all plotted dots
    const obstacles = [
      // Top-right corner title ("Golden Behaviors")
      { x1: padL + plotW - 265, y1: padT, x2: padL + plotW, y2: padT + 48 },
      // Top-left corner title ("Heroic Traps")
      { x1: padL, y1: padT, x2: padL + 295, y2: padT + 48 },
      // Bottom-right corner title ("Safe Busywork")
      { x1: padL + plotW - 155, y1: padT + plotH - 44, x2: padL + plotW, y2: padT + plotH },
      // Bottom-left corner title ("Drop It")
      { x1: padL, y1: padT + plotH - 44, x2: padL + 155, y2: padT + plotH }
    ];
    dots.forEach((d) => {
      const pad = d.isAct ? 21 : 17;
      obstacles.push({ x1: d.cx - pad, y1: d.cy - pad, x2: d.cx + pad, y2: d.cy + pad });
    });

    function boxesOverlap(a, b) {
      return a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;
    }

    function labelBoxFor(x, baselineY, anchor, width) {
      const halfW = width / 2;
      const x1 = anchor === 'start' ? x - 4 : anchor === 'end' ? x - width - 4 : x - halfW - 4;
      const x2 = anchor === 'start' ? x + width + 4 : anchor === 'end' ? x + 4 : x + halfW + 4;
      // 14px text sits roughly [baselineY - 14, baselineY + 4]; add vertical clearance (>= 22px total)
      return { x1, y1: baselineY - 16, x2, y2: baselineY + 6 };
    }

    // Pass 2: Place each label collision-free against quadrant headers, all dots, and prior labels
    const placedLabels = [];
    const leadersHtml = [];
    const pointsHtml = dots.map((d) => {
      const estW = Math.max(58, d.labelText.length * 8.4 + 10);
      const preferLeft = d.cx > (padL + plotW - estW - 28);
      const primaryDirs = preferLeft ? ['end', 'start'] : ['start', 'end'];

      const candidates = [];
      // Direct left / right
      primaryDirs.forEach((anc) => {
        candidates.push({ x: anc === 'start' ? d.cx + 18 : d.cx - 18, y: d.cy + 5, anchor: anc });
      });
      // Vertical shifts (below / above) on preferred side, then alternate side
      const yShifts = [26, -18, 48, -40, 70, -62, 92, -84];
      yShifts.forEach((dy) => {
        primaryDirs.forEach((anc) => {
          candidates.push({ x: anc === 'start' ? d.cx + 16 : d.cx - 16, y: d.cy + dy, anchor: anc });
        });
        candidates.push({ x: d.cx, y: d.cy + dy, anchor: 'middle' });
      });

      let chosen = null;
      for (let i = 0; i < candidates.length; i++) {
        const c = candidates[i];
        const box = labelBoxFor(c.x, c.y, c.anchor, estW);
        if (box.x1 < padL + 4 || box.x2 > padL + plotW - 4 || box.y1 < padT + 4 || box.y2 > padT + plotH - 4) {
          continue;
        }
        const hitsObs = obstacles.some((o) => boxesOverlap(box, o));
        if (hitsObs) continue;
        const hitsLbl = placedLabels.some((p) => boxesOverlap(box, p));
        if (hitsLbl) continue;
        chosen = { ...c, box };
        break;
      }

      // Fallback if plot is extremely crowded: pick inside-bounds slot with fewest overlaps
      if (!chosen) {
        let best = null;
        let bestScore = Infinity;
        candidates.forEach((c) => {
          const clampedX = Math.max(padL + 8, Math.min(padL + plotW - 8, c.x));
          const clampedY = Math.max(padT + 20, Math.min(padT + plotH - 8, c.y));
          const box = labelBoxFor(clampedX, clampedY, c.anchor, estW);
          if (box.x1 < padL + 2 || box.x2 > padL + plotW - 2) return;
          const overlaps = obstacles.filter((o) => boxesOverlap(box, o)).length + placedLabels.filter((p) => boxesOverlap(box, p)).length * 2;
          if (overlaps < bestScore) {
            bestScore = overlaps;
            best = { x: clampedX, y: clampedY, anchor: c.anchor, box };
          }
        });
        chosen = best || {
          x: preferLeft ? d.cx - 18 : d.cx + 18,
          y: d.cy + 5,
          anchor: preferLeft ? 'end' : 'start',
          box: labelBoxFor(preferLeft ? d.cx - 18 : d.cx + 18, d.cy + 5, preferLeft ? 'end' : 'start', estW)
        };
      }

      placedLabels.push(chosen.box);

      // Subtle leader hairline when label had to move vertically away from its dot
      const distY = Math.abs((chosen.y - 5) - d.cy);
      if (distY >= 16) {
        const lxEnd = chosen.anchor === 'start' ? chosen.x - 3 : chosen.anchor === 'end' ? chosen.x + 3 : chosen.x;
        leadersHtml.push(`<line x1="${d.cx.toFixed(1)}" y1="${d.cy.toFixed(1)}" x2="${lxEnd.toFixed(1)}" y2="${(chosen.y - 4).toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="2 2" opacity="0.75" />`);
      }

      return `
        <g>
          <title>${esc(d.h.name)} — Impact ${d.h.impact}/10, Ease ${d.h.ease}/10 (${d.q.shortLabel}${d.isAct ? ', Active Golden Behavior' : ''})</title>
          ${d.isAct ? `<circle cx="${d.cx.toFixed(1)}" cy="${d.cy.toFixed(1)}" r="17" fill="color-mix(in oklch, var(--success) 18%, transparent)" stroke="var(--success)" stroke-width="2" stroke-dasharray="3 2" />` : ''}
          <circle cx="${d.cx.toFixed(1)}" cy="${d.cy.toFixed(1)}" r="${d.isAct ? '11' : '9.5'}" fill="${d.q.fill}" stroke="var(--surface)" stroke-width="2" />
          ${d.isAct
            ? `<text x="${d.cx.toFixed(1)}" y="${(d.cy + 5).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700" font-family="var(--font-sans)">★</text>`
            : `<text x="${d.cx.toFixed(1)}" y="${(d.cy + 5).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700" font-family="var(--font-sans)">${d.idx + 1}</text>`}
          <text x="${chosen.x.toFixed(1)}" y="${chosen.y.toFixed(1)}" text-anchor="${chosen.anchor}" fill="var(--text-strong)" font-size="14" font-weight="${d.isAct ? '700' : '500'}" font-family="var(--font-sans)">${esc(d.labelText)}</text>
        </g>`;
    }).join('');

    const emptyCenterX = padL + plotW / 2;
    const emptyCenterY = padT + plotH / 2;
    const emptyPrompt = (!habits || habits.length === 0)
      ? `<g>
          <rect x="${(emptyCenterX - 270).toFixed(1)}" y="${(emptyCenterY - 21).toFixed(1)}" width="540" height="42" rx="10" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1" />
          <text x="${emptyCenterX.toFixed(1)}" y="${(emptyCenterY + 5).toFixed(1)}" text-anchor="middle" fill="var(--text-muted)" font-size="16" font-family="var(--font-serif)">Add candidate habits or load sample PhD habits to plot your Focus Map</text>
        </g>`
      : '';

    return `
      <svg class="pt-gb-scatter-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="2x2 Golden Behaviors Focus Map plotting Impact versus Ease">
        <!-- Quadrant Tonal Surfaces -->
        <rect x="${midX.toFixed(1)}" y="${padT}" width="${rightW.toFixed(1)}" height="${topH.toFixed(1)}" fill="color-mix(in oklch, var(--success) 7.5%, var(--surface))" />
        <rect x="${padL}" y="${padT}" width="${leftW.toFixed(1)}" height="${topH.toFixed(1)}" fill="color-mix(in oklch, var(--warning) 6%, var(--surface))" />
        <rect x="${midX.toFixed(1)}" y="${midY.toFixed(1)}" width="${rightW.toFixed(1)}" height="${botH.toFixed(1)}" fill="color-mix(in oklch, var(--bg-subtle) 65%, var(--surface))" />
        <rect x="${padL}" y="${midY.toFixed(1)}" width="${leftW.toFixed(1)}" height="${botH.toFixed(1)}" fill="color-mix(in oklch, var(--danger) 4.5%, var(--surface))" />

        ${gridLines}

        <!-- Outer Frame & Quadrant Dividers -->
        <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="none" stroke="var(--border-strong)" stroke-width="1.2" rx="4" />
        <line x1="${midX.toFixed(1)}" y1="${padT}" x2="${midX.toFixed(1)}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="5 4" />
        <line x1="${padL}" y1="${midY.toFixed(1)}" x2="${padL + plotW}" y2="${midY.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="5 4" />

        <!-- Quadrant Corner Titles -->
        <text x="${(padL + plotW - 12).toFixed(1)}" y="${padT + 22}" text-anchor="end" fill="var(--success)" font-size="15" font-weight="700" font-family="var(--font-sans-strong, var(--font-sans))">Golden Behaviors</text>
        <text x="${(padL + plotW - 12).toFixed(1)}" y="${padT + 41}" text-anchor="end" fill="var(--text-muted)" font-size="14" font-family="var(--font-sans)">High Impact, High Ease — Start here</text>

        <text x="${padL + 12}" y="${padT + 22}" text-anchor="start" fill="var(--warning)" font-size="15" font-weight="700" font-family="var(--font-sans-strong, var(--font-sans))">Heroic Traps</text>
        <text x="${padL + 12}" y="${padT + 41}" text-anchor="start" fill="var(--text-muted)" font-size="14" font-family="var(--font-sans)">High Impact, Hard — Shrink to 50-word floor</text>

        <text x="${(padL + plotW - 12).toFixed(1)}" y="${(padT + plotH - 28).toFixed(1)}" text-anchor="end" fill="var(--accent)" font-size="15" font-weight="700" font-family="var(--font-sans-strong, var(--font-sans))">Safe Busywork</text>
        <text x="${(padL + plotW - 12).toFixed(1)}" y="${(padT + plotH - 10).toFixed(1)}" text-anchor="end" fill="var(--text-muted)" font-size="14" font-family="var(--font-sans)">Easy, Low Impact</text>

        <text x="${padL + 12}" y="${(padT + plotH - 28).toFixed(1)}" text-anchor="start" fill="var(--danger)" font-size="15" font-weight="700" font-family="var(--font-sans-strong, var(--font-sans))">Drop It</text>
        <text x="${padL + 12}" y="${(padT + plotH - 10).toFixed(1)}" text-anchor="start" fill="var(--text-muted)" font-size="14" font-family="var(--font-sans)">Hard &amp; Low Impact</text>

        <!-- Axis Labels -->
        <text x="${(padL + plotW / 2).toFixed(1)}" y="${H - 14}" text-anchor="middle" fill="var(--text-strong)" font-size="15" font-weight="600" font-family="var(--font-sans-strong, var(--font-sans))">Ease / Sustainability on Awful Days (1–10) →</text>
        <text x="22" y="${(padT + plotH / 2).toFixed(1)}" text-anchor="middle" fill="var(--text-strong)" font-size="15" font-weight="600" font-family="var(--font-sans-strong, var(--font-sans))" transform="rotate(-90 22 ${(padT + plotH / 2).toFixed(1)})">Impact on Research &amp; Papers (1–10) →</text>

        ${emptyPrompt}
        ${leadersHtml.join('')}
        ${pointsHtml}
      </svg>`;
  }

  function renderGoldenBehaviors(bodyEl) {
    let state = getToolData('golden-behaviors', gbDefaultState());
    if (!state || !Array.isArray(state.habits)) state = gbDefaultState();

    let editingId = null;
    let draft = { name: '', impact: 8, ease: 7, tinyStarter: '', anchor: '' };
    let formErr = '';

    function save() {
      setToolData('golden-behaviors', state);
    }

    function resetDraft() {
      editingId = null;
      draft = { name: '', impact: 8, ease: 7, tinyStarter: '', anchor: '' };
      formErr = '';
    }

    function exportMarkdown() {
      const active = state.habits.find((h) => h.id === state.activeHabitId) || null;
      const lines = [
        `# Golden Behaviors Matrix (${todayISO()})`,
        ''
      ];
      if (active) {
        lines.push(
          '## Active Golden Behavior Recipe',
          `- **Habit:** ${active.name} (Impact ${active.impact}/10 · Ease ${active.ease}/10)`,
          `- **Anchor:** ${active.anchor || 'After an existing daily routine'}`,
          `- **Tiny Starter Floor:** ${active.tinyStarter || active.name}`,
          '- **Immediate Celebration:** Pause for 3 seconds to notice the win and reinforce the loop.',
          ''
        );
      }
      lines.push('## Candidate Habits');
      if (!state.habits.length) {
        lines.push('- (No candidate habits logged yet)');
      } else {
        state.habits.forEach((h) => {
          const q = gbClassify(h.impact, h.ease);
          const star = h.id === state.activeHabitId ? ' ★ Active' : '';
          lines.push(
            `- **${h.name}** [${q.shortLabel}${star}] — Impact: ${h.impact}/10, Ease: ${h.ease}/10`,
            `  - Tiny Starter: ${h.tinyStarter || '—'}`,
            `  - Anchor: ${h.anchor || '—'}`
          );
        });
      }
      lines.push('');
      downloadFile(`golden-behaviors-${todayISO()}.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
    }

    function paint() {
      const activeHabit = state.habits.find((h) => h.id === state.activeHabitId) || null;
      const sorted = state.habits.slice().sort((a, b) => {
        if (a.id === state.activeHabitId) return -1;
        if (b.id === state.activeHabitId) return 1;
        const qa = gbClassify(a.impact, a.ease);
        const qb = gbClassify(b.impact, b.ease);
        if (qa.rank !== qb.rank) return qa.rank - qb.rank;
        return (b.impact + b.ease) - (a.impact + a.ease);
      });

      const goldenCount = state.habits.filter((h) => gbClassify(h.impact, h.ease).key === 'golden').length;
      const liveQuad = gbClassify(draft.impact, draft.ease);

      const recipeHtml = activeHabit ? `
        <div class="pt-gb-recipe-card" id="gb-active-recipe">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div class="pt-kicker" style="color:var(--success);">★ Active Golden Behavior Recipe</div>
              <h3 class="pt-card-title" style="margin:4px 0 0;">${esc(activeHabit.name)}</h3>
            </div>
            <span class="pt-badge pt-badge-success">Impact ${activeHabit.impact}/10 · Ease ${activeHabit.ease}/10</span>
          </div>
          <div class="pt-gb-recipe-steps">
            <div class="pt-gb-recipe-step">
              <span class="pt-kicker">1. Anchor (Prompt)</span>
              <div class="pt-gb-recipe-text">${esc(activeHabit.anchor || 'After I start my morning desk routine')}</div>
            </div>
            <div class="pt-gb-recipe-step">
              <span class="pt-kicker">2. Tiny Starter Floor</span>
              <div class="pt-gb-recipe-text">${esc(activeHabit.tinyStarter || activeHabit.name)}</div>
            </div>
            <div class="pt-gb-recipe-step">
              <span class="pt-kicker">3. Immediate Celebration</span>
              <div class="pt-gb-recipe-text">Exhale, smile, or check it off immediately—emotions wire habits faster than repetition alone (Fogg, 2019).</div>
            </div>
          </div>
        </div>` : `
        <div class="pt-alert pt-alert-accent">
          <strong>No Active Golden Behavior Locked Yet.</strong> Plot your candidate habits below and lock one high-impact, high-ease behavior to generate your Anchor → Tiny Starter → Celebration recipe card.
        </div>`;

      bodyEl.innerHTML = `
        <section class="pt-card pt-zone-input pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h2 class="pt-card-title" style="margin:0;">${editingId ? 'Edit Candidate Habit' : 'Add a Candidate Academic Habit'}</h2>
              <p class="pt-small" style="margin:4px 0 0;">Score honestly for your worst Wednesday—not your most motivated Sunday.</p>
            </div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn pt-btn-sm" id="gb-load-sample">Load Sample Academic Habits</button>
              <button type="button" class="pt-btn pt-btn-sm" id="gb-read-lesson">Read Lesson 3.7 &rarr;</button>
            </div>
          </div>

          <div class="pt-field">
            <div class="pt-field-head">
              <label class="pt-label" for="gb-name">Habit Name</label>
              <span id="gb-draft-quad" class="pt-badge ${liveQuad.badge}">${esc(liveQuad.shortLabel)}</span>
            </div>
            <input id="gb-name" type="text" class="pt-input" value="${esc(draft.name)}" placeholder="e.g., Morning manuscript writing before checking email" />
          </div>

          <div class="pt-grid-2">
            <div class="pt-fr-slider-row" style="padding:12px 14px;background:var(--bg-subtle);border-radius:var(--radius-md,10px);border:1px solid var(--border);">
              <div class="pt-fr-slider-top">
                <label class="pt-label" for="gb-impact">Impact (1–10)</label>
                <span class="pt-fr-val-pill" id="gb-impact-val">${draft.impact} / 10</span>
              </div>
              <div class="pt-small">How strongly does this move your papers/research forward?</div>
              <input id="gb-impact" type="range" min="1" max="10" step="1" class="pt-slider" value="${draft.impact}" />
              <div class="pt-fr-anchors">
                <span>1: Barely moves needle</span>
                <span>10: Career-defining</span>
              </div>
            </div>

            <div class="pt-fr-slider-row" style="padding:12px 14px;background:var(--bg-subtle);border-radius:var(--radius-md,10px);border:1px solid var(--border);">
              <div class="pt-fr-slider-top">
                <label class="pt-label" for="gb-ease">Ease / Sustainability (1–10)</label>
                <span class="pt-fr-val-pill" id="gb-ease-val">${draft.ease} / 10</span>
              </div>
              <div class="pt-small">Can you still do this on a low-energy, chaotic day?</div>
              <input id="gb-ease" type="range" min="1" max="10" step="1" class="pt-slider" value="${draft.ease}" />
              <div class="pt-fr-anchors">
                <span>1: Fails when tired</span>
                <span>10: Effortless floor</span>
              </div>
            </div>
          </div>

          <div class="pt-grid-2">
            <div class="pt-field">
              <label class="pt-label" for="gb-starter">Tiny Starter Floor</label>
              <input id="gb-starter" type="text" class="pt-input" value="${esc(draft.tinyStarter)}" placeholder="e.g., Write 50 words or 1 rough sentence" />
            </div>
            <div class="pt-field">
              <label class="pt-label" for="gb-anchor">Habit Stack Anchor</label>
              <input id="gb-anchor" type="text" class="pt-input" value="${esc(draft.anchor)}" placeholder="e.g., After I pour coffee, I will write 50 words" />
            </div>
          </div>

          <div id="gb-form-err" class="pt-alert pt-alert-danger" style="display:${formErr ? 'block' : 'none'};">${esc(formErr)}</div>

          <div class="pt-btn-row">
            <button type="button" class="pt-btn pt-btn-primary" id="gb-save-btn">${editingId ? 'Update Candidate Habit' : '+ Add to Focus Map'}</button>
            ${editingId ? '<button type="button" class="pt-btn pt-btn-ghost" id="gb-cancel-edit">Cancel Edit</button>' : ''}
          </div>
        </section>

        <section class="pt-card pt-zone-results pt-stack" id="gb-map-section">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h2 class="pt-card-title" style="margin:0;">2×2 Focus Map · Impact vs. Ease</h2>
              <p class="pt-small" style="margin:4px 0 0;"><span class="pt-num">${state.habits.length}</span> candidate ${state.habits.length === 1 ? 'habit' : 'habits'} plotted · <span class="pt-num">${goldenCount}</span> in Golden Behaviors (Impact ≥ 6, Ease ≥ 6)</p>
            </div>
            <button type="button" class="pt-btn pt-btn-sm" id="gb-export-md" ${state.habits.length === 0 ? 'disabled' : ''}>Export Matrix (.md)</button>
          </div>

          <div class="pt-gb-scatter-wrap">
            ${buildGoldenScatterSvg(state.habits, state.activeHabitId)}
          </div>

          ${recipeHtml}
        </section>

        <section class="pt-card pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <h2 class="pt-card-title" style="margin:0;">Candidate Habits (<span class="pt-num">${state.habits.length}</span>)</h2>
            ${state.habits.length ? '<button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" id="gb-clear-all">Clear All</button>' : ''}
          </div>
          ${sorted.length ? `
            <div class="pt-stack" style="gap:12px;">
              ${sorted.map((h) => {
                const q = gbClassify(h.impact, h.ease);
                const isAct = h.id === state.activeHabitId;
                return `
                  <article class="pt-gb-habit-card ${isAct ? 'is-active-golden' : ''}">
                    <div class="pt-gb-habit-head">
                      <div>
                        <div class="pt-gb-habit-title">${isAct ? '★ ' : ''}${esc(h.name)}</div>
                        <div class="pt-gb-metrics" style="margin-top:4px;">
                          <span class="pt-badge ${q.badge}">${esc(q.shortLabel)}</span>
                          <span>Impact: <strong class="pt-num">${h.impact}/10</strong></span>
                          <span>·</span>
                          <span>Ease: <strong class="pt-num">${h.ease}/10</strong></span>
                          <span class="pt-small">(${esc(q.note)})</span>
                        </div>
                      </div>
                      <div class="pt-btn-row" style="gap:6px;">
                        <button type="button" class="pt-btn pt-btn-sm ${isAct ? 'pt-btn-success' : 'pt-btn-primary'}" data-gb-lock="${esc(h.id)}">
                          ${isAct ? '★ Active Golden Behavior' : 'Lock as Active Golden Behavior'}
                        </button>
                        <button type="button" class="pt-btn pt-btn-sm" data-gb-edit="${esc(h.id)}">Edit</button>
                        <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-gb-del="${esc(h.id)}">Delete</button>
                      </div>
                    </div>
                    <div class="pt-grid-2">
                      <div class="pt-card-subtle">
                        <div class="pt-kicker">Tiny Starter Floor</div>
                        <div class="pt-serif-prose" style="margin-top:3px;">${esc(h.tinyStarter || '—')}</div>
                      </div>
                      <div class="pt-card-subtle">
                        <div class="pt-kicker">Habit Stack Anchor</div>
                        <div class="pt-serif-prose" style="margin-top:3px;">${esc(h.anchor || '—')}</div>
                      </div>
                    </div>
                  </article>`;
              }).join('')}
            </div>` : '<p class="pt-muted" style="margin:0;">No candidate habits plotted yet. Add your first habit above or click <strong>Load Sample Academic Habits</strong> to explore all four quadrants.</p>'}
        </section>
      `;

      // Bind live inputs
      const nameEl = bodyEl.querySelector('#gb-name');
      const impEl = bodyEl.querySelector('#gb-impact');
      const easeEl = bodyEl.querySelector('#gb-ease');
      const startEl = bodyEl.querySelector('#gb-starter');
      const anchEl = bodyEl.querySelector('#gb-anchor');
      const impVal = bodyEl.querySelector('#gb-impact-val');
      const easeVal = bodyEl.querySelector('#gb-ease-val');
      const quadBadge = bodyEl.querySelector('#gb-draft-quad');
      const errEl = bodyEl.querySelector('#gb-form-err');

      function refreshLiveQuad() {
        const q = gbClassify(draft.impact, draft.ease);
        if (quadBadge) {
          quadBadge.textContent = q.shortLabel;
          quadBadge.className = `pt-badge ${q.badge}`;
        }
      }

      nameEl.addEventListener('input', () => {
        draft.name = nameEl.value;
        if (draft.name.trim() && errEl) errEl.style.display = 'none';
      });
      impEl.addEventListener('input', () => {
        draft.impact = Number(impEl.value);
        if (impVal) impVal.textContent = `${draft.impact} / 10`;
        refreshLiveQuad();
      });
      easeEl.addEventListener('input', () => {
        draft.ease = Number(easeEl.value);
        if (easeVal) easeVal.textContent = `${draft.ease} / 10`;
        refreshLiveQuad();
      });
      startEl.addEventListener('input', () => { draft.tinyStarter = startEl.value; });
      anchEl.addEventListener('input', () => { draft.anchor = anchEl.value; });

      bodyEl.querySelector('#gb-save-btn').addEventListener('click', () => {
        const cleanName = (draft.name || '').trim();
        if (!cleanName) {
          formErr = 'Enter a habit name before adding it to the Focus Map.';
          if (errEl) { errEl.textContent = formErr; errEl.style.display = 'block'; }
          nameEl.focus();
          return;
        }
        const entry = {
          id: editingId || uid('gb'),
          name: cleanName,
          impact: Number(draft.impact) || 5,
          ease: Number(draft.ease) || 5,
          tinyStarter: (draft.tinyStarter || '').trim(),
          anchor: (draft.anchor || '').trim()
        };
        if (editingId) {
          const idx = state.habits.findIndex((h) => h.id === editingId);
          if (idx >= 0) state.habits[idx] = entry;
        } else {
          state.habits.unshift(entry);
          if (!state.activeHabitId && gbClassify(entry.impact, entry.ease).key === 'golden') {
            state.activeHabitId = entry.id;
          }
        }
        resetDraft();
        save();
        paint();
      });

      const cancelBtn = bodyEl.querySelector('#gb-cancel-edit');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => { resetDraft(); paint(); });
      }

      bodyEl.querySelector('#gb-load-sample').addEventListener('click', () => {
        const existingNames = new Set(state.habits.map((h) => h.name.toLowerCase()));
        let firstGoldenId = null;
        GB_SAMPLE_HABITS.forEach((s) => {
          if (!existingNames.has(s.name.toLowerCase())) {
            const added = { id: uid('gb'), ...s };
            state.habits.push(added);
            if (!firstGoldenId && gbClassify(added.impact, added.ease).key === 'golden') {
              firstGoldenId = added.id;
            }
          }
        });
        if (!state.activeHabitId && firstGoldenId) state.activeHabitId = firstGoldenId;
        save();
        paint();
      });

      bodyEl.querySelector('#gb-read-lesson').addEventListener('click', () => {
        navigate('#lesson/c3-m3-l3');
      });

      bodyEl.querySelector('#gb-export-md').addEventListener('click', exportMarkdown);

      const clearAll = bodyEl.querySelector('#gb-clear-all');
      if (clearAll) {
        clearAll.addEventListener('click', () => {
          state.habits = [];
          state.activeHabitId = null;
          resetDraft();
          save();
          paint();
        });
      }

      bodyEl.querySelectorAll('[data-gb-lock]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-gb-lock');
          state.activeHabitId = state.activeHabitId === id ? null : id;
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-gb-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = state.habits.find((h) => h.id === btn.getAttribute('data-gb-edit'));
          if (!found) return;
          editingId = found.id;
          draft = {
            name: found.name,
            impact: found.impact,
            ease: found.ease,
            tinyStarter: found.tinyStarter || '',
            anchor: found.anchor || ''
          };
          formErr = '';
          paint();
          bodyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      bodyEl.querySelectorAll('[data-gb-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-gb-del');
          state.habits = state.habits.filter((h) => h.id !== id);
          if (state.activeHabitId === id) state.activeHabitId = null;
          if (editingId === id) resetDraft();
          save();
          paint();
        });
      });
    }

    paint();
  }

  /* ========================================================================
     TOOL 9: IDENTITY REWRITE STUDIO (Automation)
     ======================================================================== */
  const IR_FOCUS_AREAS = ['Writing', 'Deep Focus', 'Boundaries', 'Self-Trust', 'Custom'];

  const IR_EXAMPLE_REWRITES = [
    {
      focusArea: 'Writing',
      oldScript: 'Real academics suffer through 10-hour writing marathons until a manuscript draft is flawless.',
      newIdentity: 'I am a researcher who writes calmly in brief daily sessions and improves drafts through steady iteration.',
      microProof: 'Open my manuscript before email and write 50 rough words.'
    },
    {
      focusArea: 'Boundaries',
      oldScript: 'If I log off at 5:30 PM or wait two hours to answer Slack, people will think I am not dedicated.',
      newIdentity: 'I am a researcher who protects recovery and clear focus hours so my deep work actually advances my field.',
      microProof: 'Silence messaging apps during my morning Power Block and stop on time today.'
    },
    {
      focusArea: 'Self-Trust',
      oldScript: 'I only deserve my spot in this program when my latest experiment works or Reviewer 2 praises me.',
      newIdentity: 'I am a researcher who treats setbacks as empirical data and tracks concrete mastery step by step.',
      microProof: 'Write down one objective skill demonstrated or problem solved today.'
    }
  ];

  function irDefaultState() {
    return {
      statements: []
    };
  }

  function renderIdentityRewrite(bodyEl) {
    let state = getToolData('identity-rewrite', irDefaultState());
    if (!state || !Array.isArray(state.statements)) state = irDefaultState();

    let editingId = null;
    let draft = { oldScript: '', newIdentity: '', microProof: '', focusArea: 'Writing' };
    let formErr = '';
    const noteDrafts = {};

    function save() {
      setToolData('identity-rewrite', state);
    }

    function resetDraft() {
      editingId = null;
      draft = { oldScript: '', newIdentity: '', microProof: '', focusArea: 'Writing' };
      formErr = '';
    }

    function totalVotes() {
      return state.statements.reduce((sum, st) => sum + ((st.votes && st.votes.length) || 0), 0);
    }

    function exportMarkdown() {
      const lines = [
        `# Identity Rewrite Studio (${todayISO()})`,
        '',
        `- **Active Identities:** ${state.statements.length}`,
        `- **Total Evidence Votes Logged:** ${totalVotes()}`,
        ''
      ];
      state.statements.forEach((st, idx) => {
        const vList = Array.isArray(st.votes) ? st.votes : [];
        lines.push(
          `## ${idx + 1}. ${st.focusArea} (${vList.length} ${vList.length === 1 ? 'vote' : 'votes'})`,
          `- **Old Script:** ~~${st.oldScript}~~`,
          `- **Grounded Academic Identity:** ${st.newIdentity}`,
          `- **Daily Micro-Proof (2-Min Vote):** ${st.microProof || '—'}`
        );
        if (vList.length) {
          lines.push('- **Evidence Log:**');
          vList.forEach((v) => {
            lines.push(`  - ${v.date}: ${v.note || 'Micro-proof completed'}`);
          });
        }
        lines.push('');
      });
      downloadFile(`identity-rewrite-${todayISO()}.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
    }

    function paint() {
      const votesCount = totalVotes();

      bodyEl.innerHTML = `
        <section class="pt-card pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div class="pt-grid-2" style="flex:1;min-width:260px;">
              <div class="pt-card-subtle">
                <div class="pt-kicker">Active Identities</div>
                <div class="pt-ir-stat-val" id="ir-stat-identities">${state.statements.length}</div>
              </div>
              <div class="pt-card-subtle">
                <div class="pt-kicker">Total Evidence Votes Logged</div>
                <div class="pt-ir-stat-val" id="ir-stat-votes">${votesCount}</div>
              </div>
            </div>
            <div class="pt-btn-row">
              <button type="button" class="pt-btn pt-btn-sm" id="ir-export-md" ${state.statements.length === 0 ? 'disabled' : ''}>Export .md</button>
              <button type="button" class="pt-btn pt-btn-sm" id="ir-read-lesson">Read Lesson 3.6 &rarr;</button>
            </div>
          </div>
        </section>

        <section class="pt-card pt-zone-input pt-stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h2 class="pt-card-title" style="margin:0;">${editingId ? 'Edit Identity Rewrite' : 'Build a Grounded Identity Rewrite'}</h2>
              <p class="pt-small" style="margin:4px 0 0;">Every 2-minute micro-action is an empirical vote for the researcher you are becoming (Clear, 2018; Bandura, 1977).</p>
            </div>
            <button type="button" class="pt-btn pt-btn-sm" id="ir-load-examples">Load Example Rewrites</button>
          </div>

          <div class="pt-grid-2">
            <div class="pt-field">
              <label class="pt-label" for="ir-old-script">Old Suffering-Culture / Fragile Script</label>
              <textarea id="ir-old-script" class="pt-textarea" placeholder="e.g., Real academics work 70 hours a week and push through burnout...">${esc(draft.oldScript)}</textarea>
            </div>
            <div class="pt-field">
              <label class="pt-label" for="ir-new-identity">New Grounded Academic Identity</label>
              <textarea id="ir-new-identity" class="pt-textarea" placeholder="I am a researcher who...">${esc(draft.newIdentity)}</textarea>
            </div>
          </div>

          <div class="pt-grid-2">
            <div class="pt-field">
              <label class="pt-label" for="ir-micro-proof">Daily Micro-Proof (2-Minute Vote)</label>
              <input id="ir-micro-proof" type="text" class="pt-input" value="${esc(draft.microProof)}" placeholder="e.g., Write 50 words before opening email" />
            </div>
            <div class="pt-field">
              <label class="pt-label" for="ir-focus-area">Focus Area</label>
              <select id="ir-focus-area" class="pt-select">
                ${IR_FOCUS_AREAS.map((area) => `<option value="${esc(area)}" ${draft.focusArea === area ? 'selected' : ''}>${esc(area)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div id="ir-form-err" class="pt-alert pt-alert-danger" style="display:${formErr ? 'block' : 'none'};">${esc(formErr)}</div>

          <div class="pt-btn-row">
            <button type="button" class="pt-btn pt-btn-primary" id="ir-save-btn">${editingId ? 'Update Identity Rewrite' : '+ Save Identity Rewrite'}</button>
            ${editingId ? '<button type="button" class="pt-btn pt-btn-ghost" id="ir-cancel-edit">Cancel Edit</button>' : ''}
          </div>
        </section>

        <section class="pt-card pt-zone-results pt-stack" id="ir-statements-section">
          <h2 class="pt-card-title" style="margin:0;">Active Identity Cards (<span class="pt-num">${state.statements.length}</span>)</h2>
          ${state.statements.length ? `
            <div class="pt-stack" style="gap:14px;">
              ${state.statements.map((st) => {
                const vList = Array.isArray(st.votes) ? st.votes : [];
                const noteVal = noteDrafts[st.id] || '';
                return `
                  <article class="pt-ir-card">
                    <div class="pt-ir-card-head">
                      <div class="pt-btn-row" style="gap:8px;">
                        <span class="pt-badge pt-badge-accent">${esc(st.focusArea || 'Custom')}</span>
                        <span class="pt-badge pt-badge-mono pt-badge-success" id="ir-votes-${esc(st.id)}">${vList.length} ${vList.length === 1 ? 'Evidence Vote' : 'Evidence Votes'}</span>
                      </div>
                      <div class="pt-btn-row" style="gap:6px;">
                        <button type="button" class="pt-btn pt-btn-sm" data-ir-edit="${esc(st.id)}">Edit</button>
                        <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-ir-del="${esc(st.id)}">Delete</button>
                      </div>
                    </div>

                    <div>
                      <div class="pt-kicker">Retired Script</div>
                      <p class="pt-ir-old-script">${esc(st.oldScript)}</p>
                    </div>

                    <div>
                      <div class="pt-kicker" style="color:var(--accent);">Grounded Academic Identity</div>
                      <p class="pt-ir-new-identity">${esc(st.newIdentity)}</p>
                    </div>

                    <div class="pt-ir-proof-box">
                      <div class="pt-kicker">Daily Micro-Proof (2-Minute Vote)</div>
                      <p class="pt-ir-proof-text">${esc(st.microProof || 'Take one concrete 2-minute action that embodies this identity.')}</p>
                    </div>

                    <div class="pt-ir-vote-row">
                      <input type="text" class="pt-input" data-ir-note="${esc(st.id)}" value="${esc(noteVal)}" placeholder="Optional 1-line dated proof note (e.g., Wrote 85 words before 9 AM)..." />
                      <button type="button" class="pt-btn pt-btn-success" data-ir-vote="${esc(st.id)}">+ Cast Evidence Vote</button>
                    </div>

                    <details class="pt-ir-log" ${vList.length > 0 && vList.length <= 3 ? 'open' : ''}>
                      <summary>Evidence Proof Log (${vList.length} ${vList.length === 1 ? 'entry' : 'entries'})</summary>
                      ${vList.length ? `
                        <ul class="pt-ir-log-list">
                          ${vList.map((v) => `
                            <li class="pt-ir-log-item">
                              <span><strong class="pt-num">${esc(formatDateNice(v.date))}</strong> · <span class="pt-ir-log-note">${esc(v.note || 'Completed 2-minute micro-proof vote')}</span></span>
                              <button type="button" class="pt-btn pt-btn-sm pt-btn-ghost" data-ir-del-vote="${esc(st.id)}:${esc(v.id)}" title="Remove vote">Remove</button>
                            </li>`).join('')}
                        </ul>` : '<p class="pt-small" style="margin:8px 0 0;">No evidence votes logged yet. Cast your first 2-minute vote above to start building empirical self-efficacy.</p>'}
                    </details>
                  </article>`;
              }).join('')}
            </div>` : `
            <div class="pt-card-subtle pt-stack" style="gap:10px;">
              <p class="pt-muted" style="margin:0;">You have not saved any identity rewrites yet. Draft your first script above or click <strong>Load Example Rewrites</strong> to start with three common academic scripts.</p>
            </div>`}
        </section>
      `;

      const oldEl = bodyEl.querySelector('#ir-old-script');
      const newEl = bodyEl.querySelector('#ir-new-identity');
      const proofEl = bodyEl.querySelector('#ir-micro-proof');
      const areaEl = bodyEl.querySelector('#ir-focus-area');
      const errEl = bodyEl.querySelector('#ir-form-err');

      oldEl.addEventListener('input', () => {
        draft.oldScript = oldEl.value;
        if (draft.oldScript.trim() && draft.newIdentity.trim() && errEl) errEl.style.display = 'none';
      });
      newEl.addEventListener('input', () => {
        draft.newIdentity = newEl.value;
        if (draft.oldScript.trim() && draft.newIdentity.trim() && errEl) errEl.style.display = 'none';
      });
      proofEl.addEventListener('input', () => { draft.microProof = proofEl.value; });
      areaEl.addEventListener('change', () => { draft.focusArea = areaEl.value; });

      bodyEl.querySelector('#ir-save-btn').addEventListener('click', () => {
        const oldTxt = (draft.oldScript || '').trim();
        const newTxt = (draft.newIdentity || '').trim();
        if (!oldTxt || !newTxt) {
          formErr = 'Enter both your Old Script and your New Grounded Academic Identity before saving.';
          if (errEl) { errEl.textContent = formErr; errEl.style.display = 'block'; }
          return;
        }
        if (editingId) {
          const target = state.statements.find((s) => s.id === editingId);
          if (target) {
            target.oldScript = oldTxt;
            target.newIdentity = newTxt;
            target.microProof = (draft.microProof || '').trim();
            target.focusArea = draft.focusArea || 'Writing';
          }
        } else {
          state.statements.unshift({
            id: uid('ir'),
            oldScript: oldTxt,
            newIdentity: newTxt,
            microProof: (draft.microProof || '').trim(),
            focusArea: draft.focusArea || 'Writing',
            createdAt: todayISO(),
            votes: []
          });
        }
        resetDraft();
        save();
        paint();
      });

      const cancelEdit = bodyEl.querySelector('#ir-cancel-edit');
      if (cancelEdit) {
        cancelEdit.addEventListener('click', () => { resetDraft(); paint(); });
      }

      bodyEl.querySelector('#ir-load-examples').addEventListener('click', () => {
        const existing = new Set(state.statements.map((s) => (s.newIdentity || '').toLowerCase()));
        IR_EXAMPLE_REWRITES.forEach((ex) => {
          if (!existing.has(ex.newIdentity.toLowerCase())) {
            state.statements.push({
              id: uid('ir'),
              oldScript: ex.oldScript,
              newIdentity: ex.newIdentity,
              microProof: ex.microProof,
              focusArea: ex.focusArea,
              createdAt: todayISO(),
              votes: []
            });
          }
        });
        save();
        paint();
      });

      bodyEl.querySelector('#ir-export-md').addEventListener('click', exportMarkdown);
      bodyEl.querySelector('#ir-read-lesson').addEventListener('click', () => {
        navigate('#lesson/c3-m3-l2');
      });

      bodyEl.querySelectorAll('[data-ir-note]').forEach((inp) => {
        inp.addEventListener('input', () => {
          noteDrafts[inp.getAttribute('data-ir-note')] = inp.value;
        });
      });

      bodyEl.querySelectorAll('[data-ir-vote]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-ir-vote');
          const st = state.statements.find((s) => s.id === id);
          if (!st) return;
          st.votes = Array.isArray(st.votes) ? st.votes : [];
          const note = (noteDrafts[id] || '').trim();
          st.votes.unshift({
            id: uid('irv'),
            date: todayISO(),
            note: note || st.microProof || 'Completed 2-minute micro-proof vote'
          });
          noteDrafts[id] = '';
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-ir-del-vote]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [stId, voteId] = btn.getAttribute('data-ir-del-vote').split(':');
          const st = state.statements.find((s) => s.id === stId);
          if (!st || !Array.isArray(st.votes)) return;
          st.votes = st.votes.filter((v) => v.id !== voteId);
          save();
          paint();
        });
      });

      bodyEl.querySelectorAll('[data-ir-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const st = state.statements.find((s) => s.id === btn.getAttribute('data-ir-edit'));
          if (!st) return;
          editingId = st.id;
          draft = {
            oldScript: st.oldScript || '',
            newIdentity: st.newIdentity || '',
            microProof: st.microProof || '',
            focusArea: st.focusArea || 'Writing'
          };
          formErr = '';
          paint();
          bodyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      bodyEl.querySelectorAll('[data-ir-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-ir-del');
          state.statements = state.statements.filter((s) => s.id !== id);
          if (editingId === id) resetDraft();
          save();
          paint();
        });
      });
    }

    paint();
  }

  /* ------------------------------------------------------------------------
     Public API
     ------------------------------------------------------------------------ */
  function render(containerEl, activeToolId) {
    if (!containerEl) return;
    renderShell(containerEl, activeToolId || 'power-audit');
  }

  window.PowerTrio.Tools = { render, buildPlannerIcs };
})();
