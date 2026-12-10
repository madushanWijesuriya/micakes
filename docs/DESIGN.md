# Design System

Source: D2 pick **combo 04** (`mockups/combos/04.html`), deep plum theme, confirmed by the owner at D3 (colours may be tuned later). Every UI task follows this file; the reviewer flags any deviation as `DESIGN`. Change this file only with owner approval.

## Colours

Only these colours. Token names are the Tailwind names T00 must create (`theme.extend.colors`).

| Token | Hex | Use |
|---|---|---|
| `plum` | `#43215A` | Headings on light, dark sections (hero, footer), button hover, active chip |
| `purple` | `#7B449C` | Primary button, links, focus ring on light |
| `purple-mid` | `#9C60A8` | Decoration only (icons, rules). Never body text (4.5:1 on white, too tight) |
| `pink` | `#F6BAD8` | Button on dark sections, accents |
| `lilac` | `#D6A8D0` | Borders (chips, review bubbles). Never text (2:1) |
| `lavender` | `#F0E4F0` | Alternate section background |
| `ink` | `#2A1533` | Body text on light |
| `on-dark` | `#EEDCF3` | Body text on `plum` |
| `white` | `#FFFFFF` | Page background, card background, headings on `plum` |

Checked text pairs (WCAG AA needs 4.5:1):

| Text on background | Ratio |
|---|---|
| `ink` on `white` / `lavender` | 16.8 / 13.6 |
| `plum` on `white` / `lavender` | 13.1 / 10.6 |
| `white` on `purple` (primary button) | 6.7 |
| `purple` on `white` / `lavender` | 6.7 / 5.4 |
| `on-dark` / `white` on `plum` | 10.1 / 13.1 |
| `plum` on `pink` (button on dark) | 8.1 |

Section rhythm (top to bottom on a page): `plum` hero, then alternate `lavender` and `white`; `plum` only for the hero and the footer. Never two sections of the same colour next to each other.

## Typography

- **Headings:** Young Serif, weight 400 only (the font has one weight). `h1`, `h2`, category tile labels.
- **Body / UI:** Raleway 400, 600, 700. Matches the logo lettering. No other weights (no 300, no 900).
- Self-host both with `@fontsource` (no Google Fonts request), `font-display: swap`, preload only the Young Serif file and Raleway 400.
- Fallbacks: `"Young Serif", Georgia, serif` / `Raleway, system-ui, sans-serif`.

| Role | Size | Line height | Notes |
|---|---|---|---|
| `h1` | `clamp(2.3rem, 6vw, 4.2rem)` | 1.1 | Max width 14ch. One per page |
| `h2` | `clamp(1.7rem, 4vw, 2.5rem)` | 1.1 | Margin below 1.5rem |
| Lede / hero text | 1.125rem | 1.6 | Max width 46ch |
| Body | 1.0625rem (17px) | 1.6 | Max width 60–65ch |
| Card title | 1rem, Raleway 700 | 1.4 | |
| Small / meta | 0.875rem | 1.5 | Never below 0.8125rem |

Headings are `plum` on light, `white` on `plum`. Sentence case everywhere ("How ordering works", not "How Ordering Works").

## Spacing

Base unit 4px (Tailwind default scale). Layout spacing (section padding, gaps, margins) uses only these steps; component-internal sizes written in the Components section (button and chip padding, hero strip gap and offset) are the named exceptions:

| Token | Value | Use |
|---|---|---|
| `1` | 0.25rem | Icon gaps |
| `2` | 0.5rem | Inside chips, button icon gap |
| `4` | 1rem | Grid gaps, card padding, page side gutter on mobile |
| `6` | 1.5rem | Gap between cards on desktop, h2 bottom margin |
| `8` | 2rem | Between section intro and content |
| `16` | 4rem | Section vertical padding (`py-16`). Exception: the hero has no top padding (photo strip sits right under the header) and `3rem` bottom |

- Content width: `min(1120px, 100% - 2rem)`, centred.
- Radius: cards / tiles `8px`; buttons `6px`; chips and pills fully round; chat bubbles `16px` with the tail corner at `4px`.
- Shadows: none on cards. One soft shadow only on review bubbles: `0 6px 16px -10px rgba(123,68,156,.5)`.

## Components

