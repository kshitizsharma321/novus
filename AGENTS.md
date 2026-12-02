# Project guidance

- EmpowerOne is a learning dashboard prototype built with Next.js App Router, React, and pnpm.
- Start each major change on a new branch based on the latest requested work; do not push directly to `main` unless explicitly requested.
- Preserve the existing dashboard design and responsive behavior when making focused changes.
- The home dashboard uses preview states and sample course data in `lib/courses.ts`; it is not yet connected to a live learning data source.
- Run the development server with `pnpm run dev` and check TypeScript with `pnpm exec tsc --noEmit`.
