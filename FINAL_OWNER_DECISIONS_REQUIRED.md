# Final Owner Decisions Required (Before Launch & Outreach)
## Gupta's Dentistree (`https://guptasdentistree.com/`)

**Date:** 28 December 2026 | *None of the items below were invented, altered, or silently decided during the pre-production correction pass.*

---

## 1. Unified Colour-Token Proposal (Not Applied — Awaiting Owner Choice)

### Current Side-by-Side Palette Comparison (Measured Directly from Code)
| Role | Homepage (`index.html`, `#123B40` set) | Inner Pages (`styles.css` `:root`, `#0F4C4C` set) | Difference |
|---|---|---|---|
| **Primary Dark Teal** | `#123B40` *(282×)* · hover `#0D2D31` *(30×)* | `#0F4C4C` | Very close teal — homepage is slightly cooler/softer |
| **Main Page Background** | `#FAF8F3` *(37×, warm ivory)* | `#FAFBF9` *(cool off-white)* | Noticeable warm-to-cool shift on navigation |
| **Secondary Accent** | `#C6A77A` *(113×, muted gold)* / `#8A6B3F` *(31×)* | `#B8DED3` *(mint green)* / `#286B5E` *(deep green)* | Biggest visual mismatch between homepage & inner pages |
| **Soft Surface / Tint** | `#E9F2EF` *(79×)* | `#DCEBE5` *(soft sage)* | Subtle shift |
| **Border** | `#DCE5E2` *(124×)* | `#E3EAE7` | Nearly identical |
| **Body Text / Secondary Text** | `#243238` *(61×)* / `#526168` *(103×)* | `#263238` / `#667477` | Nearly identical |

### 3 Safe Options (Recommend **Option A** to Preserve Approved Homepage)
- **Option A — Adopt Homepage Palette Sitewide *(Recommended)*:** Keep `index.html` **100% untouched**; update only the 9 `:root` CSS variables in `styles.css` (making inner pages inherit `#123B40`, `#FAF8F3`, `#E9F2EF`, `#DCE5E2`, `#243238`, `#526168`, with `#C6A77A` reserved sparingly for subtle accents/dividers and `#0D2D31` for hover). Smallest change, zero homepage redesign!
- **Option B — Adopt Inner-Page Palette Sitewide:** Update `index.html` Tailwind tokens to `#0F4C4C` / `#FAFBF9` / `#B8DED3` (changes the approved homepage look).
- **Option C — Keep Both As-Is:** Zero code changes; accept subtle warm/cool transition when clicking from homepage to inner pages.

`[ ] Owner Choice: Option A / Option B / Option C`

---

## 2. Residual `Teeth Whitening` Mentions (Left Unchanged Pending Confirmation)

Because clinic approval of **Teeth Whitening** availability is still pending, these two indexable pages were **NOT** silently edited:
1. **`faqs/index.html`** *(2 visible mentions inside Smile Makeover FAQ answers, also mirrored in newly added `FAQPage` JSON-LD)*:
   - *"...It may include teeth whitening, veneers, crowns, or orthodontic treatment..."*
   - *"...Professional teeth whitening may require one or a few appointments..."*
2. **`2025/08/20/smile-makeovers-cosmetic-dentistry-explained/index.html`** *(3 mentions incl. `<h3>Teeth Whitening</h3>` subsection)*.
3. *(Also note `2025/08/20/the-truth-about-teeth-whitening-what-really-works/index.html` is already `noindex, follow` legacy demo text.)*

- **If offered:** Confirm details so it can be restored consistently as a 13th confirmed treatment.
- **If NOT offered:** Authorize removing/qualifying those 2 indexable mentions (and updating `FAQPage` JSON-LD on `/faqs/` simultaneously).

`[ ] Owner Choice: Offered (add 13th page) / Not offered (remove mentions)`

---

## 3. Master Clinic Factual & Policy Decisions (Still Open)

*(Full table in [FINAL_CLINIC_OWNER_APPROVAL_CHECKLIST.md](FINAL_CLINIC_OWNER_APPROVAL_CHECKLIST.md))*
1. **Postal address (`HIG Flats` + landmark):** Confirm exact string (`Justdial`, `KiviHealth`, `ExportersIndia`, and `IDBF.in` include `HIG Flats`).
2. **Official opening hours:** Reconcile `09:30 AM` / `09:00 PM` (website) vs `10:00 AM` / `08:00 PM` (`KiviHealth`).
3. **Dr. Ajay Gupta's current MGUMST title:** Confirm `Reader` (shown on `mgumst.org`) vs `Associate Professor`, and permission to name **MGUMST / MG Dental College & Hospital**.
4. **Dr. Nikita Gupta's credentials:** Confirm exact years of experience & BDS alma mater (`Pacific Dental College, Udaipur`), and confirm leaving the patient review quote (`"Dr. Nitika Gupta"`) untouched on `/reviews/`.
5. **RSDC registration numbers:** Provide verified numbers from `rsdcjpr.org` (or keep omitted).
6. **GBP exact star rating, total review count & patient count.**
7. **Doctor authorship / medical review sign-offs** (`DENTIST_REVIEW_REQUIRED.md`) + **NHS / ADA candidate reference approval**.
8. **AI crawler policy in `robots.txt`:** Keep `GPTBot`, `Google-Extended`, `ClaudeBot` blocked (`Disallow: /`) or allow them?
9. **Permanent Facebook Page URL** (replacing `/share/1CvQotHN1L/`), LinkedIn/YouTube URLs, and **logo tagline kerning** (`"Den stry"`).
10. **Confirmation to delete confirmed unused assets:** `assets/hero-patient.jpg` (`508.5 KB`), `assets/ref/images-opt/blog/dental-checkup-calendar-{800,1600}.webp` (`109.4 KB` combined).
11. **14 legacy `noindex` demo posts:** Choose rewrite (top 4 priority) vs. retire (`410` / `301`).
12. **Form backend choice:** WordPress Contact Form 7 + SMTP vs. Formspree / Cloudflare Worker.
