# Task Queue

Format: `- [ ] <ID> <title> — acceptance: <criteria>`. `/next-task` takes the first unchecked line. **(owner input)** = Claude asks the owner and stops until answered.

- [x] D1 Collect inputs (owner input) — acceptance: logo + 10–15 photos in `assets/raw/`, 2–3 reference sites noted in PRD, brand colours extracted into PRD
- [x] D2 2–3 throwaway homepage mockups via `frontend-design` in `mockups/` (owner input) — acceptance: owner picks or mixes one
- [x] D3 Lock design — acceptance: `docs/DESIGN.md` filled (colours, fonts, spacing, components, image ratios, mobile rules), owner approves
- [x] D4 Confirm reviewer enforces DESIGN.md — acceptance: reviewer run on a sample diff cites DESIGN.md
- [x] T00 Scaffold Astro + Tailwind (DESIGN tokens) + QA — acceptance: `qa:fast` = astro check + ESLint + Vitest + SEO tests (incl. no-price test); `qa:full` = Playwright smoke + Lighthouse CI at thresholds; GitHub Actions runs `qa:full` on push
- [x] P0 Fill PRD owner sections and split pages into T01… (owner input) — acceptance: owner approves page task list
- [x] T01 Business data + site shell — acceptance: `business.ts` filled from PRD (WhatsApp, phone, Nugegoda address as PRD schema address, `areaServed` Colombo District); header nav + plum footer with NAP on every page (footer leaves hours out until T08); `Bakery` JSON-LD from `business.ts` (SEO #4); floating WhatsApp button; nav links only to pages that exist; qa:fast green
- [x] T02 Cake data + photos (owner input: confirm or rename the 4 proposed categories; approve which photos go in which category) — acceptance: `src/data/cakes.ts` (name, category, image, alt; no price field); chosen photos copied to `src/assets/cakes/` with keyword file names (SEO #3); unit test checks every cake has a valid category, keyword file name and alt text
- [x] T03 Cake pages: `/cakes/` index + 4 category pages — acceptance: `/cakes/` lists categories with the DESIGN.md category tile; one template for the PRD category URLs; cake grid per DESIGN.md; every cake card has "Order / Ask price on WhatsApp" with a pre-filled message naming the cake; category CTA uses the PRD singular label; `BreadcrumbList` JSON-LD (SEO #5); title/h1 use the PRD keyword per page; SEO #1–7, #10, #11; qa:fast green
- [x] T04 Home page — acceptance: DESIGN.md combo 04 layout (photo-strip hero, category chips linking to T03 pages, "How ordering works" 3 steps, "Recently made" swipe row, hidden reviews slot, WhatsApp CTA); title + h1 use the Home main keyword from PRD; SEO #1–7, #10, #11; qa:fast green
- [ ] T05 Ingredients on cakes (owner input: ingredient lists, allergen notes, per cake or per category) — acceptance: ingredients shown exactly as the owner gave them; unit test that every cake with ingredients renders them; qa:fast green
- [ ] T06 Gallery page — acceptance: `/gallery/` grid of the chosen photos via Astro `<Image>`, `ImageGallery` JSON-LD, breadcrumb; PRD keyword; SEO #1–7, #10, #11; qa:fast green
- [ ] T07 About page (owner input: short Mi Cakes story, optional owner photo) — acceptance: `/about/` uses the owner's text unchanged; breadcrumb; PRD keyword; SEO #1–7, #10, #11; qa:fast green
- [ ] T08 Contact page (owner input: opening hours) — acceptance: `/contact/` shows WhatsApp CTA, phone, "Nugegoda — delivering across Colombo District", hours (also added to footer + `openingHours` schema), Nugegoda map as a static image or click-to-load (no iframe on page load, SEO #12); NAP matches `business.ts`; PRD keyword; SEO #1–7, #10, #11; qa:fast green
- [ ] T09 Reviews (owner input: real reviews with name + text) — acceptance: home reviews section turns on with the owner's reviews; `Review` JSON-LD only for those; qa:fast green
- [ ] T10 Launch SEO pass (owner input: domain) — acceptance: `site` set to the real domain, canonical + OG image on every page, 404 page, sitemap/robots current, no broken links; owner/CI confirms qa:full green
