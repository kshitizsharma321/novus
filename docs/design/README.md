# Design docs

## Workflow
| Step | Where | What comes out |
| --- | --- | --- |
| Research and ideas | Claude chat (the EmpowerOne project) | Reference links and an options page |
| Decision | This folder: `<page>.md` | One spec that everyone reads |
| Build | This repo, on a new branch | A Vercel preview link |
| Review | The preview link | Fixes go back into the spec, then the code |

## Page specs
| Page | Spec | Status | Branch |
| --- | --- | --- | --- |
| Home | [home.md](home.md) | Approved (v5) | `v0/home-v5` |
| My courses | [my-courses.md](my-courses.md) | Approved (v3) | `v0/courses-v3` |
| Progress | not yet | Options being picked | not yet |
| Course page | not yet | Next after Progress | not yet |

## Developer handoff
- **Penpot file:** "EmpowerOne Learner App" on design.penpot.app (built 1 Dec 2026). Its pages:
  - **Cover:** status, ground rules, where things are, and what's not designed yet.
  - **Foundations:** library colours, text styles, layout table, icons.
  - **Components:** each component with its variants.
  - **Home:** 1440 / 1024 / 390, plus Goal met and New learner at 1440, plus numbered behaviour notes.
  - **My courses:** 1440 / 1024 / 390, the overdue pop-up open at each size, the exactly-1-overdue banner, plus numbered behaviour notes.
- Select any layer and open **Inspect** for sizes, spacing and CSS.
- When the code and Penpot differ, the spec in this folder decides.
- `assets/trophy-popup.png` is the soft-edged trophy used in the Penpot pop-up. The app uses `public/trophy-celebration.png`.
- `tools/penpot-helpers.js` holds Claude's helper code for editing the Penpot file through the Penpot MCP connector. Run it once each session; it also lists the gotchas found so far.

## Type scale
Decided 2 Dec 2026. Home is the reference page. These are the only text styles in the app. The same names are used for the Penpot text styles, and in `app/globals.css` (the "TYPE SCALE" section at the end, where every text element is mapped to one of them). Nothing is smaller than 11px. Line heights sit on a 4px step. The sizes can be nudged where one looks wrong in context, but most places follow the scale.

| Style | Size / line / weight | Use |
| --- | --- | --- |
| Display/Page title 28 | 28/36 bold, -0.8 | Page titles, overdue pop-up title |
| Display/Page title phone 24 | 24/32 bold, -0.5 | The same titles on phone (≤700px) |
| Heading/Highlight 22 | 22/28 bold, -0.3 | The one big line in a feature card: resume course title, goal message, live session title |
| Heading/Highlight phone 20 | 20/28 bold, -0.3 | The same on phone |
| Heading/Card 18 | 18/26 semibold, -0.2 | Card and section titles, including Assigned courses |
| Number/28 Bold | 28/36 bold | Learning total, ring number |
| Body/14 Bold | 14/20 bold | Course names everywhere, bold part of banners |
| Body/14 SemiBold | 14/20 semibold | People's names |
| Body/14 Regular | 14/20 | Sentences |
| Button/13 Bold | 13/20 bold | Every button label |
| Body/13 SemiBold | 13/20 semibold | Text links, status chips, dropdown values, count badge |
| Body/13 Regular | 13/20 | Input placeholders |
| Caption/12 Bold | 12/16 bold | Initials, letter marks, bold numbers inside small lines |
| Caption/12 SemiBold | 12/16 semibold | Pills, dates, chips, duration badge |
| Caption/12 Regular | 12/16 | The line under a title, meta text, chart labels, footer |
| Label/11 Eyebrow | 11/16 bold, 1px spacing, capitals | Small capitals labels |
| Art/Letters 52 and Art/Letters large 64 | decorative | Course art letters |

## Screen sizes
- **Desktop 1440:** navy sidebar 76px wide; page padding 60px; content width 1244px.
- **Tablet 1024:** sidebar 76px; page padding 30px.
- **Phone 390:** no sidebar (it opens from the menu button); top bar 58px; page padding 16px.
