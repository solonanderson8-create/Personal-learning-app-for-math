# Learn Ladder — plan

Status key: ✅ done · 🔨 in progress · ⬜ not started

Subject changed in Dec 2026 from math to **becoming an electrician** (see CLAUDE.md).

## Stage 1 — Prove the plumbing ✅ (iPad + iPhone; Quest postponed)
Bare page proving, on BOTH iPad and Quest:
1. ✅ Site opens at its public address (iPad confirmed)
2. ✅ Sign in works; something saved on one device appears on the other
3. ✅ Version + date show in the top-right corner (iPad confirmed)
4. ✅ "Voice test" says whether this browser can speak — iPad said "cannot speak" on v0.1.0;
   v0.1.1 shows details (speech / utterance / voices). Needs a retest.
5. ✅ Typed math shows in proper notation (iPad confirmed)

Firebase done (Dec 2026): project "learning app" (learning-app-c4671), Email/Password on,
sign-up + delete off, owner's account added, Firestore (Standard, nam5) with UID-locked rules,
web app registered, config committed in v0.2.0.
Quest testing POSTPONED by the owner (Dec 2026). Keep everything Quest-friendly; retest later.
Cross-device check (2) uses the owner's iPhone as the second device for now.
Owner confirmed all five on iPad, sync iPad ↔ iPhone works (Dec 2026).
**Do not go further until the owner confirms all five on the iPad (+ iPhone for sync).**

## Stage 2 — Chapter engine ✅ (owner confirmed v0.3.0; v0.3.1 adds Check button)
✅ Home: Start button + chapter list (8 chapters; Ch1 lists 5 sections, 1 ready).
✅ Course outline as data: `content/electrician/course.js`; sections in `content/electrician/chN/`.
✅ Lesson player `js/lesson.js`: screen types choice / goal / recap; wrong pick → explain why → retry;
   number keys pick, Enter continues; read-aloud per screen; progress saved (local + cloud).
✅ First visual `js/visuals/flow-loop.js`: pump + loop + narrow pipe, sliders, live V / Ω / A.
✅ Sample section "Voltage, current, resistance" (10 screens).
✅ Tests check every section's data (answers exist, goals reachable) + Ohm's law + progress merge.
✅ Owner feedback: slider screens must not finish by themselves (could be gamed) → Check button
   + optional `hide: ['amps']` readout. Use `hide` in the Ohm's law section.
Old Stage 1 page kept at `plumbing.html` (link at the bottom of home).

## Stage 2b — Rest of Chapter 1 ✅ (v0.4.0, owner: "Everything works")
✅ Owner chose to finish Chapter 1 before flashcards, and approved a 14-chapter list (see CLAUDE.md).
✅ Sections: Atoms and electrons · Conductors and insulators · (Voltage, current, resistance) ·
   Power: watts · Ohm's law. Start button now begins with Atoms.
✅ New visuals: atom (tap the loose electron), electron-wire (switch, slow drift, full loop),
   tester (drop materials in a gap), flow-loop `lamp` (bulb + watts).
