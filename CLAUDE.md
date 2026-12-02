# EmpowerOne learner app: notes for Claude

Read this first. It applies to every Claude working in this repo, whether in chat or in Claude Code.

## The product
EmpowerOne is a commercial LMS for manufacturing companies. Learners are shop-floor workers, supervisors and managers who work shifts, often share devices, and have mixed comfort with computers. The words matter as much as the UI.

The owner is Kshitiz, a designer, not an engineer. Explain things in plain language.

## Where decisions live
- `docs/design/README.md` explains how we work, the workflow, and lists every page spec.
- `docs/design/<page>.md` holds the approved spec for one page: decisions, final copy, sizes and reference links. **It is the source of truth.** If the code and the spec disagree, ask before changing either.
- When a decision is made in chat or in code, write it into the page spec in the same change.

## How to work
1. **Research before designing anything new.** Look at real products and design systems, send links to the best examples, and show 2–3 options (a clickable page or separate branches) before building.
2. **Ask before big or irreversible work.** For small, clear changes, just do them. "Research only" means no code changes. "Just make these changes" means no extra suggestions.
3. **One version per branch.** `main` holds approved work only. Name branches `design/<page>-<version>` or `fix/<thing>`. Every push gets a Vercel preview, and Kshitiz reviews from that link.
4. **Keep the look consistent.** Use the shadcn/ui components, Tailwind and the tokens in `app/globals.css`, Open Sans, and lucide icons. Don't add new colours, fonts or component libraries without asking.
5. **Check your own work.** Render at 1440, 1024 and 390 px wide and compare against the spec before saying it's done.

## Taste notes from Kshitiz
- Simple for learners: less text, plain words, one idea per line, about reading age 9.
- One date format: "12 Dec". Show status in words plus colour, never colour alone.
- No big stat or summary strips; they look gimmicky and AI-made.
- No "…" menus without a clear job. If a card has one action, make the whole card clickable.
- Prefer plain text links ("View all courses →") over boxed buttons for "view all".
- Headings name the card; no mood lines. Celebrate in the visual plus one line, never a pop-up.
- Text sizes: nothing below 11px. Titles must be clearly bigger than the line under them; he checks this in the inspector.
- Use only the type scale in `docs/design/README.md#type-scale` (same names as the Penpot text styles). Set text styles only in the "TYPE SCALE" section at the end of `app/globals.css`; never add `font-size`, `line-height`, `font-weight` or `letter-spacing` to other rules. Home is the reference page.

## Stack
Next.js 16, Tailwind 4, shadcn/ui, Open Sans, lucide-react, pnpm. Custom CSS lives in `app/globals.css`. Shared course data is in `lib/courses.ts`. Tailwind's preflight resets heading weights, so always set `font-weight` explicitly.
