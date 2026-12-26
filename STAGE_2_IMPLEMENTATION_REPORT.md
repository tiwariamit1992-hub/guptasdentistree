# Stage 2 Implementation Report — Technical SEO, Structured Data, Local SEO & Performance
## Gupta's Dentistree (`https://guptasdentistree.com/`)

**Date:** 26 December 2026  
**Branch:** `stage-2-technical-seo` (branched from `stage-1-p0-fixes` commit `fe1942ceca75f56713d3d0c8cb11f93e1e74eb23`; `main` untouched pending review)

---

## Summary Status Table

| Workstream | Original Audit Finding | Status |
|---|---|---|
| **1. `robots.txt`** | Missing at site root | **FIXED, AWAITING LIVE VALIDATION** |
| **2. `sitemap.xml`** | 30 canonical URLs (`lastmod` `2026-12-24`) | **FIXED AND VERIFIED** *(XML validated; `lastmod` updated to `2026-12-26`; 0 `noindex`/dup URLs)* |
| **3. Duplicate `/blog/` vs `/blogs/`** | Both indexable; `/blog/` orphan | **BLOCKED BY TECHNICAL DEPENDENCY** *(0 internal links; canonical → `/blogs/`; server-side `301` required on production host)* |
| **4. Sitewide JSON-LD Schema** | `0 / 44` inner pages had schema | **FIXED AND VERIFIED** *(30/30 indexable pages; 81 valid JSON-LD blocks; 0 invalid)* |
| **5. Local SEO & NAP Consistency** | `"HIG Flats"` discrepancy vs Justdial/KiviHealth | **PENDING CLINIC APPROVAL** *(website NAP consistent; `"HIG Flats"` held per approval register)* |
| **6. External WebP Localization** | 72 hotlinks to `uditarenatraining-hue.github.io` | **FIXED AND VERIFIED** *(0 remaining anywhere in site)* |
| **7. External `i0.wp.com` Localization** | Legacy WordPress/Jetpack images hotlinked | **BLOCKED BY TECHNICAL DEPENDENCY** *(sandbox lacks network egress to `i0.wp.com`)* |
| **8. Explicit Image `width`/`height`** | All 45 pages missing dimensions | **FIXED AND VERIFIED** *(all local JPG/PNG/WebP assets updated; 0 missing on `index.html` real `<img>`s)* |
| **9. Image Re-compression (heavy >200 KB)** | 4 assets >500 KB (incl. 782 KB WebP) | **BLOCKED BY TECHNICAL DEPENDENCY** *(`cwebp`/`ffmpeg`/ImageMagick unavailable in sandbox)* |
| **10. Heading Hierarchy (WCAG 2.2 AA)** | 18 pages skipped heading levels (`H2→H4`, `H1→H3`) | **FIXED AND VERIFIED** *(0 skipped heading transitions across all 45 HTML pages; visual styling preserved identically)* |

---

## Detailed Implementation Log

### 1. `robots.txt` & `sitemap.xml`
- **Created:** `robots.txt` at site root with a conservative, standards-compliant policy:
  - Standard search indexing (`User-agent: *`, `Allow: /`) — never blocks CSS, JS, images, treatments, doctors, or genuine blog guides.
  - Explicitly distinguishes search/user fetchers (`OAI-SearchBot`, `ChatGPT-User` → `Allow: /`) from model-training crawlers (`GPTBot`, `Google-Extended`, `ClaudeBot` → `Disallow: /` pending clinic owner policy).
  - Declares `Sitemap: https://guptasdentistree.com/sitemap.xml`.
- **Validated:** `sitemap.xml` parses cleanly via XML parser, contains exactly **30 canonical `https://guptasdentistree.com/` URLs**, zero `noindex` demo posts, zero `/blog/` duplicate, zero staging URLs, updated `<lastmod>` to `2026-12-26`.

