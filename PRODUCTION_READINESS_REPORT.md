# Production Readiness Report — Gupta's Dentistree
## Controlled Pre-Production Review (`https://guptasdentistree.com/`)

**Report Date:** 26 December 2026  
**Overall Verdict:** **HOLD FOR OWNER APPROVAL & TECHNICAL CUTOVER** — *Staging/branch code is technically clean and regression-verified, but production deployment and external outreach must wait until owner sign-offs and hosting dependencies below are completed.*

> **Strict Accuracy Note:** Staging/branch verification does **NOT** equal production success. Live `https://guptasdentistree.com/` currently still runs the older WordPress website (indexing `"Dr. Nitika Gupta"`, unconfirmed treatments, and old blog posts). **No PRs have been merged, no deployment has been made, no outreach emails have been sent, no directory listings were submitted, and no backlinks were purchased.**

---

## 1. Stage-by-Stage Status Summary

| Stage | Branch & Commit | Draft PR (NOT Merged) | Status | Key Verification Note |
|---|---|---|---|---|
| **Baseline (`main`)** | `main` (`ce6c6e4`) | — | Untouched | Approved visual design + timing strip + hover dropdown + WhatsApp pill + Resources band |
| **Stage 1 — Critical P0 Fixes** | `stage-1-p0-fixes` (`fe1942c`, 11 files) | [Draft PR #1](https://github.com/tiwariamit1992-hub/guptasdentistree/pull/1) (`stage-1-p0-fixes` → `main`) | **Ready for Review** *(P0 #4 backend blocked)* | Canonical/schema domain fixed, 2 demo blog card links swapped, placeholders & unverified WHO/DCI claims removed, `12 Treatments` standardized |
| **Stage 2 — Technical SEO & Schema** | `stage-2-technical-seo` (`0cf06d1`, 56 files) | [Draft PR #2](https://github.com/tiwariamit1992-hub/guptasdentistree/pull/2) (`stage-2-technical-seo` → `stage-1-p0-fixes`) | **Ready for Review** *(`/blog/` `301` & `i0.wp.com` blocked)* | `robots.txt` added, `sitemap.xml` validated (30 URLs), `81 / 81` JSON-LD valid, 72 WebP refs localized, 0 skipped headings |
| **Stage 3 — AEO, GEO & `be-human`** | `stage-3-aeo-geo` (`4d86072`, 50 files) | [Draft PR #3](https://github.com/tiwariamit1992-hub/guptasdentistree/pull/3) (`stage-3-aeo-geo` → `stage-2-technical-seo`) | **Ready for Review** *(dentist reviews pending)* | `llms.txt` added, `be-human` cleanup complete, meta descriptions tightened, 3 bidirectional contextual links added |
| **Stage 4 — Local Authority Research** | `stage-4-local-authority` *(docs-only branch from `main`)* | *Separate research branch — no code PR* | **Research Complete (Drafts Only)** | 8 deliverables verified; 23 opportunities classified (`13` fully verified, `8` verified platform/prospective listing, `2` prospective/unverified); **0 outreach sent, 0 submissions made, 0 paid links** |

### Clean Stacked Merge Sequence (Only After Owner Approval)
1. Merge **[Draft PR #1](https://github.com/tiwariamit1992-hub/guptasdentistree/pull/1)** (`stage-1-p0-fixes` → `main`).
2. Retarget **[Draft PR #2](https://github.com/tiwariamit1992-hub/guptasdentistree/pull/2)** base from `stage-1-p0-fixes` → `main`, verify diff, and merge.
3. Retarget **[Draft PR #3](https://github.com/tiwariamit1992-hub/guptasdentistree/pull/3)** base from `stage-2-technical-seo` → `main`, verify diff, and merge.
- **Branch integrity verified:** Linear ancestry (`main` → `stage-1` → `stage-2` → `stage-3`), **ahead=1 / behind=0** at every link, **0 conflicts**, **0 duplicate commits**.

---

## 2. Regression Test Results (Executed 26 December 2026 on Stage 3 Working Tree)

| Check | Measured Result | Pass? |
|---|---|---|
| Total HTML pages scanned | `45` | Pass |
| Broken local `href` / `src` references | `0` | Pass |
| UTF-8 mojibake files | `0` | Pass |
| Skipped heading transitions (WCAG 2.2 AA) | `0` | Pass |
| Pages with `canonical` tag count != `1` | `0` | Pass |
| Pages with `<h1>` count != `1` | `0` | Pass |
| Valid JSON-LD blocks (`application/ld+json`) | `81 / 81` (`0` errors) | Pass |
| Remaining public placeholder strings (`Verify on Google`, `Pending Confirmation`, `Pending Clinic`, `Admin editable`, `Admin: add`) | `0` | Pass |
| Remaining `uditarenatraining-hue.github.io` refs | `0` | Pass |
| Shared `script.js` timing strip (`09:30 AM`, `98286 25984`) | `True` | Pass |
| Shared `script.js` floating `WhatsApp Clinic` pill (`wa.me/919828625984`) | `True` | Pass |
| Shared `script.js` Treatments dropdown `focusin`/`focusout`/`Escape`/180ms bridge | `True` | Pass |
| Pages containing Helpful Clinic Resources markup | `41` *(absent on homepage, appointment, privacy, terms)* | Pass |
| `robots.txt` / `sitemap.xml` / `llms.txt` | Present / `30` valid canonical URLs / Present (`3,859` bytes) | Pass |
| HTML files still hotlinking `i0.wp.com` | **`41`** *(known external dependency below)* | Pending |
| Live Lighthouse / CrUX / Rich Results Test | *Unavailable offline (must run post-cutover)* | Pending |

### Stage 4 Research Verification
- **8 / 8 deliverable files present** and clean (zero temporary search redirect wrappers).
- **23 backlink/citation opportunities verified & classified:**
  - `13` fully verified existing listings or official portals (`#1–#4, #6–#11, #17–#19`)
  - `8` verified platforms with prospective/unconfirmed clinic listings (`#5, #12–#16, #20–#21`)
  - `2` prospective/unverified (`#22` Pacific Dental College alumni portal, `#23` local Pratap Nagar schools/RWAs)
- **Outreach emails:** Strictly `DRAFTS ONLY` (**0 sent**).
- **Directory submissions:** **0 submitted**.
- **Paid backlinks:** **0 purchased**.

---

## 3. Outstanding Technical Dependencies (Must Handle at Production Cutover)

| Priority | Dependency | Current State | Required Production Action |
|---|---|---|---|
| **P0** | **Contact & Appointment Form Backend** | Client-side validation + WhatsApp handoff + 4s cooldown + honest disclosure only | Reconnect WordPress Contact Form 7 (`f2774-p474-o1`, `f2774-p437-o1`) or Formspree/Cloudflare Worker + SMTP + Turnstile/reCAPTCHA |
| **P0** | **Production Hosting Cutover & Staging `noindex`** | `https://guptasdentistree.com/` still runs old WP site indexing `"Dr. Nitika Gupta"` | Deploy approved build to `guptasdentistree.com`; protect `tiwariamit1992-hub.github.io` staging via `X-Robots-Tag: noindex, nofollow` (or disable public staging) |
| **P1** | **Duplicate Blog Hub HTTP `301` Redirect** | `/blog/` is orphan with canonical → `/blogs/` | Configure server-side `301 /blog/ → https://guptasdentistree.com/blogs/` in `.htaccess` / Nginx / Cloudflare |
| **P1** | **Localize Remaining `i0.wp.com` Hotlinks (`41` HTML files)** | Offline sandbox could not fetch legacy WP/Jetpack images | Download images on a connected machine, convert to compressed WebP, rename cleanly, add `width`/`height` |
| **P1** | **Compress Heavy Local Assets** | 4 files are 406–782 KB (`glass-bead-sterilizer`, `ultrasonic-cleaner`, etc.) | Re-encode via `cwebp` / `sharp` / Squoosh to ~120–180 KB |
| **P2** | **14 Legacy `noindex` WP Demo Posts** | Marked `noindex, follow`; homepage links removed | Execute owner decision: dentist-reviewed rewrite (top 4 first) vs. `410`/`301` retirement |
| **P3** | **Live Verification Suite** | Cannot run in offline sandbox | Run GSC URL Inspection, Rich Results Test, PageSpeed Insights / Lighthouse, and manual ChatGPT/Perplexity/Gemini checks post-deployment |

---

## 4. Outstanding Clinic-Owner Approvals

All **16 factual/policy items** + **7 dentist authorship/medical-review items** + **4 GBP/reputation items** are consolidated in:
- **[FINAL_CLINIC_OWNER_APPROVAL_CHECKLIST.md](FINAL_CLINIC_OWNER_APPROVAL_CHECKLIST.md)**

Top blockers requiring Dr. Ajay Gupta / Dr. Nikita Gupta sign-off before deployment:
1. Postal address (**`HIG Flats`** yes/no + landmark) and **exact hours** (`09:30` vs `10:00`, `08:00` vs `09:00`).
2. **Dr. Ajay Gupta's current MGUMST title** (`Reader` vs `Associate Professor`) & permission to name MGUMST.
3. **Teeth Whitening / Pediatric Care / Oral Cancer Screening** (`12` confirmed treatments vs adding pages).
4. **AI crawler policy** in `robots.txt` (`GPTBot`, `Google-Extended`, `ClaudeBot`).
5. **Doctor RSDC numbers**, **Dr. Nikita years**, **GBP exact rating/count**, and **permanent Facebook Page URL**.

---

## 5. Production Deployment Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **Replacing WordPress loses CF7 email delivery** | High if unaddressed | High (missed patient leads) | Keep WhatsApp fallback active AND verify SMTP/CF7 or serverless backend with test submissions on Day 1 of launch |
| **Old WP URLs / inbound backlinks turn into `404`s** | Medium | Medium | Pull GSC `Links` + crawl `404` report immediately post-cutover; add exact `301`s for valid moved URLs only |
| **Dual brand identity (`#123B40` homepage vs `#0F4C4C` inner)** | Already present | Low–Med (UX polish) | Owner chooses one palette in Checklist #12 before or right after launch |
| **`i0.wp.com` external images break if old WP Jetpack is turned off** | **HIGH** if old WP site is deleted! | **HIGH** (missing hero/blog images on 41 pages!) | **Do NOT shut down the old WordPress media library / Jetpack until all `i0.wp.com` images are downloaded locally!** |
| **Staging site competes with production in Google** | Medium | Medium | Apply `X-Robots-Tag: noindex, nofollow` on staging or unpublish GitHub Pages once `guptasdentistree.com` is live |
