# Home (v5, approved 1 Dec 2026)

## Page top
- **Date line:** "MONDAY, 30 NOVEMBER 2026". No designation, no "Browse departments" button.
- **Greeting:** "Good morning, Riya." For a new learner: "Welcome, Riya."
- **Line under the greeting** (only these three):
  - New learner: "Your first course is ready when you are."
  - Weekly goal met: "You reached this week's goal. Well done."
  - Everything else: "A few minutes of learning today keeps you on track."

## Resume card
- Eyebrow "PICK UP WHERE YOU LEFT OFF", "7 min left", the area (SAFETY), course title, and "Video 5 of 6 · Verifying zero energy".
- Course progress bar with % and a "Resume video" button.
- New learner: body text "Start with a short first video."

## This week's goal
- Title "This week's goal", sub "45 minutes a week · starts again every Monday".
- Ring + one message: "13 min to go" / "You've learned 32 of 45 minutes this week."
- Footer: "4 videos watched this week".
- **Goal met:**
  - Ring full green #2F8F5B; inside of the ring #F1F8F3.
  - Green tick on a circle of exactly #F1F8F3, so only the tick shows.
  - Text "Goal reached / You learned 52 minutes this week. Well done."
- **New learner:** "Start your week" / "Watch any video to start counting your 45 minutes." / "Every video you watch counts toward this goal."
- Learners can't change the goal; the company sets it.

## Deadlines
- Title only: no menu, no eyebrow.
- Shows the 3 unfinished courses with the soonest due dates, from `lib/courses.ts`.
- Dates as "12 Dec" only. Overdue: red date chip plus "Overdue · 5 videos left". Other rows: "Safety · 1 video left", "Safety · Assessment retake".
- Course names 14px / 20px; the line under them 12px.
- New learner: "No deadlines yet / Due dates for your courses will show here."

## Live session
- Dark card #022670, same height as Deadlines.
- Content: "LIVE DOUBT SESSION", "Thu 10 Dec", "Ask an expert: Cutting changeover time", Suresh Iyer · Manufacturing improvement lead, 4:00 PM · 60 min, "View session".
- New learner: "Ask your questions live." / "Doubt sessions for your courses will show up here." / "Explore courses".

## Learning progress
- Subtitle "Your total learning time"; the total plus an orange "+32 min this week" pill.
- "Last 12 weeks" dropdown.
- Line chart, orange #D97706; this week is a dashed line ending in a hollow dot.
- Tooltip: "45 min that week" / "32 min this week".

## Assigned courses
- Title "Assigned courses" and a plain "View all courses →" link.
- One row of cards: 4 on desktop, 3 at ≤1199px, 2 at ≤900px, a swipe row on phone.
- Each card is one link: art (150px tall, 128px on phone), area, and title.
- Duration badge at the bottom right of the art ("38 min", black 80%, white 12px semibold).
- Order: unfinished courses, soonest due first.

## Footer
"Learning that fits the shift." · "Need a hand? Contact learning support"

## Open questions (not decided)
1. The chart plots a running total, but the tooltip shows weekly minutes. Weekly bars against a 45-minute goal line may fit better.
2. The chart is very small at 390px.
