# Dentist Review & Authorship Verification Register
## Gupta's Dentistree (`https://guptasdentistree.com/`)

> **Rule:** Never attach a doctor's name as `author` or `reviewedBy` until **Dr. Ajay Gupta (BDS, MDS)** or **Dr. Nikita Gupta (BDS)** has actually reviewed and approved the page.

## Pages Requiring Dentist Review Before Adding `author` / `reviewedBy`

| URL / Content | Current Attribution | Dentist Reviewer Needed | Specific Items to Confirm |
|---|---|---|---|
| `/2026/08/03/root-canal-treatment-in-jaipur/` | `Organization` (JSON-LD) | **Dr. Nikita Gupta (BDS)** | Confirm symptoms, visit counts, recovery timeline, and local cost-factor wording |
| `/2026/08/07/complete-dentures-in-jaipur-.../` | `Organization` (JSON-LD) | **Dr. Ajay Gupta (BDS, MDS)** | Confirm conventional vs. immediate fitting stages, try-in process, and care instructions |
| `/2025/08/20/smile-makeovers-cosmetic-dentistry-explained/` | `Organization` (JSON-LD) | **Dr. Nikita Gupta (BDS)** | Remove/qualify teeth whitening mention if unoffered; verify elective cosmetic framing |
| `/2025/08/20/the-future-of-dentistry-latest-technology-trends/` | `Organization` (JSON-LD) | **Dr. Ajay Gupta / Dr. Nikita Gupta** | Clarify which technologies (CBCT, intraoral scanner, CAD/CAM, AI) are in-clinic vs. general industry trends |
| All 12 `/services/*/index.html` pages | Clinician lead box (`Care Led By`) | Matching lead dentist | Verify Quick Overview, 4-step process, limitations, recovery timelines, and emergency red flags |
| `/faqs/` (23 Q&As) | Clinic FAQ page | Both doctors | Verify every Q&A reflects clinic's actual chairside guidance |
| 4 priority legacy demo rewrites (`implants-vs-bridges`, `regular-checkups`, `braces-vs-aligners`, `emergency-dental-care`) | `noindex, follow` (demo text) | Matching lead dentist | Approve outline & medically review original drafts before indexing |
| 10 remaining legacy demo URLs | `noindex, follow` (demo text) | Clinic owner | Decide rewrite vs. retire (`410` / `301`) |

## Verified Candidate External References (For Dentist Approval — Not Yet Inserted Live)

Sources discovered directly via public web search from recognized national health & dental organizations. **Do not insert blindly** — Dr. Ajay Gupta / Dr. Nikita Gupta should confirm each matches the exact clinical claim cited:

| Candidate Source URL | Organization | Topic / Claim Supported | Dentist Approval? |
|---|---|---|---|
| `https://www.nhs.uk/nhs-services/dentists/dental-treatments/` | **UK National Health Service (NHS)** | General patient overview distinguishing preventive, restorative, and elective cosmetic dental treatments | Required |
| `https://www.nhs.uk/conditions/root-canal-treatment/` *(confirm final canonical path from NHS Dental Treatments hub)* | **UK National Health Service (NHS)** | Root canal removes infected interior pulp, cleans/seals canals, and restores tooth strength with a filling/crown | Required |
| `https://www.mouthhealthy.org/` (navigate to *Dental Implants*, *Crowns*, *Veneers*, *Dentures*) | **American Dental Association (ADA)** | Osseointegration of titanium dental implants; crowns cover weakened teeth vs. veneers covering front surfaces for cosmetic appearance (generally irreversible); conventional/implant-retained dentures | Required |

> **Note:** Removed vague WHO / Dental Council of India `"2026 standards"` citations in Stage 1 because no specific guideline URL or edition was attached. Do not re-add institutional endorsements without an exact verifiable document URL and dentist sign-off.
