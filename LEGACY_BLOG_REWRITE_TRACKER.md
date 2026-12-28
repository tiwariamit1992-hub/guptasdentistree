# Legacy Blog Rewrite Tracker (All 14 `noindex` Demo Posts)
## Gupta's Dentistree (`https://guptasdentistree.com/`)

**Date:** 28 December 2026  
**Approved Decision:** Rewrite all 14 legacy URLs instead of immediate retirement.  
**Indexing Rule:** **All 14 URLs remain `<meta name="robots" content="noindex, follow">` until formally reviewed and signed off by Dr. Ajay Gupta / Dr. Nikita Gupta.**

---

## Wave 1 — 4 Priority Articles (Rewritten as Clean Drafts IN PLACE)

| # | URL (Preserved) | Status | Demo Branding Removed? | `noindex` Preserved? | Target Cluster / Links | Reviewer |
|---|---|---|---|---|---|---|
| **1** | `/2025/08/20/dental-implants-vs-bridges-pros-and-cons/` | **DRAFT READY FOR DENTIST REVIEW** | Yes (`0` demo strings) | **Yes** | Implants, Crowns & Bridges, Complete Dentures, Scaling | Dr. Ajay Gupta (BDS, MDS) |
| **2** | `/2025/08/20/why-regular-dental-checkups-are-essential/` | **DRAFT READY FOR DENTIST REVIEW** | Yes (`0` demo strings) | **Yes** | Scaling & Polishing, Dental Fillings, RCT, FAQs | Dr. Ajay / Dr. Nikita Gupta |
| **3** | `/2025/08/20/braces-vs-aligners-which-is-right-for-you/` | **DRAFT READY FOR DENTIST REVIEW** | Yes (`0` demo strings) | **Yes** | Orthodontics, Scaling & Polishing | Both doctors |
| **4** | `/2025/08/20/emergency-dental-care-what-to-do-when-pain-strikes/` | **DRAFT READY FOR DENTIST REVIEW** | Yes (`0` demo strings) | **Yes** | Root Canal Treatment, Tooth Extraction, Contact | Dr. Ajay / Dr. Nikita Gupta |

*Note: Zero fabricated statistics, prices, outcomes, patient stories, or reviewer attributions were added in any of the 4 drafts.*

---

## Wave 2 & Wave 3 — Remaining 10 Legacy Posts (Queued — Rewrite Plan)

All 10 remain **untouched `noindex, follow` hold pages** until Wave 1 clears dentist review:

| # | URL (Preserved) | Wave | Status | Proposed Patient-Education Angle (No Cannibalisation) |
|---|---|---|---|---|
| **5** | `/2025/08/20/the-truth-about-teeth-whitening-what-really-works/` | **Wave 2 (Top Priority!)** | **NOT IMPLEMENTED** *(planned — promoted because Teeth Whitening is now confirmed #13!)* | Surface vs. intrinsic stains, OTC kits vs. supervised whitening, enamel safety, why crowns/fillings don't whiten; link to `/services/teeth-whitening/`. |
| **6** | `/2025/08/20/best-practices-for-brushing-and-flossing-effectively/` | Wave 2 | **NOT IMPLEMENTED** *(planned)* | Gentle brushing technique, interdental cleaning, tongue cleaning, soft brushes vs. abrasive pastes; link to `/services/scaling-polishing/`. |
| **7** | `/2025/08/20/5-common-dental-myths-debunked/` | Wave 2 | **NOT IMPLEMENTED** *(planned)* | Plain-language corrections (hard brushing, RCT pain myths, bleeding gums, sugar-free soda acidity, scaling "loosening" teeth). |
| **8** | `/2025/08/20/how-to-overcome-your-fear-of-the-dentist/` | Wave 2 | **NOT IMPLEMENTED** *(planned)* | Practical comfort steps: tell the team early, pause hand-signal, starting with a non-invasive exam/cleaning. |
| **9** | `/2025/08/20/pediatric-dentistry-how-to-care-for-your-childs-teeth/` | **Wave 3** *(confirm pediatric scope first!)* | **PENDING OWNER DECISION** | Baby teeth care & first visits — **only draft once clinic confirms pediatric scope (`FINAL_CLINIC_OWNER_APPROVAL_CHECKLIST.md` #7)**. |
| **10** | `/2025/08/20/how-to-choose-the-right-dentist-for-your-family/` | Wave 3 | **NOT IMPLEMENTED** *(planned)* | Neutral checklist: hygiene/autoclave protocols, clear treatment explanations, qualification transparency, accessible timings. |
| **11** | `/2025/08/20/foods-that-are-surprisingly-bad-for-your-teeth/` | Wave 3 | **NOT IMPLEMENTED** *(planned)* | Everyday Indian dietary awareness (sticky sweets, frequent sugary tea, acidic drinks, ice chewing) & rinsing habits. |
| **12** | `/2025/08/20/the-link-between-oral-health-and-overall-health/` | Wave 3 | **NOT IMPLEMENTED** *(planned)* | Careful evidence-based framing of gum inflammation, diabetes, and cardiovascular associations without exaggerating causation (cite NHS/ADA once approved). |
| **13** | `/2025/08/20/how-stress-affects-your-dental-health/` | Wave 3 | **NOT IMPLEMENTED** *(planned)* | Teeth grinding/clenching (bruxism), jaw soreness, dry mouth, delayed oral care habits; mention night-guard evaluation. |
| **14** | `/2025/08/20/top-10-tips-for-maintaining-a-healthy-smile/` | Wave 3 | **NOT IMPLEMENTED** *(planned)* | Practical daily maintenance summary avoiding overlap with #6 (`brushing-and-flossing`) and #2 (`regular-dental-checkups`). |

---

## Publishing Gate
Once Dr. Ajay Gupta / Dr. Nikita Gupta approve an individual draft from `DENTIST_REVIEW_QUEUE.md`:
1. Remove `<meta name="robots" content="noindex, follow">` on **that URL only**.
2. Add accurate `BlogPosting` + `BreadcrumbList` JSON-LD (and `author`/`reviewedBy` only with written confirmation).
3. Add URL to `sitemap.xml` and list it on `/blogs/`.
4. Remove the legacy editorial hold note from `/blogs/` once all 14 URLs are processed.
