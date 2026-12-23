# Skool community — Level 4 only

Status: **plan, not launched.** No Skool group exists yet. Nothing on the site
links to one until the slug is set in `newsletter.html` (`window.NEWSLETTER.skool`).

## The position

Most AI communities teach the same ladder: how models talk, how they learn, how
to make them useful. A collaborator who runs a free AI training site put it
plainly: everyone else is doing levels one to three, so take level four for the
whole group.

Level four is **Trust and Scale**: reasoning models, guardrails, evals,
human-in-the-loop, AI governance. It is also the only level where Yasir's seat
is unusual. A bank examiner and former internal-audit VP researching what
happens to a reviewer's judgment when the analysis arrives already formed is
not a common instructor for prompt engineering. For "how would you evidence
that the human review happened" there are very few.

So the group does one thing: **one responsible-AI question a week, worked by
practitioners.** It does not teach levels one to three. It points to people who
do.

## How the pieces connect

```
LinkedIn post (one item, link last)
      ↓  ?utm_source=linkedin
Field note on the site (insights/)          ← the argument, free, public
      ↓  sign-up form / Substack
Email list                                  ← the weekly habit
      ↓  "Join the community"  ?utm_source=newsletter
Skool group                                 ← the argument gets tested
      ↓  only if someone asks
intake/ discovery brief                     ← advisory, separately scoped
```

The newsletter is still not a funnel for the practice (`format.md`). The group
is where readers argue with the note. Advisory comes up only when a member
raises it, and goes through `intake/`.

## What is in the group on day one

Built from what is already published, so launch needs no new writing.

| Classroom module | Source field notes |
|---|---|
| 1 · Guardrails: what a passing check certifies | *The proof passed*, *Listed as open is not unsolved* |
| 2 · Evals: sample what it cleared | *When did your team last open something the system passed?* |
| 3 · Human in the loop: the reviewer's shortcuts | *Last year's number*, *The anchor that looks neutral*, *Most agreeable where you need pushback*, *The moment they stopped thinking* |
| 4 · Governance: what an examiner asks for | *SR 26-2 rewrote the test*, *What would you show me first?* |
| Method · How we know what we know | *Six in one hundred thousand*, `tools/newsletter/heuristics.md` |

Each lesson is the note, the one heuristic it names, and its "On Monday"
exercise as the discussion prompt. Members post what they found when they tried
it. That is the content.

Weekly rhythm: Monday the note goes out and becomes the week's thread.
Thursday one member write-up is featured. One live call a month, recorded.

## Who does what

- **Yasir**: the weekly note (already automated to draft), the Monday thread,
  the monthly call, every publishing decision.
- **Collaborator** (offered to help put things up, given access): classroom
  build-out from the table above, onboarding post, cross-links from his free
  training site for people who need levels one to three first. Moderator
  access, not owner.
- **The harness**: drafts and checks. Never posts.

## The harness: Codex builds, Gemini challenges, Claude runs

Three models, three different jobs, so no model reviews its own work. That is
the newsletter's own argument about `agent-reviewed` applied to itself.

| Role | Model | Job | Stops at |
|---|---|---|---|
| Runner | Claude (weekly routine, Mondays) | Execute `tools/newsletter/RUNBOOK.md` Part 1: draft the note, run `gate.py`, open a PR | Open PR |
| Builder | Codex | Implement RUNBOOK Part 2 Option A (GitHub Actions cron, `run_weekly.py`), then the Skool pack below | Open PR |
| Challenger | Gemini | Independent second read of each draft against `review.md`: find the unsupported claim, the citation not in `heuristics.md`, the sentence that upgrades the research. Writes a verdict, changes nothing | PR comment |
| Gate | `gate.py` + `invariants.py` | The checks no model is trusted to run on itself | CI pass/fail |
| Publisher | Yasir | Merge, post to LinkedIn, post to Skool | — |

**Skool pack**: for each new note, the harness adds to the PR body a
ready-to-paste Skool post: the question, three sentences of context, the
"On Monday" exercise as the prompt, the link. Skool has no public posting API
that this plan relies on, and safeguard 4 would forbid using one: a person
posts it.

Task to hand Codex:

> Read `plans/skool-level-4.md` and `tools/newsletter/RUNBOOK.md`. Implement
> RUNBOOK Part 2 Option A. Add a `skool_post()` step to the runner that writes
> the Skool post block into the PR body from the note's h1, intro and first
> "On Monday" paragraph. Add a `challenge` job that sends the draft and
> `review.md` to Gemini (`GEMINI_API_KEY` as a repository secret) and posts its
> verdict as a PR comment; a challenger failure labels the PR, it does not
> block it. Do not touch `voice.md`, `format.md`, `review.md`, `heuristics.md`.
> Never add a merge, send or post step. Open a PR; do not merge it.

## Decisions that are Yasir's

1. **Free or paid, and the conflict question.** He is a serving bank examiner.
   A paid community about AI governance for regulated firms needs a view from
   his employer's outside-activity rules before it charges anyone. Recommended:
   **launch free**, decide on paid after that conversation and after there is
   evidence anyone stays.
2. **Plan.** Skool Hobby is $9 a month with a 10% transaction fee; Pro is $99
   with 2.9%, a custom URL and affiliates (pricing as shown in the Skool plan
   screen, December 2026). The $90 difference is repaid by the fee gap only
   above roughly $1,270 a month in member revenue. A free group has no
   transactions. **Start on Hobby**; move to Pro when revenue or the custom URL
   justifies it.
3. **Name.** The page says *How would we know?* as a working title. The group
   should carry the same name as the newsletter, whatever that ends up being.
4. **Partnership terms.** What the collaborator gets (cross-promotion, a shared
   client pipeline, revenue share if it ever charges) is unwritten. Write it
   down before he builds anything.

## What to settle on the first call

He is reachable while driving, 7am and 5pm, Monday to Wednesday.

- Does "level four only" still hold once he has seen the ten notes?
- What he wants from it: referrals, co-branding, a share?
- Where his free site sends people, and where this one sends them back.
- Moderator access and what he will put up first (module 1 is ready).
- How either side leaves, and who keeps the member list.

## First thirty days

| Week | Done when |
|---|---|
| 1 | Call held, terms written down. Group created on Hobby, free. Slug set in `newsletter.html`. GoatCounter code set so visits are counted from day one |
| 2 | Classroom modules 1 to 4 built from the table. Onboarding post. First ten members invited by hand |
| 3 | Codex PR for the Actions harness and Skool pack merged. First Monday thread posted from a harness-written pack |
| 4 | First live call. Count: members, weekly active, replies per thread, newsletter-to-Skool clicks. Decide whether to keep going |

## What gets counted

From Skool's own dashboard and GoatCounter, never estimated: members, weekly
active members, replies per Monday thread, clicks from newsletter to Skool
(`utm_source=newsletter`), members who complete an "On Monday" exercise and
post it. The last one is the only number that says the group is doing what it
is for.

## Not verified

A university AI-governance short course was offered as a reference point for
format and pricing. Its page could not be read from the build environment, so
nothing here is drawn from it. Same for the collaborator's training site.
Compare against both before setting a price.
