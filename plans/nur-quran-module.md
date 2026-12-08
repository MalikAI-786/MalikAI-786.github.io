# Nūr: the Qur'an inside Mīzān

Owner: Yasir A. Malik. Version 1.0. 2026-12-08. Status: PLAN. Nothing here is built.
Implementer: Codex. Read `.claude/skills/mizan/SKILL.md` first; its invariants override this file wherever the two disagree.

## The decision in one line

Mīzān cites the Qur'an in 34 places and contains none of it. Put the text on the device, make the daily portion a one-āyah-at-a-time practice that is hard to avoid starting, and let the instrument measure, in the owner's own data, whether the portion changes the rest of the day.

## What exists today (read 2026-12-08, branch `claude/quranic-khudi-daily-growth-0h9jth`)

- **No Qur'an text is in the repository.** `references/citations.md` lists 34 references by sūrah:āyah (class A). A few short Arabic lines are set on pages for reading. The reader cannot open any cited verse without leaving the page.
- **`dhikr` ("Dhikr & Qur'ān") is a self-rated 0–3 measure**, weight 14, faculty `yaqin`. Its rubric names a fixed portion (wird) but nothing on the page holds a portion, a place in the text, or a record of what was read. `d.dhikrMin` exists and is entered by hand.
- **The attention section already has the right mechanics**: a transition ritual chained to ṣalāh, a sprint timer, immediate feedback. Nūr reuses them. It does not invent a second system.
- **The Badan session player** counts time in beats on a Web Audio clock. Nūr borrows its pause/resume discipline, not its beat (see "The pacer").

## Research record and limits

Provenance classes follow `references/citations.md`. Everything below is class E (direction of a literature, a prompt to verify) unless marked. Do not quote any of it on a page as a finding.

