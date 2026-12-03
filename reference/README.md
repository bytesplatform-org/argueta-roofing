# Argueta Roofing: current site reference

Captured 2026-12-03 from https://argueta-roofing.com/ to use as the source for the redesign.

## What's in this folder

| Path | Contents |
|---|---|
| `screenshots/desktop/*--hero.png` | First screen at 1440×900, popups removed |
| `screenshots/desktop/*--full.png` | Full-page captures at 1440 wide |
| `screenshots/mobile/*` | Same pages at 390×844 @2x |
| `screenshots/popup-free-estimate.png` | The free-estimate modal that opens on load |
| `pages/*.json` | All 30 pages: title, meta, JSON-LD, text blocks in order, image list, fonts and colors in use |
| `assets/logo.png` | Logo, 1039×240 transparent PNG |
| `assets/og-image.png` | Social share image, 1200×630 |
| `assets/photos/*.jpg` | All 24 real job-site photos (1024px max, originals are phone shots) |
| `assets/contact-sheet.png` | All photos on one sheet with filenames |

Screenshot pages: home, about, services, the three service pages, gallery, blog, locations, hartford-ct.
Some full-page captures on inner pages still show the popup at the top, because it opens on a timer.

## Business facts (use exactly, invent nothing)

- **Name:** Argueta Roofing. Founder Ivis Javier Argueta Samayoa
- **Base:** East Hartford, CT. Travels up to 4 hours: all of CT, MA, RI, eastern NY
- **Phone:** (470) 624-1232 · **Email:** arguetaivis3@gmail.com
- **Hours:** Mon–Sat 7 AM – 7 PM, Sunday closed
- **Languages:** English and Spanish ("Hablamos Español"), site has an EN/ES toggle (Google Translate)
- **Claims on site:** free written estimates, licensed and insured, no obligation
- **Focus:** commercial flat and low-slope roofs. TPO, EPDM, PVC single-ply
- **Stats used on site:** 3 core services · 6 days a week · 17 areas served · 4 hr travel radius · 7–7 hours · EN/ES crew

### Services (`/services/...`)
1. **Roofing / Techos** (`roofing`): replacement, installation, repair of TPO/EPDM/PVC; tear-offs with deck repair; insulation and tapered drainage; flashings, curbs, rooftop-unit details; drains, scuppers, walkway pads; leak repairs and inspections with photo reports
2. **Demolition / Demolición** (`demolition`): roof tear-offs to the deck, interior demolition and gut-outs, selective demolition, dumpsters and haul-away, protection of RTUs and drains, coordinated with roofing
3. **Asbestos Removal / Remoción de Asbesto** (`asbestos-removal`): testing coordination, removal of asbestos roofing/flooring/siding/insulation, containment, wet removal, state and federal disposal, coordinated with demo and roof replacement

Each service has its own 4-step process (e.g. Roofing: Roof Inspection → Written Estimate → Tear-Off & Install → Final Walkthrough).

### Locations (17, `/locations/<slug>`)
- **Home base:** East Hartford, CT
- **Greater Hartford:** Hartford, Manchester, Glastonbury, West Hartford, Windsor
- **Across Connecticut:** New Haven, New Britain, Waterbury, Middletown, Norwich, Bridgeport
- **New England & New York:** Springfield MA, Worcester MA, Providence RI, Boston MA, Albany NY

Each location page has unique local copy (e.g. Hartford: older brick buildings, layered roofs, tight city sites).

### Blog (4 posts, `/blog/<slug>`)
- `tpo-epdm-pvc-flat-roof-guide`: TPO, EPDM, or PVC: Choosing a Flat Roof System in New England
- `repair-or-replace-flat-roof`: Repair or Replace? Five Signs Your Flat Roof Is Done
- `asbestos-before-renovation-demolition`: Asbestos and Your Building: What to Know Before Renovation or Demolition
- `rooftop-units-flat-roof-leaks`: Why Most Flat Roof Leaks Start Around Rooftop Units

Full text of every page is in `pages/*.json` under `blocks`.

## Home page, section by section

