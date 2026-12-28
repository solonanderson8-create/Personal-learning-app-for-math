# Learn Ladder — handoff for coding agents (Cursor, etc.)

Written Dec 28, 2026 when the owner moved from Claude Code to Cursor.
Read these three files at the start of every session, in this order:

1. **AGENTS.md** (this file): the state of the project and how to work on it.
2. **CLAUDE.md**: the full standing rules. The name is historical. Every rule in it still applies to you.
3. **PLAN.md**: the stage-by-stage plan and what is done. Update it at the end of every stage.

---

## 1. What this is

**Learn Ladder** is a personal learning web app for **one person** (the owner). It teaches them to become a
**US electrician**: apprenticeship and trade-school prep, starting from how electricity works.

- The lessons are Brilliant-style: one idea per screen, and the owner taps, drags or predicts before anything is explained.
- Flashcards use spaced repetition, and each chapter ends with a mastery test.
- Progress is saved to Firebase (Firestore) under the owner's single account.
- It is live at `https://solonanderson8-create.github.io/Personal-learning-app-for-math/`, served by GitHub Pages from `main`, folder `/`.

## 2. The owner (read this before you write any message)

- They are an adult with **dyslexia and ADHD**. They **cannot write code** and have **no computer**: only an iPad (Safari) and a Meta Quest 3 (Quest Browser), each with a keyboard and mouse.
- Messages should be short and plain. Put **one step per line** whenever they have to tap or type.
- Never ask them to edit code, use a terminal, or read a diff.
- Be honest. If a request is a bad idea or something is broken, say so plainly.
- They love **physical and mechanical analogies**. For example, they think of plants as bundles of straws, and electricity as water in pipes.
- **Before building a new stage**, ask your questions, then show a short plan, then build.
- Build in small stages. Every stage ends with something they can open and try.

## 3. Current status (v0.8.0)

- **All 14 chapters are built**: 72 sections, 568 flashcards and 136 automated tests, all passing.
- Chapters 1–2 were tested by the owner on the iPad.
- **Chapters 3–14 have NOT been tried by the owner yet.** They chose "build everything, then test", so expect feedback and fixes next.
- **No electrician has reviewed the content.** Treat NEC claims as drafts and fix them when the owner flags them.
- Owner's states: **Maine** (2023 NEC; the board lists 2026 for work from July 1, 2026, so check) and **Montana** (2020 NEC).
  Chapter 14 teaches article-level references that are stable across editions.
- **Next stages:**
  1. Fix whatever the owner flags while testing Chapters 3–14.
  2. **Stage 6 Comfort** (not started): session timer (12 min work / 3 min break), progress map, today/this week, text size and letter spacing, themes, home-screen install.
  3. Ask the owner before starting Stage 6.

### Where the owner's bug reports are
- The app has a **"⚑ This looks wrong"** button on cards. Reports are saved in the browser (`localStorage` key `ll.reports`) and synced to Firestore at `reports/all`.
- You can't read Firestore from here, so ask the owner to:
  1. tap the **backup download** button, or
  2. describe the problem in chat.

## 4. Tech stack (no build step)

- Plain HTML/CSS/JavaScript **ES modules**, served as static files. There's no bundler and no framework.
- `vendor/` holds third-party code (Firebase, KaTeX), made by `npm run vendor` (esbuild). Its output **is committed**. `node_modules/` is never committed.
- Firebase: Email/password sign-in + Cloud Firestore, on the free Spark plan. The web config in the code is **not secret** and is committed.
- Every save goes through `js/outbox.js`: a localStorage queue, retried until it's saved. **No answer may ever be lost.**

