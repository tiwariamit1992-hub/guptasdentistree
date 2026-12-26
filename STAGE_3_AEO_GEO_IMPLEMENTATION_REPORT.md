# Stage 3 Implementation Report — AEO, GEO, AI Discoverability & Content Authority
## Gupta's Dentistree (`https://guptasdentistree.com/`)

**Date:** 26 December 2026  
**Branch:** `stage-3-aeo-geo` (branched from `stage-2-technical-seo` commit `0cf06d1fc8a89ec59c645ada0fe1765dde77efca`; `main` untouched pending approval)

---

## Baseline Verification (Pre-Stage-3)
Independently verified against workspace files:
- `robots.txt` present & valid (`Sitemap: https://guptasdentistree.com/sitemap.xml`).
- `sitemap.xml` valid XML (**30 canonical URLs**).
- `81 / 81` JSON-LD blocks valid across **30 / 30** indexable pages (`0` invalid).
- `0` skipped heading transitions; `0` remaining `uditarenatraining-hue.github.io` refs; `0` broken local links.

---

## Completed Safe Changes (Zero Layout Redesign, Zero Unapproved Medical Rewrites)

| Change | Scope | Detail & Verification |
|---|---|---|
| **Optional `/llms.txt`** | Site root (`llms.txt`, 3,859 bytes) | Concise, verified-only Markdown summary listing clinic NAP, hours, Dr. Ajay Gupta & Dr. Nikita Gupta, 12 confirmed treatments, and 4 genuine guides. *Note: optional discovery aid, NOT a guaranteed ranking factor.* |
| **`be-human` micro-cleanup** | 41 inner pages + `our-treatments/` + `services/post-and-core/` | Replaced `"Navigate directly to..."` ×41 → `"Go straight to treatment guides, doctor profiles, sterilization photos, and patient articles."`; replaced `not only...but also` on `our-treatments/`; replaced `vital` on `services/post-and-core/`. |
| **Meta description optimization** | `faqs/`, `privacy-policy/`, `terms-and-conditions/` | Trimmed `faqs/` from 169 ch → **145 ch**; expanded `privacy-policy/` (70 → **122 ch**) and `terms-and-conditions/` (76 → **115 ch**). |
| **Bidirectional contextual links** | `services/root-canal-treatment/`, `services/complete-denture/`, `services/cosmetic-dentistry-smile-designing/` | Added subtle, descriptive **Related patient guide** links connecting each treatment spoke directly to its matching published blog guide (completing two-way cluster loops). |

---

## Not Implemented (Held for Dentist Approval or External Access)
- **Medical citations inside live pages** — real NHS & ADA MouthHealthy URLs documented in `DENTIST_REVIEW_REQUIRED.md` for dentist review before publishing.
- **Individual dentist authorship / `reviewedBy` schema on blog guides** — held until Dr. Ajay Gupta or Dr. Nikita Gupta formally confirms authorship/review dates.
- **Rewriting the 14 legacy `noindex` WordPress demo posts** — requires dentist review/approval (`CLINIC_FACTS_REQUIRING_APPROVAL.md` #12).
- **Live ChatGPT / Gemini / Perplexity chat UI citation tests** — unavailable in this environment (documented in `AI_SEARCH_VISIBILITY_REPORT.md`).
- **Backlink building / external profile submissions** — explicitly out of scope for Stage 3.

---

## Companion Stage 3 Deliverables
1. [PATIENT_QUESTION_RESEARCH.md](PATIENT_QUESTION_RESEARCH.md) — mapped real patient questions per treatment & FAQ gaps.
2. [TOPICAL_AUTHORITY_MAP.md](TOPICAL_AUTHORITY_MAP.md) — 11 treatment-led topical clusters + anti-cannibalisation rules.
3. [INTERNAL_LINKING_RECOMMENDATIONS.md](INTERNAL_LINKING_RECOMMENDATIONS.md) — descriptive anchor upgrades & contextual linking plan.
4. [DENTIST_REVIEW_REQUIRED.md](DENTIST_REVIEW_REQUIRED.md) — page-by-page authorship, medical review, and verified NHS/ADA candidate references.
5. [AI_SEARCH_VISIBILITY_REPORT.md](AI_SEARCH_VISIBILITY_REPORT.md) — recorded grounded web search tests, entity spelling/omission findings, and limitations.
