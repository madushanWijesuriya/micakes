# Mi Cakes Website — PRD

## Purpose
A cake catalogue that builds trust and gets found on Google. Most orders today come from people who already know Mi Cakes; the site gives them a link to share and gives new customers a reason to message.

## Product decisions (owner)
- Catalogue only: browse cakes by category, then order on WhatsApp.
- **No prices anywhere.** Price is quoted per order on WhatsApp.
- CTA on every cake/category: "Order / Ask price on WhatsApp" with a pre-filled message naming the cake.
- Show ingredients on cakes (owner request). Format, allergen notes and the lists themselves come from the owner (task T05).
- SEO schema: `Bakery` (LocalBusiness) + image/gallery + reviews. No `Product` offers.

## User journey
Open link → browse cakes → tap WhatsApp CTA → chat. Max 3 clicks. Mobile-first (most visitors arrive from WhatsApp/Instagram on a phone).

## MVP pages
- Home
- One page per cake category (see Cake categories)
- Gallery
- About
- Contact (map, WhatsApp, hours)

## Non-goals
- Online payments
- Admin panel / CMS
- Showing prices

## Brand
- Logo (final, confirmed by owner): `assets/raw/logo/logo-main.png`, `assets/raw/logo/logo-long.png` (source + `Mi Cakes.ai` in `C:\Users\Dell\Pictures\MI cakes\Mi Cakes\Mi Cakes`)
- Photos: 61 order photos in `assets/raw/photos/` (`cake-01.jpeg`…`cake-61.jpeg`, from `Orders V2`, mostly 960×1280). Which ones go on the site is picked later per page.
- Tagline: "Bringing Your Imaginations to Life"
- Logo colours: `#7B449C` purple, `#9C60A8` mid purple, `#F6BAD8` pink, `#D6A8D0` lilac, `#F0E4F0` lavender
- Logo font looks like Raleway

## Business name
Mi Cakes

## City / delivery areas
- Based in: Nugegoda (area only; no street address on the site). Schema address: `PostalAddress` with `addressLocality` Nugegoda, `addressRegion` Western Province, `addressCountry` LK; `areaServed` Colombo District. Same text on every page (SEO #4).
- Delivers to: Colombo District
- Opening hours: not given yet (asked in T08)

## Cake categories
Owner asked Claude to propose these for now ("danata hithala danna"); owner can rename or add later.

| Category | URL | Main keyword | WhatsApp label (singular) |
|---|---|---|---|
| Birthday Cakes | `/cakes/birthday-cakes/` | birthday cake near me | birthday cake |
| Wedding & Anniversary Cakes | `/cakes/wedding-cakes/` | wedding cake | wedding or anniversary cake |
| Cupcakes | `/cakes/cupcakes/` | cup cakes, wedding cup cakes | cupcake order |
| Custom Design Cakes | `/cakes/custom-design-cakes/` | custom design cake | custom design cake |

All categories are listed at `/cakes/` (the "Cakes" nav link). T02: Wedding widened to Wedding & Anniversary (only 3 wedding photos); cakes and photos per category live in `src/data/cakes.ts`.

## Target keywords
Owner's list, as given:
- birthday cake near me
- cake near me
- cake sri lanka
- cake nugegoda
- cake maharagama
- cake delivery
- wedding cup cakes
- cup cakes
- wedding cake
- custom design cake
- homemade cake

Keyword per page (title + h1 use the main one; the rest go in description and body):
- Home: **cake nugegoda**; also cake near me, cake maharagama, cake delivery
- `/cakes/`: cake sri lanka
- Category pages: their main keyword (see Cake categories)
- Gallery: homemade cake
- About: homemade cake (secondary to Gallery)
- Contact: cake delivery; also cake maharagama

## WhatsApp number
0758573043. Links use `94758573043`; the site shows `+94 75 857 3043`.

## Reviews
None yet. Build a reviews section that stays hidden until the owner adds real reviews. No review schema without real reviews.

## Reference sites (liked / disliked)
- Liked: https://www.cakefactory.lk (owner: "hodai wage" — looks good; no specifics given)
- Disliked: none given

## Design direction (D2 pick)
- Owner picked **combo 04** (`mockups/combos/04.html`): deep plum theme (Young Serif headings + Raleway body, `#43215A` / `#7B449C` / `#F6BAD8`), photo-strip hero of real order photos, 3-step "How ordering works", category filter chips, swipe row of cakes on mobile, chat-bubble reviews. D3 turns this into `docs/DESIGN.md`.
