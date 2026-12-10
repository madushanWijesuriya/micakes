# Task Queue

Format: `- [ ] <ID> <title> — acceptance: <criteria>`. `/next-task` takes the first unchecked line. **(owner input)** = Claude asks the owner and stops until answered.

- [x] D1 Collect inputs (owner input) — acceptance: logo + 10–15 photos in `assets/raw/`, 2–3 reference sites noted in PRD, brand colours extracted into PRD
- [x] D2 2–3 throwaway homepage mockups via `frontend-design` in `mockups/` (owner input) — acceptance: owner picks or mixes one
- [ ] D3 Lock design — acceptance: `docs/DESIGN.md` filled (colours, fonts, spacing, components, image ratios, mobile rules), owner approves
- [ ] D4 Confirm reviewer enforces DESIGN.md — acceptance: reviewer run on a sample diff cites DESIGN.md
- [ ] T00 Scaffold Astro + Tailwind (DESIGN tokens) + QA — acceptance: `qa:fast` = astro check + ESLint + Vitest + SEO tests (incl. no-price test); `qa:full` = Playwright smoke + Lighthouse CI at thresholds; GitHub Actions runs `qa:full` on push
- [ ] P0 Fill PRD owner sections and split pages into T01… (owner input) — acceptance: owner approves page task list
