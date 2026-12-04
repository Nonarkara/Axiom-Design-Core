> **Read [ANTI-SLOP.md](ANTI-SLOP.md) before any design or frontend work.** These are Dr Non's hard rules against AI design slop: empty space is a decision, subtract before you add, and the map comes first. Check pages with `slop-lint` (tools/slop-lint.mjs in Nonarkara/palette).

# CLAUDE.md — Claude Code quick-start

<!-- decision-geometry:v1 -->
## Task geometry before styling

Read [Decision geometry](DECISION-GEOMETRY.md) for every UI composition change.
Trace oversized introductions, sibling-stretched maps and separated controls to
the first unnecessary expansion. Keep the task, its evidence and its next action
legible together. Color, typography, alignment and zero horizontal overflow do
not clear a failed composition. Preserve earned content and operating regions;
use task-specific budgets, real viewport/state captures, a failing regression
mutation and independent review. The guide's fixture numbers are not universal.
<!-- /decision-geometry:v1 -->


For type decisions, read [TYPOGRAPHY.md](TYPOGRAPHY.md) and
[the portable skill](skills/bringhurst-contextual-type/SKILL.md).
Keep house mode/token laws; proof actual text before requesting exceptions.

> You are Claude Code. This file is loaded automatically when you `cd` into the Axiom Design Core directory, or when the file is symlinked into a project's `.claude/` or root.

> **Read [`BUILDER.md`](BUILDER.md) first.** That file is the method — how the work gets
> made. This file is the law — what a correct surface looks like. Obeying the law without
> the method produces compliant work that is still the wrong thing.

## Read in this order

0. **`ANTI-TEMPLATE.md`** — how not to look agent-generated. Read it before the DNA, not after. The DNA tells you what is correct; this tells you why correct is no longer sufficient on its own.
1. **`AGENTS.md`** — the 5-line DNA. The spine. Most of your work can be correct after this single file.
2. **`AXIOM-DNA.md` §0** — the drop-in system prompt (paste it into your context if you need the rules in plain text).
3. **`AXIOM-DNA.md` §4–§8** — Modes, Color, Typography, Golden Section, MoMA Law. Read these when you need depth on a specific decision.
4. **`components.html`** — live component gallery. Reference, do not invent variants.
5. **`AXIOM-DNA.md` §22** — the full checklist and quick-start tokens.

## How to apply

- **Before designing anything**, identify the mode: Instrument / Editorial / Play. The user's act tells you which one.
- **Import `tokens.css`** at the top of any project you touch. Do not redefine the color/type/spacing variables.
- **For a dashboard**: lead with the Lined Glass (state visible, controls near), pack the data, one Divine Move.
- **For a document**: switch to Spectral, allow 60–72 ch measure, one callout per page maximum.
- **For a slide or narrative artifact**: same color law, but the Divine Move is the entire slide's gestural idea.
- **For an agent making a sub-agent**: paste the §0 system prompt into that sub-agent's context.

## Non-negotiable

- **Never invent** a design decision not in the DNA doc. If you have an idea, look it up first.
- **Never add color** "to liven it up." The absence of color is the normal state.
- **Never round corners** beyond 2 px (Sato mercy-radius is the only exception, and only in Play mode).
- **Never use** gradients, drop shadows, glows, blurs, glassmorphism.
- **Never** center dense content.
- **Never ship without `npx axiom-audit . --strict` exiting 0.** Also run it against built output (`axiom-audit dist`) — the provenance tells live in the bundle.
- **Never start CSS without a Design Read and a named reference** written into the project's `context.md` (`ANTI-TEMPLATE.md` §4).

When in doubt, remove. The axiom is: every element earns its place.

## The one thing this file used to get wrong

Obeying every rule here is no longer enough to look authored. The 2026 generated default *is* restraint — cream grounds, hairlines, tracked micro-labels, one muted accent. That is a description of this system. Compliance and distinction have come apart; `ANTI-TEMPLATE.md` §3 is the honest account of where they overlap and §4 is what closes the gap.

<!-- non-slop:start -->
## Design quality: Non-Slop
@.non-slop/AGENTS.md
@STYLE.md
Before any UI, page, dashboard, deck or visual work, read `.non-slop/AGENTS.md` and follow it.
`STYLE.md` lists this repo's deliberate choices: it wins over every generic rule, and nothing listed there is stripped.
Check with `node .non-slop/bin/non-slop.mjs scan .` (and `render <url>` when Playwright is installed). A different agent or person reviews; never self-review.
<!-- non-slop:end -->