### 2. Duplicate Blog Hub Consolidation (`/blog/` vs. `/blogs/`)
- **Verification:** `blogs/index.html` receives **162 inbound internal links** and is the approved primary hub in navigation, footer, breadcrumbs, and `sitemap.xml`. `blog/index.html` receives **0 inbound internal links** and already declares `<link rel="canonical" href="https://guptasdentistree.com/blogs/">`.
- **Action:** Added an explicit deployment note comment inside `blog/index.html`. Did **not** insert a JavaScript redirect.
- **Required production rule (Apache/WordPress `.htaccess` or Nginx/Cloudflare):**
  ```apache
  # Apache / WordPress .htaccess
  Redirect 301 /blog/ https://guptasdentistree.com/blogs/
  ```
  ```nginx
  # Nginx
  rewrite ^/blog/?$ https://guptasdentistree.com/blogs/ permanent;
  ```

### 3. Sitewide Structured Data (`JSON-LD`)
- Implemented stable `@id` linking across all **30 indexable pages** (`81` JSON-LD blocks total, **`0` syntax errors**):
  - Shared Dentist entity: `https://guptasdentistree.com/#dentist`
  - Shared Person entities: `dr-ajay-gupta/#person`, `dr-nikita-gupta/#person`
  - `MedicalWebPage` + `Service` + `BreadcrumbList` across all 12 treatments
  - `BlogPosting` + `BreadcrumbList` on the 4 genuine published blog guides (using `Organization` author — no fabricated personal authorship dates)
  - `FAQPage` + `BreadcrumbList` on `faqs/index.html` (exact visible verified Q&A parity)
  - **Zero** `AggregateRating`, **zero** RSDC numbers, **zero** unverified college names/years, **zero** schema on the 14 `noindex` demo posts or duplicate `/blog/`
- Full breakdown: see `STRUCTURED_DATA_INVENTORY.md`.

### 4. Local Image Localization & Dimensions
- Downloaded remaining 3 missing WebP files (`extraction-1600.webp`, `full-mouth-rehab-1600.webp`, `veneers-1600.webp`) from the exact reference set and replaced **72 external `uditarenatraining-hue.github.io` image refs** with local relative paths (`0` remaining anywhere).
- Added exact measured `width` & `height` attributes (via `System.Drawing` for JPG/PNG and binary `VP8`/`VP8L`/`VP8X` header parsing for WebP) across **21 HTML pages** (`index.html` real `<img>`s: `0` missing dimensions; `our-treatments/`: 14 local imgs; `teams/`: alternating doctor portraits now load locally).
- Preserved `loading="lazy"` on below-the-fold images and `fetchpriority="high"` on primary hero banners.

### 5. Heading Hierarchy & Accessibility
- Updated `inner.css` (`?v=5`) to share identical visual styling across `.step-card h3, .step-card h4`, `.info-card h2, .info-card h3`, `.sidebar-card h2, .sidebar-card h3`, and `.contact-info-card h2, .contact-info-card h3`.
- Fixed all **18 pages** with skipped heading transitions (`H2 → H4` on 12 treatment pages; `H1 → H3` on `about-us`, `appointment`, `blog`, `blogs`, `contact-us`, `our-treatments`).
- Final verification: **`0` skipped heading transitions across all 45 HTML pages.**

### 6. Technical Regression Checks
- `Pages with JSON-LD`: **30 / 45** (`81` valid blocks, **`0` invalid**)
- `Canonical count != 1`: **`0`**
- `Broken local refs`: **`0`**
- `UTF-8 mojibake`: **`0`**
- `uditarenatraining-hue.github.io` refs anywhere: **`0`**
- `Skipped heading transitions`: **`0`**
- Visual QA (headless Chrome `1440px`): `s2-treatments.png`, `s2-teams.png`, `s2-implants.png`, `s2-blogs.png` — timing strip, dropdown, WhatsApp pill, Resources band, and layouts **100% intact**.
