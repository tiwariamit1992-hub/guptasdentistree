# Approved Changes Regression Report — Gupta's Dentistree
**Date:** 28 December 2026 | **Tested Target:** Local workspace working tree (`approved-owner-decisions` state, **46 HTML pages**)  
**Status:** **FIXED AND VERIFIED LOCALLY** — *NOT merged to `main`, NOT merged to PRs `#1–#3`, NOT deployed.*

---

## Automated Regression Matrix (All 46 HTML Pages)

| Check | Result | Status |
|---|---:|---|
| Total HTML pages scanned | **`46`** *(45 prior + `services/teeth-whitening/`)* | Pass |
| Old palette hexes in `styles.css`, `inner.css`, `master.css` | **`0`** | Pass |
| Old `<meta name="theme-color" content="#0F4C4C">` remaining | **`0`** | Pass |
| `our-treatments/index.html` treatment cards | **`13`** | Pass |
| `sitemap.xml` valid canonical URLs | **`31`** | Pass |
| Inner header dropdowns missing `Teeth Whitening` | **`0`** | Pass |
| Treatment sidebars missing `Teeth Whitening` (`is-current` active on its own page) | **`0`** | Pass |
| `index.html` dropdown / JSON-LD / count synced to `13` (`0` residual `12 Treatments`) | **`True / 0`** | Pass |
| Broken local `href` / `src` / `data-lightbox` references | **`0`** | Pass |
| UTF-8 mojibake files | **`0`** | Pass |
| Skipped heading transitions (WCAG 2.2 AA) | **`0`** | Pass |
| Pages with `<h1>` != `1` or `canonical` != `1` | **`0 / 0`** | Pass |
| `i0.wp.com` / `uditarenatraining-hue` / `tiwariamit1992-hub.github.io` refs | **`0 / 0 / 0`** | Pass |
| Generic anchors (`Learn More`, `Click Here`, `Read More`, `Visit Page`) | **`0`** | Pass |
| `<img>` missing `alt` | **`0`** | Pass |
| Real `<img>` missing explicit `width`/`height` *(excl. 2 empty JS lightbox tags)* | **`0`** | Pass |
| Valid JSON-LD blocks (`application/ld+json`) | **`85 / 85`** (`0` invalid) | Pass |
| Total `noindex, follow` legacy pages *(all 4 priority rewrites preserved!)* | **`14`** | Pass |
| Demo branding (`Dentistry of Miami`/`Oral-B`/`Solorzano`/`Furshmann`) in 4 rewritten drafts | **`0`** | Pass |
| Authentic quoted review (`"Dr. Nitika Gupta"`) preserved on `/reviews/` | **`True`** | Pass |
| Contact & Appointment forms untouched (no backend assumed/added) | **`True`** | Pass |

---

## Checks NOT Executed Offline (Require Live / Browser Environment)
- **Live PageSpeed Insights / Lighthouse / CrUX** — requires deployed `https://guptasdentistree.com/`.
- **Live Google Rich Results Test / Schema.org Validator** — requires public URLs.
- **Headless mobile `390×844` visual screenshots** — failed silently (`0` bytes) earlier in sandbox; visually verify on staging preview before cutover.
- **Server-side `301 /blog/ → /blogs/` & form SMTP delivery** — require confirmed production host.

## Remaining Non-Code Dependencies
- **PENDING OWNER DECISION:** Form backend option (`FORM_BACKEND_OPTIONS_COMPARISON.md`), address/`HIG Flats`, timings, MGUMST title, RSDC numbers, Dr. Nikita's experience, GBP rating/count, AI crawler policy, permanent Facebook/LinkedIn/YouTube URLs, logo kerning, unused-asset deletion, NHS/ADA citations, and pediatric scope for Wave 3 article #9.
- **BLOCKED BY TECHNICAL DEPENDENCY:** `cwebp` / Squoosh compression of 5 existing heavy `.webp` files (`354.8–781.9 KB`) and production hosting cutover.