1. **Top bar** (navy): email, hours, EN/ES toggle, "Hablamos Español", phone
2. **Nav** (white): logo · Home, Services ▾, Locations ▾, Gallery, Blog, About · red "Get Free Estimate"
3. **Hero** (dark navy over a dimmed job-site photo): eyebrow "East Hartford roofing & demolition crew", H1 "Commercial roofs built to *hold* for decades" (italic red serif on "hold"), paragraph, Get Free Estimate + phone button, three trust ticks, stats row (3 / 6 / 4 hr). Right: embedded GHL estimate form
4. **Marquee strip:** Full tear-offs · Demolition · Asbestos removal · Free written estimates · Hablamos español · Connecticut
5. **What we do:** "Three services, one *accountable* crew", 3 photo cards 01–03
6. **Stats band** (navy): 3 core services · 6 days a week · 17 areas served · 4 hr travel radius
7. **Why Argueta:** "Built on the *roof.* Run like a business." + six numbered habits (tear-off to final seam, written scope and price, safety, EN/ES, we travel, walkthrough) and a crew photo
8. **How it works:** "From roof walk to final *walkthrough*", 4 steps on a line
9. **Recent work:** "Straight from our *job sites*", draggable carousel of 10 photos, View Full Gallery
10. **Our promise** (navy over photo): "We stand behind every seam we weld." + rotating "East Hartford CT · Done right · Argueta Roofing" seal + 4 glass tiles
11. **Reviews:** "What our *clients* say": third-party widget, rendered empty in the capture
12. **CTA:** "Let's look at *your roof*" + phone + three ticks
13. **Areas we serve:** OpenStreetMap with pins, card listing areas by region
14. **FAQ:** 7 questions (incl. "¿Hablan español?"), full answers in `pages/home.json` → `ld`
15. **Red CTA band:** "Need a Roof Inspected or Replaced?"
16. **Footer** (navy): logo, blurb, quick links, contact, hours, Licensed & Insured

## Brand and current styling

- **Logo:** navy wordmark "ARGUETA", red letterspaced "ROOFING", red and navy chevron roof mark. Real brand, keep it
- **Colors in use:** navy `#0F1C2E` (text) / `#0A2C5C` / `#051733` (bands), red `#D01B27` (accent, CTAs), sky blue `#64B7F7` (secondary accent on dark), slate `#576375` (body), off-white `#F9FAFB`
- **Type:** Inter (UI and body), Poppins 600–700 (some headings), an italic serif for the accent word in each headline
- **Photos:** 24 real phone photos: white TPO fields with yellow safety flags, crews in hi-vis, torn-off decks, asbestos debris, RTU curbs, a red building at dusk (used as the hero background, `189591`). Max 1024px, so they need careful treatment at full-bleed sizes

## Third-party integrations to keep

- **Estimate form:** GoHighLevel / LeadConnector form embed, `link.systemic-digital.net/widget/form/pieFYef9Pi57otXxeymn` (+ `form_embed.js`). Fields: name, phone, message, terms/SMS consent checkbox, captcha, Send
- **Chat widget:** LeadConnector chat (`widgets.leadconnectorhq.com/loader.js`)
- **Reviews:** ReputationHub widget `reputationhub.site/reputation/widgets/review_widget/fbDzdJkOC2bww3C9qafR?widgetId=6acf80ba0ef7436af27b8d57`
- **Translation:** Google Translate for the EN/ES toggle
- **Images** are served from a Supabase storage bucket; copies are in `assets/photos`
- **SEO:** LocalBusiness and FAQPage JSON-LD, OG and Twitter tags (in `pages/home.json`)

## Audit (unslop signs)

The site is already well above template quality: real photos, specific copy, a clear structure. These are the signs left.

- **Uppercase tracked eyebrows everywhere:** "HOW IT WORKS", "RECENT WORK", "WHY ARGUETA", stat labels, CTA ticks
- **Same headline trick in every section:** sans heading with one italic red serif word (hold, accountable, roof, walkthrough, job sites, clients, your roof, serve, questions)
- **Too many CTAs:** "Get Free Estimate" appears 8+ times on home, plus a modal on load, a chat teaser and a red band. They compete with each other
- **Stats repeated three times:** hero, navy band and Why Argueta all show 3 / 6 / …
- **Decoration:** pink and blue radial washes behind sections, a giant outlined "ARGUETA STANDARD" watermark, a glass tile grid, sparkle icon in the "Why Argueta" eyebrow and modal pill, faded giant 01–04 numerals
- **Three type voices:** Inter, Poppins and an italic serif
- **Service page filler:** "A premium take on roofing / techos", the "good fit for homeowners…" paragraph and the "Polished Finish / Built to Last" blocks are generic and identical across all three services, and say "homeowners" on a commercial site
- **Empty reviews block** when the widget is slow or blocked
- **Hero form:** a white form inside a dark hero makes the first screen two competing halves

## Ideas noted for the redesign (not decided)

- The world is the roof itself: white TPO membrane, welded seams, yellow safety flags, gravel ballast, RTU curbs, New England sky. That gives material for shaders (heat-welded seam lines, membrane sheen, flag motion) that belong to this business
- The real photos are the strongest asset. Reveal and transition them with shaders instead of decorating around them
- The 4-hour travel radius from East Hartford, with 17 pins, is a natural interactive map moment
- The tear-off → new roof story (old deck → clean membrane) suits a scroll-driven before/after transition
