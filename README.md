# The PhD Power Trio — Academic Operating System

An interactive, offline-first local study portal, workbook, interactive tool suite, and curriculum customization studio built for **The PhD Power Trio** (*Direction · Execution · Automation*).

Zero build steps, zero dependencies (`node_modules` free), and works directly via `file://` or any static HTTP server.

---

## Quick Start

### Option 1: Open directly via `file://`
Double-click `index.html` (or open it in Chrome, Safari, Edge, or Firefox). All curriculum data, interactive tools, search, reference drawer, and `localStorage` persistence work offline without a server.

### Option 2: Run the local server with disk persistence (Recommended)
Run inside the project folder using Python 3's standard library (zero packages needed):
```bash
cd path/to/edge_academia
python3 server.py
```
Then open `http://127.0.0.1:8080/` in your browser. All progress, workbook exercises, personal notes, curriculum edits, and tool datasets automatically sync to `user-data/state.json` (gitignored, atomic writes) while keeping `localStorage` as an instant cache. Supports `--host`, `--port`, and `--data` flags (or `HOST`, `PORT`, `POWERTRIO_DATA` env vars).

*(Still works 100% offline via `file://` or a plain static `python3 -m http.server`—when `/api/state` is absent, the app seamlessly falls back to browser `localStorage`.)*

---

## Core Architecture & Features

- **Appearance Controls (`Aa ▾`)**: Switch between **3 Color Themes** (`Light`, `Paper`, `Dark`), **4 Serif Typefaces** (`Equity`, `Valkyrie`, `Heliotrope`, `Century Supra`), and **3 Reading Sizes** (`Compact 17.5px`, `Default 19px`, `Large 21px`); persisted in `localStorage` under `powertrio_v1`.
- **Overview & OS Diagnosis (`#overview`)**: Displays the Academic OS architecture (`1 + 1 + 1 = 4`), Broken Loop diagnosis, Walk · Work · Win preview, interactive Workbook checklist (with direct **Open Tool** and **Read Lesson** links), and all 3 subsystem courses.
- **Quick Start & Weekly Planner (`#quick-start`)**: Complete Walk · Work · Win morning protocol with bad-day floors plus the 5-step Weekly Focus Planner.
- **Interactive Lesson Reader (`#lesson/<id>`)**:
  - Structured pedagogical sections (`Academic Reality`, `Behavioral Science`, `The Protocol`, `In Practice`, `Common Pitfalls`, `Core Principle`)
  - Clickable inline citation pills that open the slide-over **Reference Drawer**
  - Auto-saved **Workbook Exercise** fields (`text`, `textarea`, `checklist`)
  - Persisted **Personal Study & Experiment Notes** per lesson
  - Completion checkboxes, sticky **On This Page** jump rail, reading progress bar, & Prev/Next navigation
- **Academic Reference Library (`#references`)**: Filterable bibliography across Direction, Execution, Automation, and Resilience, with empirical findings and reverse-links to every citing lesson.
- **Portal Tools Suite — 9 Interactive Tools (`#tools/<toolId>`)**: Offline-first interactive implementations of **Power Audit**, **LaunchPad**, **Focus Radar**, **Gains Journal**, **Golden Behaviors Matrix**, **Identity Rewrite Studio**, **MindFlip**, **Imposter Reset Protocol**, and **Walk · Work · Win + Weekly Planner**.
- **Full-Text Search (`Cmd/Ctrl + K`)**: Instant keyboard-navigable search across courses, modules, lessons, frameworks, tools, and peer-reviewed references.

---

## Customizing the Curriculum

Click **Customize** in the top header to enter **Customize Curriculum Mode**:

1. **Edit Courses & Modules**: Update course titles, subtitles, epigraphs, overviews, outcomes, module numbers, titles, and summaries.
2. **Edit Lessons**: Modify lesson titles, numbers, durations, hooks, pedagogical sections (add/delete/reorder sections, paragraphs, bullets, numbered steps, callouts), workbook exercise prompts/fields, and key takeaways.
3. **Restructure & Author**:
   - Add custom modules to any course
   - Add custom lessons to any module
   - Duplicate existing lessons as templates
   - Reorder modules and lessons (`↑` / `↓`)
   - Archive/hide original lessons or modules (toggle **Show Archived** to restore them anytime)
4. **Reset**: Reset an individual edited lesson back to the original curriculum, or **Reset All** curriculum customizations while keeping your lesson completions, notes, and tool data.

---

## Export, Import & Print / PDF

Open **Export / Print ▾** in the top bar:

- **Export Handbook (`.md`)**: Generates a standalone Markdown handbook containing your customized curriculum, completed exercises, personal notes, and formatted academic bibliography.
- **Export Workspace (`.json`)**: Downloads a complete backup (`powertrio_v1`) including theme, lesson progress, exercise responses, personal notes, workbook checks, curriculum customizations, and all Portal tool data.
- **Import Workspace (`.json`)**: Restores a previously exported `.json` backup with a preview confirmation dialog.
- **Print Current View / Print Full Handbook**: Uses `css/print.css` to produce clean print or Save-to-PDF output.

---

## Project File Map

```text
index.html              Application shell & script loading order
server.py               Optional zero-dependency local server + user-data/state.json API
README.md               Documentation
css/
  tokens.css            Design tokens & Light / Paper / Dark oklch themes
  layout.css            Sticky topbar, collapsible sidebar & responsive drawer
  components.css        Editorial views, lesson blocks, drawer, dialogs
  tools.css             Portal Tools Suite styles
  print.css             Print / PDF stylesheet
data/
  references.js         Academic bibliography (window.PowerTrio.DATA.references)
  meta.js               OS diagnosis, Quick Start, Weekly Planner, tools catalog
  course-1.js           Course 1: The 12-Week Paper System (Direction)
  course-2.js           Course 2: The Focus Reset (Execution)
  course-3.js           Course 3: The Writing Habit (Automation)
js/
  state.js              window.PowerTrio.Store & Utils (localStorage key: powertrio_v1)
  search.js             Cmd/Ctrl+K search dialog
  customizer.js         Curriculum Customization Studio
  export.js             JSON backup/restore, Markdown handbook export, Print
  tools.js              window.PowerTrio.Tools interactive suite
  app.js                Hash router, sidebar TOC, view renderers, Reference Drawer
```