✅ New screen types: sort (bins), number (generated problems, wrong → answer + steps → new problem).
✅ Generators `js/generators/electric.js` (Ohm's law ×3, watts, amps-from-watts) + `checkNumber`
   (unit optional; wrong unit or misspelled unit = wrong). 500-problem tests per generator.

## Stage 3 — Flashcards + chapter test ✅ built (v0.5.0, waiting for the owner to try it)
✅ Every Ch1 section has a deck (8–9 cards: pick / type / number) in its section file.
✅ Finish a lesson → practice until 3 in a row → passed → reviews at 1, 3, 7, 14… days.
   Review miss → second card; two misses → back to practice. Mastered = 3 good reviews.
✅ Chapter test (owner's rules): 3 cards per section, 100% to pass, one second-chance card
   per miss, a double miss stops the test and sends that section back to practice.
   The next chapter stays locked until the test is passed.
✅ Start picks: due reviews (≤ 5 per visit) → practice → chapter test → next lesson.
✅ Home: section status (needs practice / passed + review date / mastered), test row,
   today / this week counts, Download backup, "⚑ This looks wrong" on every card.
✅ Files: settings, mastery, planner, cards, store, cardplayer. 36 tests.
⬜ Later: picture → name cards and "predict" cards (need visuals on cards).
⬜ Reports are saved to the owner's cloud + backup file; Claude can't read Firestore, so the
   owner must tell Claude or send the backup.

## Stage 4 — (merged into Stage 2b) ✅

## Stage 5 — Chapter 2: Safety + your meter ✅ built (v0.6.0, waiting for the owner to try it)
✅ Owner's meter: **Kaiweets HT118E** (photo, Dec 2026). Virtual copy `js/visuals/meter.js`:
   dial (11 spots, OFF → NCV), FUNC (V: DC/AC · Ω: ohm/beep/diode), 4 jacks (10A, mA, VΩHz%Live, COM),
   leads, probe targets, swap probes. Red lead in an amps jack across a battery = SHORT warning.
   Unknowns: whether the real V spot starts on AC or DC (lessons say "check the screen, FUNC if AC");
   the real beep threshold (lessons say "roughly 30–50 Ω, check your manual"); exact jack layout (2×2 from photo).
✅ Shock visual `js/visuals/shock.js` (OSHA round numbers) + `shock-ma` generator (milliamps).
✅ New screen types: `order` (tap steps in order) and `lab` (type your real meter's reading; checked
   against a believable range; skippable if no parts yet; skipped labs are not tracked yet).
✅ 7 sections, 57 cards: Why shock hurts · Arc flash · Meet your meter · Measuring volts (+ real lab) ·
   Continuity (+ real lab as a sort) · Live-dead-live + LOTO · Safe home labs + shopping list.
✅ v0.8.1 (owner flagged): the meter now draws what the probes touch (battery, wire, resistor) with both
   probes on it. Each target in `TARGETS` has a `look`; Wire A/B/C look the same so the break stays hidden.
⬜ Chapter 2 is locked until the owner passes the Chapter 1 test (by design).
⬜ Later: track skipped labs and offer them again.

## Stage 5b — Resource page ✅ built (v0.7.0)
✅ 📖 Resources button on home → terms, formulas (with a worked example) and step lists from every
   section whose lesson is finished; grouped by chapter; search; read-aloud per section;
   "Open the lesson" link on each. Owner chose: entries appear after the lesson (not after the test).

## Stage 6 — Comfort ⬜
Session timer (12/3 default), progress map, today/this week, text size + letter spacing,
themes, home-screen install.

## Stage 7 — Chapters 3–14 ✅ built, waiting for the owner to test (owner, Dec 28 2026: "build them all, then test")
Owner chose to build every chapter before testing (Claude warned: mistakes can repeat). Commit per chapter.
Owner's states: **Maine** (2023 NEC from July 2024; board adopted 2026 NEC for work from July 2026, check) and
**Montana** (2020 NEC since June 2022). Teach article-level NEC refs that are stable across 2020/2023/2026.
Ch5 = `alongside: true`: never locks Ch6; one prep lesson per 2 later lessons (SETTINGS.alongsideEvery).
✅ Ch3 Circuits (7) + circuit sandbox `js/visuals/circuit.js` (series/parallel, break, short, breaker, GFCI leak)
✅ Ch4 Switches/fuses/breakers/sizing/GFCI/AFCI (6) · ✅ Ch5 Test prep (6; `passage` field on choice screens)
✅ Ch6 Wire/cords/plugs (6) · ✅ Ch7 Boxes/conduit/bending (5) · ✅ Ch8 House wiring (5) · ✅ Ch9 Transformers (3)
✅ Ch10 Commercial (3) · ✅ Ch11 Motors/controls (4) · ✅ Ch12 Enclosures (3) · ✅ Ch13 Controllers (3, `optional`)
✅ Ch14 NEC (4). v0.8.0: 72 sections, 568 cards. New generators: box-fill, bend-stub, bend-offset + Ch5/8–11 ones.
Checked by a play-test script (every screen, iPad/Quest/phone sizes); NOT yet reviewed by an electrician.
Next: owner tests; fix what they flag ("this looks wrong" button). Then Stage 6 Comfort (not started).

## Then, one chapter per stage
Chapters 3–14 from CLAUDE.md, in order (reordered Dec 2026: test prep is Ch5, transformers Ch9
before commercial Ch10). Ask the owner's state before Chapter 14 (NEC).

Note: GitHub Pages sometimes skips a push. If the site doesn't update within ~5 min, push the next real change (never an empty commit) or re-run the latest 'pages build and deployment' run.