### Key files
| File | What it does |
|---|---|
| `index.html`, `styles.css` | Page shell. **All colours are role variables at the top of `styles.css`.** |
| `js/app.js` | Home screen, chapter map, router (`#/`, `#/learn/<id>`, `#/reference`) |
| `js/lesson.js` | Plays a section's screens |
| `js/visuals/*.js` | Interactive pictures, registered by `kind` in `js/visuals/index.js` (`circuit.js` = circuit sandbox) |
| `js/generators/electric.js` | Makes number problems with **computed** answers (Ohm's law, box fill, bending…) |
| `js/cards.js`, `js/cardplayer.js` | Flashcard types and the practice/review/test screens |
| `js/mastery.js`, `js/planner.js` | Pure mastery rules, and what the big **Start** button does next |
| `js/settings.js` | **Every tunable number** lives here, and nowhere else |
| `js/store.js`, `js/outbox.js`, `js/cloud.js` | Local state, save queue, Firebase |
| `js/speech.js` | Read-aloud. All speech code stays in this file. |
| `js/version.js` | `VERSION` + `BUILT` date. Bump both on every publish. |
| `content/electrician/course.js` | Chapters → sections. Flags: `alongside: true` (Ch5), `optional: true` (Ch13) |
| `content/electrician/chN/*.js` | One file per section: `screens`, `reference`, `cards` |
| `cards.json` | Public flashcard deck for the owner's Home Screen widget. **Generated**: `npm run cards` |
| `firestore.rules` | Locks data to one account. **Keeps the placeholder `YOUR_UID`.** The real UID goes only in the Firebase console. |
| `tests/*.test.js` | Node built-in test runner |
| `tools/playtest.mjs` | Playwright script that taps through every screen at iPad, Quest and phone sizes |

### Section file format (checked by `tests/content.test.js`)
- `export const section = { id, title, screens, reference: { terms, formulas, steps }, cards }`
- Screen types are `choice`, `goal`, `sort`, `number`, `order`, `lab` and `recap`. They are documented at the top of `content/electrician/ch1/voltage-current-resistance.js`.
  - The **last screen must be a `recap`**.
  - `why` explanations are only for **wrong** options.
  - A `choice` screen may have a `passage`: reading text shown above the question (used in Ch5).
  - A `goal` must not already be met at the start, and must be reachable.
- `cards`: at least 4 per section. Ids look like `sectionId.name`.
  - `pick` cards have **exactly 4 unique options**.
  - `type` cards have `answer` and optionally `accept`. Spelling must be **exact**.
  - `number` cards have `gen: '<generator name>'`.
- `reference` needs at least 3 entries in total. A formula needs `name`, `formula` and `example`. A step list needs at least 2 steps.
- **A new generator must also get a checking rule in `RULES` in `tests/generators.test.js`**, or the tests fail.

## 5. How to work on it

```bash
npm install                         # dev deps only (esbuild, firebase, katex for vendoring)
npm test                            # must pass before every publish
npm run cards                       # after ANY content change (a test fails if cards.json is stale)
python3 -m http.server 8772         # serve the repo root locally
node tools/playtest.mjs ch3 ch4     # needs playwright; SHOTS=1 saves screenshots to shots/
```

### Every change, in order
1. Edit.
2. Run `npm run cards` if content changed.
3. Run `npm test`. It must show 0 failures.
4. Run `tools/playtest.mjs` on the chapters you touched. It should report 0 problems and no page errors.
   - It can't drive the Ch1–2 interactive pictures (atom, tester, flow-loop, shock, meter). Check those by hand.
5. Bump `VERSION` and `BUILT` in `js/version.js`.
6. Commit to `main` and push. That is "publishing": Pages deploys `main` automatically.
7. Tell the owner the test result in **one line**, and what to try, one step per line.

## 6. Hard rules (don't break these)

- **The repo is public.** Never commit anything private: no email address, no Firebase UID, no tokens.
- **No GitHub Actions workflow files.** Nothing is built on GitHub, and Pages deploys straight from the branch.
- `main` must always be ready to serve. Keep `.nojekyll`. Use **relative paths only**.
- **The NEC (NFPA 70) is copyrighted.** Never copy its text. Paraphrase it, cite the article or section, and say plainly that the content can be wrong.
- **Home labs: batteries only (about 12 V or less).** Never ask the owner to open a panel or touch house wiring.
- **No AI calls inside the app.**
- Numbers on cards come from generators with computed answers. **Never hand-type a number answer.**
- Read-aloud only in direct response to a tap or key press.
- Never show right/wrong by colour alone: always add ✓ / ✗ and words.
- Firestore offline cache stays **off** (`memoryLocalCache`). The Quest browser can't rely on it.
- Stay well inside the Firebase free limits. The attempt log is grouped by month so the app never re-downloads all history.

## 7. Things outside this repo

- **Home Screen widget:** the owner has an iPad widget made in the Claude app. It reads `cards.json` from
  `raw.githubusercontent.com/.../main/cards.json` about every 12 hours.
  - **Keep the shape of `cards.json` the same**: `{ v, chapters[{id,n,title,count}], cards[{id,ch,s,q,o,a}] }`, or the widget breaks.
  - The widget can only be changed from the Claude app.
  - The `widget-flashcards/` folder is gitignored.
- **Firebase console:** only the owner has access. Changing `firestore.rules` means giving them exact taps to paste the rules into the console with their UID.

## 8. Ideas parked for later (don't build without asking)

- Deeper trade topics (full load calcs, advanced conduit bending, motor circuits beyond Ch11).
- Spelling, reading, and a vision model for handwritten work.
- Split concept/spelling scoring. Offer this only if exact spelling starts to grind.
- Whether Ch5 test prep should ever lock anything. The owner said no for now.
