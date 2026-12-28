# Pre-Production Corrections Report — Gupta's Dentistree
**Date:** 28 December 2026 | **Scope:** Controlled code-level correction pass (local workspace only — **zero branch merges, zero deployments, zero owner-dependent inventions**)

---

## Summary of All 7 Requested Corrections

| # | Requested Correction | Status | Exact Action Taken / Evidence |
|---|---|---|---|
| **1** | **Localise all 41 HTML files referencing `i0.wp.com` + add `width`/`height` to affected `<img>`s** | **FIXED AND VERIFIED** | Downloaded all **`27 / 27`** original images (`108.23 MB` raw), resized proportionally preserving exact aspect ratios via `.NET System.Drawing` bicubic JPEG q82 (**`3.36 MB` total, -96.9%**), saved to `assets/wp-opt/`, replaced all **`95` `i0.wp.com` refs across `41` HTML files** (`0` remaining!), eliminated all `7` `ChatGPT-Image` filenames, and added **`73` exact `width`/`height` pairs** (`0` real `<img>` missing dims across all 45 pages; only 2 empty JS lightbox placeholders skipped). *Note: Old WordPress media library untouched.* |
| **2** | **Add missing `FAQPage` JSON-LD on `/faqs/`** | **FIXED AND VERIFIED** | Extracted all **23** exact visible Q&As verbatim from `faqs/index.html` and injected valid `FAQPage` JSON-LD (`8,018` chars, `https://guptasdentistree.com/faqs/#faqpage`). Exact text parity verified; rich results **not** promised. |
| **3** | **Resolve duplicate `/blog/` indexability safely** | **CONFIG PREPARED — PENDING LIVE HOST** | Kept `<link rel="canonical" href="https://guptasdentistree.com/blogs/">` intact (no conflicting `noindex`, no JS redirect, no reliance on GitHub Pages for `301`). Prepared copy-paste production rules for Apache/`.htaccess`, Nginx, Cloudflare & Netlify inside [HOSTING_REDIRECT_CONFIGURATION.md](HOSTING_REDIRECT_CONFIGURATION.md). |
| **4** | **Unsupported `Teeth Whitening` mentions on 2 indexable pages** | **LEFT UNCHANGED (Pending Owner Decision)** | Owner has **not** approved or declined `Teeth Whitening` availability yet. Per instruction, **left visible content unchanged** on `faqs/index.html` (`2×`) and `2025/08/20/smile-makeovers-cosmetic-dentistry-explained/index.html` (`<h3>Teeth Whitening</h3>`), and documented both in [FINAL_OWNER_DECISIONS_REQUIRED.md](FINAL_OWNER_DECISIONS_REQUIRED.md). |
| **5** | **Prepare unified colour-token proposal** | **PROPOSED — NOT APPLIED** | Compared exact homepage tokens (`#123B40` / `#FAF8F3` / `#C6A77A` / `#DCE5E2` / `#E9F2EF` / `#526168`) vs inner-page tokens (`#0F4C4C` / `#FAFBF9` / `#B8DED3` / `#DCEBE5` / `#667477` / `#286B5E`) inside [FINAL_OWNER_DECISIONS_REQUIRED.md](FINAL_OWNER_DECISIONS_REQUIRED.md) — **zero colour changes applied without approval.** |
| **6** | **Replace generic internal link anchors (`8` `Learn More` links)** | **FIXED AND VERIFIED** | Updated all **8** Featured Treatment card links in `index.html` without changing any `href` or layout (`Explore Implants`, `Explore Root Canal`, `Explore Cosmetic Care`, `Explore Smile Makeover`, `Explore Crowns & Bridges`, `Explore Dental Fillings`, `Explore Orthodontics`, `Explore Scaling & Polishing`). **`0` generic anchors remain across all 45 pages.** |
| **7** | **Identify unused or oversized assets & compress safely** | **PARTIALLY COMPLETED (`cwebp` unavailable)** | Compressed `doctors-emblem-standing.jpg` (`538.7 KB` → **`242.1 KB`**, exact 3:4 ratio) and all 27 localized `i0.wp.com` originals (`108.23 MB` → **`3.36 MB`**). Identified 5 oversized `.webp` assets (`354.8–781.9 KB`) awaiting `cwebp`/`sharp`/Squoosh, and 3 unused files (`hero-patient.jpg`, `dental-checkup-calendar-{800,1600}.webp`) — **NOT deleted pending owner confirmation.** |

---

## Preserved Elements (Zero Redesign)
- Approved homepage layout, all 12 treatment layouts, navigation, header, sitewide timing strip, Treatments hover dropdown, floating `WhatsApp Clinic` pill, Helpful Clinic Resources band, existing URLs, Git branches (`main`, `stage-1/2/3/4`), and Draft PRs `#1–#3`.
- Zero unverified owner facts invented (address, hours, MGUMST title, RSDC numbers, treatment availability, GBP rating/count, medical reviewer approvals, AI crawler policy).

## Note on Git / PRs
All edits from this pass currently sit in the **local workspace working tree** (on top of Stage 3). **No branches were merged, no PRs were modified, and nothing was deployed.** When you approve, these corrections can be pushed to a clean follow-up review branch (`pre-production-corrections` stacked on `stage-3-aeo-geo`).

## Companion Deliverables
1. [PRE_PRODUCTION_CORRECTIONS_REPORT.md](PRE_PRODUCTION_CORRECTIONS_REPORT.md) *(this report)*
2. [IMAGE_LOCALISATION_INVENTORY.md](IMAGE_LOCALISATION_INVENTORY.md)
3. [FINAL_OWNER_DECISIONS_REQUIRED.md](FINAL_OWNER_DECISIONS_REQUIRED.md)
4. [HOSTING_REDIRECT_CONFIGURATION.md](HOSTING_REDIRECT_CONFIGURATION.md)
5. [PRE_PRODUCTION_REGRESSION_REPORT.md](PRE_PRODUCTION_REGRESSION_REPORT.md)
