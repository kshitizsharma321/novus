# My courses (v3, approved 1 Dec 2026; updated 2 Dec)

Text sizes follow the type scale in [README.md](README.md#type-scale).

## Overdue banner (top of the page, only when something is overdue)
- **Look:** a slim red banner, background #FFF6F5, border #F1D0CE, radius 12. Text: "**3 courses** are overdue. Finish them first."
- **2 or more overdue:** the button "View overdue courses →" opens the overdue pop-up. It does not filter the grid.
- **Exactly 1 overdue:** the button says "Continue" and opens that course directly.
- **Phone:** the button goes full width under the text.

## Heading and toolbar
- **Heading:** "All courses" (Page title 28; 24 on phone) with a count badge ("12"). No other counts on the page.
- **Status chips on one line:** All / In progress / Not started / Completed. 36px tall, no counts. The selected chip is filled navy #022670 with white text; the others are white with a #D5DEEA border.
- **Right side of the toolbar:** search (220px wide), "Area: All areas", and "Sort: Due date / Recently watched". There is no grid/list switch.
- **Area list:** All areas, Safety, Quality, Manufacturing, Best practices, Management. It's one flat list; Best practices and Management are for everyone.
- **Tablet:** chips on the first line, search and dropdowns on the second.
- **Phone:** chips scroll sideways. Below them: search plus an "Area and sort" button.

## Course grid
- Grid only: 4 columns on desktop, 3 on tablet, a single list on phone. On phone the art is 104px wide and shows only the centred course letters; the area is in the card body.
- The grid always shows all courses sorted by due date, with overdue courses first. The banner never filters it.
- **Card, top to bottom:**
  - art (132px)
  - area
  - title (Body/14 Bold, 2 lines reserved so rows line up)
  - progress bar, always shown: empty when not started, full when completed
  - status pill and due date
  - divider
  - one action
- **Status pills:**
  - In progress: #EDF3FF background, #325F9E text
  - Not started: #F1EEFB background, #5D4FA3 text
  - Completed: #EAF4EE background, #31704D text
  - Padding 2px 8px. Text Caption/12 SemiBold.
- **Due date:** "Due 3 Dec", or a red "Overdue". No time and no "due in x days". Completed courses show no date.
- **Action:** Continue (in progress), Start course (not started), Review (completed). The action sits at the same height on every card.
- Assessment ready and Retake needed show as "In progress".

## Overdue pop-up
- **Size and look:** 680px wide, radius 22. Background gradient #F4F8FF → #E9F1FD → #EEF3FB. Shadow 0 28px 70px #0B1B38 at 25%.
- **Heading:** "You're falling behind!" (Page title 28, #0B1B38). The line under it is Body/14: "3 courses are overdue. Click on a course to continue your learning journey." Same sizes as Home's greeting.
- **Trophy:** `public/trophy-celebration.png`, 227px wide, top right.
- **Rows** sit in a white list (radius 16):
  - a 40px letter mark in the course colour
  - the title (Body/14 Bold)
  - "Safety • 5 videos left" (Caption/12; the dot in this pop-up stays "•"; the wording is shared with Home via `courseProgressLine`)
  - a red pill with a clock, "Due 20 Nov" (Caption/12 SemiBold)
  - a blue button "Continue →" or "Start course →" (38px tall, 136px wide on every row so the date pills line up, Button/13 Bold) that opens the course
- No footer.
- **Closing:** the ×, Esc, or a click outside.
- **Phone:** it becomes a bottom sheet with a drag handle. The heading is Page title phone 24 and the line under it Body/14. In each row, the due pill and button share the second line.

## Not designed yet (ask before building)
- What shows when a search finds nothing.
- The "Area and sort" sheet on phone.
