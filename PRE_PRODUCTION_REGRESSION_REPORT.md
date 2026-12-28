# Pre-Production Regression Report — Gupta's Dentistree
**Date:** 28 December 2026 | **Tested Target:** Local workspace working tree (post-correction pass)  
**Environment Notice:** Local static verification only — **NOT** live production (`guptasdentistree.com`), **NOT** merged to `main`, **NOT** deployed.

---

## 1. Automated Sitewide Verification (All 45 HTML Pages)

| Check | Before Pass | After Pass | Status |
|---|---:|---:|---|
| Total HTML pages scanned | `45` | **`45`** | Pass |
| `i0.wp.com` external image references | `95` *(across 41 files)* | **`0`** | **FIXED** |
| `uditarenatraining-hue.github.io` references | `0` | **`0`** | Pass |
| `ChatGPT-Image` filenames in HTML | `7` | **`0`** | **FIXED** |
| Broken local `href` / `src` / `data-lightbox` refs | `0` | **`0`** | Pass |
| UTF-8 mojibake files | `0` | **`0`** | Pass |
| Skipped heading transitions (WCAG 2.2 AA) | `0` | **`0`** | Pass |
| Pages with `<h1>` count != `1` | `0` | **`0`** | Pass |
| Pages with `canonical` count != `1` | `0` | **`0`** | Pass |
| `<img>` missing `alt` attribute | `0` | **`0`** | Pass |
| Real `<img>` missing explicit `width`/`height` | `73` *(+ 2 empty JS lightbox placeholders)* | **`0`** *(only 2 empty `src=""` lightbox placeholders remain)* | **FIXED** |
| Generic internal anchors (`Learn More`, etc.) | `8` *(in `index.html`)* | **`0`** | **FIXED** |
| Valid JSON-LD blocks (`application/ld+json`) | `81 / 81` | **`82 / 82`** (`0` invalid) | **FIXED** |
| `faqs/index.html` `FAQPage` JSON-LD | **MISSING** | **Present (`23` exact visible Q&As)** | **FIXED** |
| Total `assets/` count / size | `61` files / `9.01 MB` *(+ 108.23 MB external raw)* | **`88` files / `12.08 MB`** *(all images local!)* | Pass |

---

## 2. What Remains Pending (Owner Decisions & External Infrastructure)

### Requires External Infrastructure / Tools
- **Hosting cutover** to `https://guptasdentistree.com/` (currently running older WordPress site).
- **Server-side form backend + SMTP** (`contact-us/` & `appointment/` still `hasAction=False`).
- **Server-side `301` redirect** `/blog/` → `/blogs/` (rules prepared in [HOSTING_REDIRECT_CONFIGURATION.md](HOSTING_REDIRECT_CONFIGURATION.md)).
- **Staging `X-Robots-Tag`** or disabling GitHub Pages preview post-cutover.
- **WebP re-compression** of 5 oversized existing `.webp` files (`354.8–781.9 KB`) using `cwebp` / `sharp` / Squoosh.
- **Live post-cutover verification:** GSC URL Inspection, Rich Results Test, PageSpeed Insights / Lighthouse / CrUX, mobile `390×844` visual screenshots, and live AI UI tests.

### Requires Clinic-Owner Approval ([FINAL_OWNER_DECISIONS_REQUIRED.md](FINAL_OWNER_DECISIONS_REQUIRED.md))
- Unified colour-token choice (Option A recommended — zero homepage change).
- `Teeth Whitening` mentions on `faqs/` & `smile-makeovers-cosmetic-dentistry-explained/`.
- `HIG Flats` address, exact hours, Dr. Ajay's MGUMST designation, Dr. Nikita's experience, RSDC numbers, GBP rating/count, AI crawler policy (`robots.txt`), NHS/ADA references, dentist review sign-offs, permanent Facebook URL, logo kerning, and deleting confirmed unused assets (`hero-patient.jpg`, `dental-checkup-calendar-*.webp`).

---

## 3. Git / Deployment State (Unchanged)
- **`main` untouched** (`ce6c6e4`), Draft PRs `#1`, `#2`, `#3` untouched & unmerged, `stage-4-local-authority` untouched (`5fe2cfd`).
- Zero emails sent, zero external directory edits, zero deployments.
