# Design standard — all MalikAI-786 sites and sub-projects

Two layers, one rule each.

| Layer | Status | Source |
| --- | --- | --- |
| **Tokens** — palette, type families, descriptor | **Settled. Unchanged.** | [brand.html](https://malikai-786.github.io/brand.html) · [`assets/brand/tokens.css`](assets/brand/tokens.css) · `assets/brand/palette.py` |
| **Layout grammar** — how pages are composed | Editorial, inspired by [promptadvisers.com](https://promptadvisers.com) | [`assets/brand/editorial.css`](assets/brand/editorial.css) |

Adopting the editorial grammar did **not** change the palette or the type
families. Ember, ink, paper and verdigris keep their hex values; Charter
(`--record`) is still the headline voice, system sans (`--statement`) the
body, mono (`--instrument`) the labels. The descriptor is still
**Audit · Risk · Governance**. Only the composition changed: bigger
headlines, more air, square hairline cards.

## Use it in a sub-project

Link both files from the site, in this order, then put `class="ed"` on `<body>`:

```html
<link rel="stylesheet" href="https://malikai-786.github.io/assets/brand/tokens.css">
<link rel="stylesheet" href="https://malikai-786.github.io/assets/brand/editorial.css">
```

Inside this repository use relative paths (`../assets/brand/…`). Do not copy
the files into another repo — a copy drifts; a link cannot.

## Existing pages

Pages built before the editorial layer keep their own markup and link one more
file last in `<head>`: [`assets/brand/editorial-site.css`](assets/brand/editorial-site.css).
It applies the same grammar to their existing classes (normal-weight Charter
headlines with a bold second phrase, sentence-case nav, ink primary button,
underlined text link for the secondary, more air). Tokens only: no colour
literal and no font import. New pages use `editorial.css` and `class="ed"`
instead.

## The grammar

- **Ground and ink.** Warm paper ground, near-black warm ink. Always via
  `var(--ground)` / `var(--ink)`; never a hex value in a component.
- **Headlines.** Very large editorial serif — h1 about 88–92px on desktop,
  h2 about 56–60px, both `clamp()`ed down for phones. Tight leading
  (≈1.02–1.06). Normal weight.
- **The headline pattern.** A plain lead phrase, then a bold second phrase:
  `Teach your team to <strong>build with AI.</strong>`
  The bold half carries the point. Use it for h1, h2 and the closing CTA.
- **Body.** Large and comfortable — about 20–21px, line-height ~1.55,
  in `--statement`.
- **Eyebrows.** Mono, uppercase, wide tracking (`.ed-eyebrow`), with a short
  ember rule before them. Text colour is `--accent-ink`, never `--accent`.
- **Buttons.** Primary: ink fill, paper text, 8px radius (`.ed-btn`).
  Secondary: square outline (`.ed-btn--secondary`). At most two side by side.
- **Cards.** Zero radius, hairline borders in `var(--line)`, generous padding,
  arranged in a shared-border grid (`.ed-grid`).
- **Media.** Editorial photo/illustration slots with a fixed aspect ratio
  (`.ed-photo`) so the layout holds before the image arrives.
- **Tone.** Calm, low-energy, professional. Short sentences. No hype.
- **Typical page.** Hero → offer cards → the tool → team → writing → plan
  or programme → closing CTA in the form
  `Fifteen minutes to see <strong>if we fit.</strong>`

## Components (`editorial.css`)

| Class | Purpose |
| --- | --- |
| `.ed-wrap` | Centred container, 16px gutter on phones, 1200px max |
| `.ed-nav`, `.ed-brand` | Sticky hairline nav with the Reference Mark |
| `.ed-eyebrow` | Mono kicker (`--muted` variant available) |
| `.ed-h1`, `.ed-h2`, `.ed-h3` | Charter headlines; `<strong>` for the bold phrase |
| `.ed-lead` | Large intro paragraph, ~40ch |
| `.ed-btn`, `.ed-btn--secondary` | Primary ink button, secondary square outline |
| `.ed-grid` (`--2`, `--3`) | Responsive 1 → 2 → 3 columns, shared hairlines |
| `.ed-card` | Square card, surface fill |
| `.ed-photo` (`--wide`, `--square`) | Aspect-ratio media / placeholder slot |
| `.ed-steps` | Month-by-month plan or timeline |
| `.ed-rule` (`--accent`) | Hairline divider; short ember rule |
| `.ed-section` (`--raise`, `--tight`) | Vertical rhythm |
| `.ed-hero`, `.ed-cta`, `.ed-footer` | Page frame |

Light and dark mode come free: every rule uses the semantic roles in
`tokens.css`, which already switch on `prefers-color-scheme` and on
`data-theme`.

## Do

- Use token custom properties for every colour.
- Use `--accent-ink` for any accent-coloured text; `--accent` only for
  rules, fills and marks.
- Reuse the mark and lockups from `assets/brand/`; never redraw them.
- Keep pages at phone width without horizontal scroll; check 390px.
- Label plans as plans. Never show a plan as a result.

## Don't

- Don't put Ember-500 (`--accent`) on body text on a light ground — it
  measures 3.11:1 and fails WCAG AA.
- Don't add new hex values to a page or to `editorial.css`;
  `tools/audit/invariants.py` budgets both new files at zero.
- Don't import outside fonts to imitate the inspiration site. The grammar is
  borrowed; the typefaces are ours.
- Don't round corners on cards, or use shadows to separate them — hairlines do it.
- Don't publish a person's name, photo or links without their written OK.

## Reference

The first page built on this layer is [`ai-arena/`](ai-arena/) (a preview,
not linked from the site).
