# Talking Jarvis × Atticus: one assistant, two layers

Owner: Yasir A. Malik. Version 1.0. 2026-12-06. Status: PLAN — nothing here is installed or running yet.

## The decision in one line

Do not rebuild a voice app. Use Atticus as the hands and ears on the Mac, and keep Jarvis as the memory, rules and daily rhythm behind it. Atticus already runs on Claude Code, so the join is a configuration job, not a software project.

## Source record and limits

- Source: `https://www.instagram.com/reel/DgfqHrIMbaP/` (Andrew C, @andrew.collins.ai, posted 2026-12-03).
- **Caption — SOURCE-DERIVED (read 2026-12-06):** "A free voice assistant that controls your whole Mac. Atticus opens apps, moves windows, finds files and reads your screen. Hold a shortcut and talk. Teach it a routine once, like 'deep work', and two words run it next time."
- **Video and audio — `SOURCE_PENDING_CAPTURE`.** The reel's frames and narration could not be retrieved from the build environment. No claim in this file comes from the video itself. If a screen recording or transcript is supplied, extend this file; until then, nothing is attributed to what the presenter says or shows.
- **EXTERNAL RESEARCH (read 2026-12-06):** the tool named in the caption is the open-source project [SaarthurR/atticus-mac](https://github.com/SaarthurR/atticus-mac) (MIT). Every statement about what Atticus does below comes from its README and [guide](https://github.com/SaarthurR/atticus-mac/blob/main/docs/GUIDE.md), not from the reel and not from a test on our hardware.
- **INFERENCE:** everything under "How the two fit" and "Build sequence" is our own design. Neither source prescribes it.

## What each side is good at

| | Atticus (the Mac layer) | Jarvis (the operating layer) |
| --- | --- | --- |
| Input | Hold ⌃⌥Space and talk; optional wake word; on-device speech | Scheduled runs and typed requests |
| Reach | Apps, windows, files, clipboard, what is on screen | Mail, calendar, the open-loops ledger, the research feed, documents |
| Speed | Simple commands skip the AI; repeated actions become learned shortcuts | Slower, deliberate, reads several sources before answering |
| Memory | Rules and facts saved on the Mac | The control center is the single record of what is open and what is next |
| Rhythm | Routines woken by macOS; "tell me when X is done" watches | Morning brief, research feed update, evening close |
| Safety | Asks before delete, send, buy or file change; destructive commands blocked | Draft, never send; never invent a fact; nothing irreversible without a yes |

The gap on each side is the other's strength. Atticus has no knowledge of the ledger or the day's priorities. Jarvis cannot hear a voice or touch a window.

## How the two fit

1. **Atticus is the front door.** Voice goes in through Atticus. Anything about the Mac itself (open, arrange, find, read the screen, dictate) stays there and never reaches Jarvis.
2. **Jarvis questions route through the same Claude Code.** Atticus hands AI asks to Claude Code on the Mac. A named Atticus agent called "Jarvis" carries the Jarvis instructions and points at the Jarvis working folder, so "ask Jarvis what's open today" reads the same sources the morning brief reads.
3. **One record, not two.** Atticus's own memory holds only Mac habits (window layouts, app preferences). Commitments, deadlines and decisions stay in the control center. If the two ever disagree, the control center wins.
4. **The stricter rule wins.** Atticus asks before it sends; Jarvis never sends at all. The combined assistant drafts and stops. Atticus's Safe mode stays on.
5. **Routines stay where they already work.** The morning brief and research feed keep running on their existing schedule. Atticus routines are used only for things that need the Mac awake, such as "deep work" (arrange windows, silence, open the day's file).

## Build sequence

Each step has a check. Do not start the next until the check passes.

| Step | Action | Check |
| --- | --- | --- |
| 0 | Confirm the Mac is on macOS 26 or later and Claude Code is installed and signed in | `sw_vers` shows 26+; `claude --version` answers |
| 1 | Read Atticus's `install.sh` before running it, then install per its README | Atticus appears in the menu bar; "open Notes" works by voice |
| 2 | In Atticus settings: Safe mode on; anonymous usage and "Help improve" off; model mode Balanced | Settings show all three |
| 3 | Create the named agent "Jarvis" with the Jarvis rules and the Jarvis working folder | "Ask Jarvis for the three lines that matter" returns today's top three |
| 4 | Teach one routine: "deep work" | Saying "deep work" arranges the screen with no AI wait |
| 5 | Run for a week; log every wrong or surprising action | A written list exists; each item is fixed or accepted |

Step 1 runs a script from the internet on the Mac. That is the owner's action, taken after reading the script, not something an agent does unattended.

## Risks and controls

| Risk | Control |
| --- | --- |
| A voice command is misheard and acts on the wrong thing | Safe mode confirmations stay on; no "always allow" for send, delete or pay |
| Screen reading captures sensitive material (legal, medical, financial) | Do not invoke screen questions with those windows open; no screen content is written to the control center |
| Two memories drift apart | Atticus memory limited to Mac habits; weekly check that no commitment lives only in Atticus |
| Usage telemetry | Turned off at step 2 |
| The tool is young and changes quickly | Pin the reviewed version; re-read the changelog before updating |
| Plan usage cost | Balanced mode; instant commands and learned shortcuts need no AI |

## What is not decided

- Whether the Jarvis agent may write to the control center by voice, or read only. Default until decided: read only.
- Whether the wake word is used, or the shortcut only. Default: shortcut only.
- Whether Windows or phone access matters. Atticus is Mac-only apart from a community Windows port; not evaluated here.

## Hand-off note for other agents

This file is the public, sanitized plan. Live status, the Jarvis rules themselves and anything personal stay in the control center. An agent picking this up should start at step 0 and report which check failed, not skip ahead.
