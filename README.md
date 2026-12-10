# ReviewApp

**An offline study & review hub for certification learning.**

ReviewApp is a vanilla HTML/CSS/JavaScript study platform that runs entirely
locally — no account, build step, framework, CDN, or network connection. Open
`ReviewApp.html`, pick a certification, and start studying content loaded from
the local `certifications/` directory.

It follows a **one-certification-at-a-time** model. Choose the active
certification from the **Current certification** picker in the top-right of the
top bar, and every certification-scoped view stays inside that certification.
Tools, Settings, and Global Search stay available independently, and all study
data is kept privately in the browser's IndexedDB database.

## Table of contents

- [Screenshots](#screenshots)
- [Quick start](#quick-start)
- [Main features](#main-features)
- [Project structure](#project-structure)
- [Multi-Chapter quiz mode](#multi-chapter-quiz-mode)
- [Study content](#study-content)
- [Content formatting](#content-formatting)
- [How it works](#how-it-works)
- [Adding certifications & study content](#adding-certifications--study-content)
- [Documentation](#documentation)
- [Privacy / data](#privacy--data)
- [Troubleshooting](#troubleshooting)
- [Development & tests](#development--tests)
- [License / intent](#license--intent)

---

## Screenshots

| Dashboard | Quiz |
|---|---|
| ![ReviewApp Dashboard](app/docs/screenshots/dashboard.png) | ![ReviewApp Quiz](app/docs/screenshots/quiz.png) |
| Certification-scoped progress, recommendations, activity, and chapter actions. | Five practice modes with chapter and certification context. |

| Exam Simulation | Flashcards |
|---|---|
| ![ReviewApp Exam Simulation](app/docs/screenshots/exam.png) | ![ReviewApp Flashcards](app/docs/screenshots/flashcards.png) |
| Timed exam configuration with question palette and flag-for-review. | Card review with the Again / Next workflow and spaced repetition. |

| Stats |
|---|
| ![ReviewApp Stats](app/docs/screenshots/stats.png) |
| Certification-scoped accuracy, coverage, activity, and weak areas. |

---

## Quick start

1. Open the project folder.
2. Double-click **`ReviewApp.html`**.
3. Use Chrome, Edge, Firefox, or Safari.

All progress lives in the browser's local IndexedDB database. Existing ReviewApp profiles are migrated from legacy localStorage automatically on first launch; the legacy data is not deleted automatically.

> **Tip:** If content does not load in a strict `file://` environment, open
> **Settings → Deep-scan folder…** and select the `certifications` directory.
> Any simple static HTTP server also works.

---

## Main features

- **Dashboard** — certification-scoped stats, recommendations, 14-day activity, and an ordered **Next action** for each chapter: **Flashcards → Quiz**. It advances to the next chapter when the current chapter is complete and resumes active sessions when available.
- **Quiz** — Chapter Focus, Multi-Chapter, Random Mix, Theme Attack, Weak Spots, and Speed Run modes, with keyboard shortcuts (`1-5` to select options, Enter/Space to submit and advance). Each question shows its type (MCQ, multi-select, true/false, fill-in, matching) in a chip beside the prompt. In single-choice questions, clicking the selected correct answer again advances to the next question. Questions answered wrong are shown again at the end (practice-only, so they never double-count toward your score or stats), and feedback color-codes multi-select choices — green for correct picks, amber for missed answers, red for wrong ones.
- **Exam Simulation** — timed exam with question palette, flag-for-review, pass threshold, and keyboard answer selection.
- **Flashcards** — flip cards with Again / Next, Shuffle, a retry queue, and saved-session resume or cancel.
- **Notes** — one complete note per chapter with all source sections inside it. Notes render Markdown tables and fenced code blocks natively. A floating **Back to top** button appears as you scroll down for quick navigation.
- **Stats** — a study streak hero with sequential day illumination, accuracy / coverage / answered metrics, an accuracy-over-time trend, focus-next chapters with one-tap quiz launch, chapter progress, exam readiness, and exportable reports (CSV, JSON, Markdown).
- **Tools** — subnet calculator, number converter, common ports, a Linux command reference, and a permissions calculator with a live symbolic/octal/chmod readout, common-mode presets, and special-bit toggles.
- **Permissions Practice** — a procedurally generated exercise engine (no question bank) built into the Permissions tool: mode conversions, symbolic `chmod` deltas, permission-matrix configuration, special bits, and file/directory scenarios. Includes difficulty levels, configurable exercise types, session stats, structured per-class feedback, and keyboard shortcuts (`1-4` to pick options, Enter to submit).
- **Search** — global search across notes, flashcards, questions, ports, and commands. Press **`/`** anywhere to focus the search bar. Choosing a note result scrolls directly to the first matching text occurrence inside the chapter.
- **Settings** — themes, text size, animations, exam threshold, and Backup & Data.

## Project structure

```text
.
├── ReviewApp.html          # App entry point (open this in a browser)
├── app/
│   ├── assets/             # Favicons / icons
│   ├── css/                # App stylesheet
│   ├── js/                 # App source (classic scripts, no build step)
│   ├── tests/              # Plain-JS test suites (see Development & tests)
│   ├── tools/              # Dev utilities: preview server, content validators
│   └── docs/               # Guides, AI prompt templates, screenshots
├── certifications/
│   ├── _manifest.js        # Registry: certifications and their content files
│   ├── linux-plus/         # questions/ · flashcards/ · notes/ per chapter
│   ├── network-plus/       # questions/ · flashcards/ · notes/ per chapter
│   └── security-plus/      # questions/ · flashcards/ · notes/ per chapter
│       └── command-summaries/  # Extra command quick-references (ch. 4-5)
```

Ignored locally (see `.gitignore`): OS/editor junk, `node_modules/`, Python
caches, local databases, logs, secrets, and the `.freebuff/` / `.cloud-attachments/`
workspace folders.

---

## Multi-Chapter quiz mode

**Multi-Chapter** sits next to Chapter Focus in the Quiz setup and builds a
custom quiz from any combination of chapters in the active certification:

- **Chapter selection** — every chapter with questions is listed with its
  available question count. One chapter is pre-selected so the interface is
  visible immediately; **Select All** / **Deselect All** adjust the set.
  At least **two** chapters are required — with fewer selected, the setup
  explains why and offers a **Use Chapter Focus instead** shortcut for
  single-chapter practice.
- **Total questions** — one budget split as evenly as possible across the
  selected chapters, so any two chapters differ by at most one question
  (e.g. 100 questions over 3 chapters → 34 + 33 + 33, with the extra
  question landing on a random chapter). When the total is smaller than the
  chapter count, a random subset of chapters contributes one question each.
- **Per chapter** — a fixed number drawn from *each* selected chapter (e.g.
  3 chapters × 10 per chapter = 30 questions). Generation is blocked with a
  per-chapter message when a chapter holds fewer questions than requested —
  questions are never duplicated or silently dropped.

A live summary previews the exact split before you start. Selection is
randomized with no duplicates, only selected chapters are used, and the final
question order is shuffled. Scoring, retries, answer validation,
progress tracking, stats, and results work exactly like every other quiz mode.

Implementation notes (for developers): `App.quiz.planMultiChapter(counts,
opts)` in `app/js/quiz.js` computes the per-chapter draw as a pure function
(plus a fairness shuffle so remainder extras land randomly);
`selectMultiChapterQuestions` performs the random draw; and
`buildPool('multichapter', opts)` wires both into the existing pool pipeline,
so `startQuiz`, scoring, retries, and stats are fully reused — there is no
separate engine. The setup UI lives in `renderQuizSetup` in `app/js/views.js`
and validates through the same planner before anything is generated, so the
preview, the Start Quiz gate, and the engine can never disagree. Tests live in
`app/tests/multi-chapter.test.js`.

---

## Study content

Shipped study material (questions, flashcards, and one note per chapter) lives
under `certifications/` and is registered in `certifications/_manifest.js`:

- **CompTIA Network+** — Chapters 1–12: Introduction to Networking,
  Infrastructure and Documentation, Addressing / Ports / DNS / Troubleshooting,
  Protocols, Cabling, Wireless Networking, Network Architecture, Network
  Segmentation, Wide Area Network, Risk Management, Access Control,
  and Performance and Recovery.
- **CompTIA Linux+** — Chapters 1–4: Exploring Linux, Servers / Services /
  Security, Files / Directories / Search, and Filtering / Redirecting / Editing.
- **CompTIA Security+** — Chapters 1–15: Introduction to Information Security
  (principles, threat actors, attack surfaces, vulnerabilities, resources),
  Pervasive Attack Surfaces and Controls (social engineering, physical
  security, data controls), Fundamentals of Cryptography (steganography,
  hashes, symmetric/asymmetric algorithms, deployment, attacks), Advanced
  Cryptography (certificates, PKI, secure transport protocols, implementation),
  Endpoint Vulnerabilities, Attacks, and Defenses (malware, application
  attacks, endpoint protection and hardening), Mobile, Embedded, and
  Application Security (mobile devices, embedded systems and IoT, application
  security and secure coding), Identity and Access Management
  (authentication credentials, password attacks and defenses, SSO and
  federation, access control schemes), Infrastructure Threats and Security
  Monitoring (network attacks, monitoring tools and SIEM, email security),
  and Infrastructure Security (common devices, firewalls, proxies, honeypots
  and sinkholes, IDS/IPS, web and DNS filtering, FIM, EDR/XDR, secure design,
  DMZ, zero trust, VPNs, NAC, and ransomware), and Wireless Network Attacks
  and Defenses (Bluetooth, NFC, RFID, WLAN versions and hardware, enterprise
  and consumer attacks, WEP/WPS/MAC/WPA weaknesses, WPA2, WPA3, and wireless
  hardening and rogue-AP detection), Cloud and Virtualization Security
  (cloud characteristics and cost model, types and locations, service models,
  management and microservices, cloud firewalls, SWG, CASB, SASE/SSE,
  responsibility matrix, audits, zones, secrets management, functional-area
  and hybrid controls, hypervisors, containers, VDI, SDN, SD-WAN, SDV, and
  virtual risks, sprawl,   and SELinux hardening), and Vulnerability Management
  (scanning foundations, package monitoring, threat intelligence and sharing,
  privacy and formats, scan decisions, tools and configuration, validation and
  reporting, prioritization and remediation, audits, penetration testing, and
  reconnaissance), and Incident Preparation and Investigation (continuity and
  recovery planning, incident response and testing, attack frameworks, resilient
  redundancy, data copies, log sources, and digital forensics), and Oversight
  and Operations (governance and compliance, automation, orchestration, threat
  hunting, and AI), and Information Security Management (asset protection,
  change management, risk management, third-party risk, and security
  awareness).

---

## Content formatting

Study content supports safe inline Markdown across the app. Wrap commands,
paths, flags, or other short code snippets in backticks:

```text
Which `ls` option lists hidden files?
```

Inline code is rendered consistently in question titles, answer options,
explanations, matching items, flashcards, notes, search results, and
reference content. **Tables** (GFM pipe syntax) render with themed header and
cell styling. User-provided HTML is escaped before rendering, so content
formatting cannot inject markup into the app. Fenced code blocks and literal
command output remain preserved as code blocks.

---

## How it works

- Study one certification at a time; switch with the **Current certification** picker.
- Certification-scoped views (Dashboard, Quiz, Exam Sim, Flashcards, Notes, Stats) always follow the active certification.
- The Dashboard chooses the first unfinished phase in chapter order: **Flashcards**, then **Quiz**. After all available phases are complete, it moves to the next chapter; missing content types are skipped.
- Active flashcard or quiz sessions take priority in **Next action** so you can resume the work already in progress.
- User data is stored locally in IndexedDB — no data is sent anywhere. Certification content remains file-based under `certifications/`.
- Existing localStorage data is migrated non-destructively on first launch.
- Backup & Data creates a single dated ZIP for progress, study material, or both.

---

## Adding certifications & study content

Content is plain JavaScript that self-registers through
`certifications/_manifest.js`. Add a certification's metadata and file paths
there, then reload. See **[Adding Certifications & Content](./app/docs/CONTENT.md)**,
and use the full schemas in
**[CONTENT_FORMAT.md](./app/docs/CONTENT_FORMAT.md)** when writing content.

---

## Documentation

**Guides**

- **[Documentation index](./app/docs/README.md)** — all guides at a glance
- **[Backups & Data](./app/docs/BACKUPS.md)** — exporting and importing ZIP backups
- **[Persistence Architecture](./app/docs/PERSISTENCE.md)** — IndexedDB storage, migration, and recovery
- **[Adding Certifications & Content](./app/docs/CONTENT.md)** — how to add study material
- **[Study Flows](./app/docs/STUDY-FLOWS.md)** — how the app is meant to be used
- **[Content Format](./app/docs/CONTENT_FORMAT.md)** — full question/flashcard/note schemas

**AI prompts**

- **[Material Generator prompts](./app/docs/prompts/material-generator.md)** — ready-made prompts that turn your notes into complete content files (flashcards, questions, notes)

---

## Privacy / data

ReviewApp is fully offline. Your progress, answers, notes, and settings never
leave your device, and backups stay local ZIP files.

---

## Troubleshooting

- **Blank content:** use the reload button or **Settings → Deep-scan folder…**.
- **New certification not appearing:** check `_manifest.js` and reload.
- **Clicks not working:** hard-refresh (`Ctrl+F5`) or try a different browser.

---

## Development & tests

ReviewApp has no build step — the app is plain HTML/CSS/JS and content files
self-register. The test suite is plain Node scripts with no dependencies; run
each file directly:

```text
node app/tests/answer-validation.test.js
node app/tests/backup-import.test.js
node app/tests/flashcards.test.js
node app/tests/markdown.test.js
node app/tests/multi-chapter.test.js
node app/tests/perms-exercise.test.js
node app/tests/question-quality.test.js
node app/tests/quiz-retry.test.js
node app/tests/study-streak.test.js
```

Developer utilities (preview server, content validators) live in
[`app/tools/`](./app/tools/) — see [`app/tools/README.md`](./app/tools/README.md).

---

## License / intent

Built as a personal offline study tool for certification learning. Ship your
own content, keep your data local, and study without distraction.

Created by **mfundora19**.