**WhatsApp button** (the only CTA style)
- Label always exactly "Order / Ask price on WhatsApp", with the WhatsApp glyph (20px, `aria-hidden`) before it.
- Link `https://wa.me/<number>?text=<message>`. Per cake: `Hi Mi Cakes, I'd like to order / ask the price of: <cake name>`. Per category: `Hi Mi Cakes, I'd like to order / ask the price of a <label>`, where `<label>` is the category's singular WhatsApp label in the PRD ("birthday cake", "cupcake order"). General: `Hi Mi Cakes, I'd like to order a cake.`
- `<number>` in international format, digits only (no `+`, spaces or dashes). `<message>` passed through `encodeURIComponent`. Build every link with one shared helper, never by hand.
- Primary (light sections): `purple` bg, `white` text, hover `plum`. On dark sections (hero, footer): `pink` bg, `plum` text.
- Raleway 700, padding `0.85rem 1.3rem` (card size `0.65rem 1rem`), min height 44px.
- No price, ever, on or near it.
- Floating copy (owner-approved in the T01 task list): the primary button, fixed `1rem` from the bottom-right on every page. The footer gets extra bottom padding (`6rem`) so the floating button never covers its text.

**Header**
- `white`, logo `logo-long` at 42px height left, nav right (Cakes, Gallery, About, Contact), Raleway 700, `ink`.
- Under 700px: nav hidden behind a menu button; logo stays.

**Hero (photo strip)**
- `plum` section, `h1` in `white`, text in `on-dark`. Top row of 5 real order photos at 3:4, 6px gaps. From 800px up, every even photo is offset down 2.5rem; under 800px no offset (keeps the CTA above the fold).
- Mobile: strip scrolls sideways (scroll-snap, each photo 42vw). Desktop ≥800px: 5 equal columns, no scroll.
- Below: `h1`, one short paragraph, one WhatsApp button (on-dark variant: `pink` bg, `plum` text).

**How ordering works**
- `lavender` section, `ol` of 3 steps. Number in a 2.4rem circle, `white` fill, 2px `plum` border, number in `plum` Raleway 700. Step title Raleway 700 1.125rem, `ink`.
- Fixed copy: Pick a cake → Message us on WhatsApp → Get your price.
- 1 column on mobile, 3 columns ≥760px.

**Category chips**
- Row of pill links above a cake list. `white` bg, 2px `lilac` border, `ink` text, Raleway 700.
- Current chip: `plum` bg and border, `white` text, `aria-current="page"` (or `"true"` for in-page filters).
- Padding `0.45rem 1rem` (named exception to the spacing steps), min 44px tap height, gap 0.6rem between chips.
- Wrap onto more lines; never scroll sideways.

**Cake card**
- `white` card, 8px radius, photo 3:4 on top, cake name (Raleway 700), WhatsApp button (card size) below.
- No price, no "from", no size table.
- Home "Recently made": swipe row on mobile (each card 78% wide, scroll-snap); 4-column grid ≥760px.
- Category pages: grid `repeat(auto-fill, minmax(240px, 1fr))`, gap 1.5rem.

**Review bubble**
- `lavender` section. Each review is a chat bubble: `white` bg, 1px `lilac` border, 16px radius with bottom-left 4px, soft shadow, max width 520px.
- Review text in `ink`, 1.0625rem, padding `1rem 1.2rem`; customer name in Raleway 700 `ink` below. Real reviews only, from the owner.

**Category tile**
- Link card, 8px radius, photo 3:4, category name over the bottom of the photo: Young Serif `clamp(1.1rem, 4.6vw, 1.35rem)` (1.35rem from ~470px up; smaller on phones so "Anniversary" fits a 2-column tile), `white`.
- The label sits on a gradient scrim `linear-gradient(transparent, rgba(42,21,51,.75) 40%, rgba(42,21,51,.95))` with `3.5rem` top padding, so white text always has contrast whatever the photo.
- 2 columns on mobile, 4 columns ≥800px, gap 1rem.

**Footer**
- `plum` bg, `on-dark` text. Business name · city / delivery areas · hours, plus the on-dark WhatsApp button.

**Focus**
- Every interactive element: `3px solid` outline, offset 3px. `purple` on light, `white` on `plum`.

## Image ratios

Source photos are 960×1280 (3:4). Keep 3:4 by default so nothing gets cropped badly.

| Place | Ratio | `object-fit` |
|---|---|---|
| Hero strip photo | 3:4 | cover |
| Cake card | 3:4 | cover |
| Category tile | 3:4 | cover |
| Gallery | 3:4 | cover |
| Open Graph image | 1.91:1 (1200×630) | built per page |
| Logo | as supplied | contain |

- Always Astro `<Image>`, WebP/AVIF, width and height set (SEO #11). Hero images `loading="eager"` and `fetchpriority="high"` on the first two only; everything else lazy.
- Every image, hero strip included, has alt text describing the cake ("Two-tier white cake with red and white roses") (SEO #3). No empty alt on cake photos.
- Rename photos to keyword-based names before use (`two-tier-rose-cake.jpeg`, not `cake-12.jpeg`) (SEO #3). Keyword wording comes from the owner's target keywords.

## Mobile rules

- Design at 360px first, then scale up. Breakpoints: 700px (header nav), 760px (steps, cake grid), 800px (hero strip, category tiles).
- Side gutter 1rem. No horizontal page scroll, ever; only the hero strip and the "Recently made" row scroll sideways, and both use scroll-snap.
- Tap targets at least 44×44px; at least 8px between adjacent targets.
- The first WhatsApp button must be visible without scrolling on a 360×740 screen.
- Body text never under 1rem on mobile. Only small/meta text (captions, footer details) may go down to 0.875rem.
- Animations: none required. Any motion must stop under `prefers-reduced-motion: reduce`.
