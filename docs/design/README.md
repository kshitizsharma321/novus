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
- A Penpot file ("EmpowerOne Learner App" on design.penpot.app) shows the colours, text styles, components and screens at 1440, 1024 and 390. Use its Inspect panel for sizes, spacing and CSS.
- When the code and Penpot differ, the spec in this folder decides.

## Screen sizes
- **Desktop 1440:** navy sidebar 76px wide; page padding 60px; content width 1244px.
- **Tablet 1024:** sidebar 76px; page padding 30px.
- **Phone 390:** no sidebar (it opens from the menu button); top bar 58px; page padding 16px.