- **Recitation and listening, wellbeing.** Two systematic reviews report favourable effects of listening to, reciting or memorising the Qur'an on anxiety and related outcomes: [Ghiasi & Keramat 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6178573/) (28 trials and quasi-experiments, mostly listening, mostly clinical settings) and [Rozali et al. 2022](https://www.ssph-journal.org/journals/international-journal-of-public-health/articles/10.3389/ijph.2022.1604998/full). The included studies mix randomised and quasi-experimental designs. Read 2026-12-08 from abstracts only; the full texts were not read. **Limit:** these are about anxiety in patients, not about attention regulation or about an adult's daily working life.
- **Attention-regulation differences and sound.** A 2025 systematic review of music and attention-regulation differences ([PMC11762814](https://pmc.ncbi.nlm.nih.gov/articles/PMC11762814/)) reports that calm background sound helped on monotonous tasks, rhythmic music helped less, and any music hurt on hard reading tasks. Read from the search excerpt only. **Design consequence (INFERENCE):** nothing audible plays under recitation; the pacer is visual and calm.
- **No study was found** that tests Qur'an recitation as an attention intervention for adults with an attention-regulation difference. So the page makes no such claim. It runs the owner's own before/after comparison instead (see "Effect on the day").
- **INFERENCE, ours:** short fixed portions, one item on screen, a bookmark that never loses the place, and chaining onto an existing ritual are general behaviour-design choices. They carry no authority beyond usefulness (class D).

## Text and licence (verify before committing any text)

| Asset | Source | Status |
| --- | --- | --- |
| Arabic, Uthmani | [Tanzil Project](https://tanzil.net/download/) | Tanzil publishes under CC BY 3.0 with a verbatim-copy condition written in each file's header. **Codex: download from Tanzil directly, read the header, keep the text byte-for-byte and the notice intact, and stop and report if the terms differ from this line.** |
| English | Pickthall (1930), from Tanzil's translation set | Public domain in the US by age. Label it on the page as "Pickthall, 1930, a working translation". |
| Abdel Haleem | — | Copyright. Never in the repo. It stays the owner's private verification copy. |
| Urdu | — | Open question for the owner (see end). Do not add one until its licence is checked. |
| Audio | — | None in v1. No network, and 30 juz of audio does not belong in this repo. |

Arabic on screen is for reading and study. The page says so, and says that correct recitation is learned from a qualified teacher. Do not reintroduce the ۝ glyph (tofu); keep the gold ◆ ornament for āyah ends.

## What to build

### 1. Data: `mizan/nur/quran-ar.js`, `mizan/nur/quran-en.js`

- Plain JS files that assign one global each (`window.MIZAN_QURAN_AR`, `…_EN`): an array of 114 arrays of strings. They must be `<script src>` files, not JSON, because `fetch` fails from `file://`.
- Loaded **only** by `mizan/nur/index.html` and lazily by a verse popover (below). Never by the dashboard or Day page at boot.
- A generator script under `.claude/skills/mizan/scripts/` builds them from the downloaded Tanzil files and checks 6,236 āyāt and 114 sūrahs. The Tanzil licence header goes at the top of each generated file.

### 2. Page: `mizan/nur/` (new NAV entry "Nūr", `data-root="../"`)

One thing on screen at a time.

- **The portion.** A fixed daily portion, default **5 āyāt**, changeable in settings (āyāt or minutes). The copy calls it a floor, not a target: finishing the portion ends the session with one line, and "one more" is always offered, never demanded.
- **The reader.** One āyah, large Arabic, translation under it behind a toggle that remembers its state. Buttons: `Next`, `Back`, `Stop here`. No scrolling list.
- **The bookmark.** `S.nur.pos = {s, a}` is saved on every `Next`. Opening the page always lands on the exact āyah where he stopped. There is no "start over" on the main screen.
- **The pacer (the measure of recitation).** Optional, off by default, **visual only**: a slow bar that fills while he recites one segment (to the next pause mark in the Uthmani text, or the whole āyah if it has none), then empties for one breath before the next. Speed is set by him in seconds per breath. No click, no beat, no audio. It pauses with the page hidden. It is described on the page as a pacing aid and nothing more. It does not judge tajwīd.
- **One line of tadabbur.** After the portion: one text field, "What does this ask of me today?" Saved to `d.nurNote`. It appears on the Day page beside muḥāsaba that night. Never pre-filled, never generated.
- **Where you are.** A 30-segment bar (juz) with the current position marked. No streak counter, no calendar of misses. The page keeps its "no streak shame" promise.

### 3. The verses the instrument stands on

- Every `sūrah:āyah` already printed on any Mīzān page becomes a button (`data-q="13:28"`, ranges allowed). Tapping opens a small in-page panel with the Arabic, Pickthall, and "Open in Nūr". The text files load on first tap.
- On the Khudī page, each measure card and each ladder stage lists its verses this way, so the theory can be read against its sources in place. This is the main "īmān and khudī by the light" change: every claim the instrument makes can be checked in one tap.
- On `mizan/nur/`, a second tab, **"Your verses"**, lists all cited references grouped by measure, from a table that mirrors `references/citations.md`. Smoke fails if the two drift.

### 4. Chain it to the ritual that already exists

- On the Day page, ticking a prayer shows one inline prompt for 20 seconds: "Nūr now · 5 āyāt" linking to `mizan/nur/`. One prompt, no modal, dismissible, and it does not reappear for that prayer.
- The transition ritual card gains an optional step between Ṣalāh and Niyyah: "Nūr · the portion". Constructed (class D); say so.

### 5. Scoring: make `dhikr` count what happened

- A finished session writes `d.nur = {ayat, min, kept, from:{s,a}, to:{s,a}}` and adds its minutes to `d.dhikrMin`.
- `scoreOf('dhikr')`: when `d.nur` exists, compute 0–3 from it using the existing rubric's four definitions (none / under five minutes or under half the portion / five to fifteen minutes or most of the portion / the fixed portion kept). When it does not exist, the manual score stands, so dhikr outside the page still counts.
- This changes the measure from self-rated toward counted. Say so in the Weighting note and in the commit message; weights do not change.
- Normalise `nur` and `nurNote` in `day(k)` and `S.nur` in `load()`. Update `references/state-schema.md`.

### 6. Effect on the day (the question this module exists to answer)

One panel on `mizan/nur/`, modelled on Badan's "Effect on output":

- Compare days with the portion kept before noon against days without: completed sprints, the attention score, and forecast-vs-actual error.
- Show nothing but "not enough days yet" until there are at least 14 real days on each side. Exclude `synthetic: true` days.
- State the difference as a number with its day counts. Add one line: this is one person's record, it is not evidence about anyone else, and a difference here is not a cause.

### 7. Jarvis

- `jarvisFacts` for `din` adds: current position (sūrah name and āyah), portions kept in the last 14 days, and whether today's is done. A day with no entry reads "not logged", never 0.

## Invariants that bite here

- **No network.** Text is bundled. No audio streaming, no font download, no API.
- **This repo is public.** No health or personal detail in copy, comments, fixtures or commit messages. Write "attention-friendly" design; never describe the owner's condition. Tadabbur notes and positions live in `localStorage` only.
- **No build step at runtime.** The generator runs once at authoring time; its outputs are committed plain files.
- **Every renderer guards its anchor** and is called from `renderAll()` directly.
- **No rulings.** The page does not say what is obligatory, recommended or disliked, and does not teach recitation rules. Where a question needs a scholar or teacher, it says that.
- **Provenance card.** Extend it: Arabic text (Tanzil, verbatim), translation (Pickthall, working translation), pacer and portion (constructed), effect panel (the owner's own data).

## Build order (one PR each, smoke green before the next)

1. Generator script + the two data files + licence notices + a smoke check on counts.
2. `mizan/nur/` reader, portion, bookmark, juz bar. State fields and schema doc.
3. Verse buttons across pages + "Your verses" tab + citation-table mirror check.
4. Day-page prompt, ritual step, `dhikr` scoring branch, Weighting note.
5. Pacer.
6. Effect panel + Jarvis facts.

## Acceptance checks to add to `scripts/smoke.js`

- `mizan/nur/` boots the engine, marks one nav link current, no overflow at 390 px, no external reference.
- 114 sūrahs, 6,236 āyāt; first and last āyah of each file match the Tanzil source.
- `Next` ×5 from a fresh state ends a default session, writes `d.nur.kept === true`, and `scoreOf('dhikr')` returns 3.
- Reload lands on the saved position.
- Tapping `data-q="13:28"` on the Khudī page shows a panel whose Arabic equals `MIZAN_QURAN_AR[12][27]`.
- The effect panel shows the empty state with fewer than 14 real days per side, and ignores synthetic days.
- The dashboard and Day page do not load the data files at boot.

## Open questions for the owner

1. Portion: 5 āyāt a day as the floor, or a time (5 minutes)?
2. Urdu beside English? If yes, which translation, and its licence must be checked first.
3. Where to begin: from al-Fātiḥah, or from where you are in your own reading?
4. An audible cue for the pacer was left out on purpose. If you want one, ask your teacher first; the plan does not decide it.
