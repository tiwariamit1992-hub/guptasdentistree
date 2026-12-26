# Structured Data Inventory — Gupta's Dentistree
**Date:** 26 December 2026 | **Validation Result:** `81 / 81` JSON-LD blocks parse validly (`0` errors)

Stable cross-page entity identifiers:
- Clinic (`Dentist`): `https://guptasdentistree.com/#dentist`
- Dr. Ajay Gupta (`Person`): `https://guptasdentistree.com/teams/dr-ajay-gupta/#person`
- Dr. Nikita Gupta (`Person`): `https://guptasdentistree.com/teams/dr-nikita-gupta/#person`

| URL / Page | Schema Types Present | Validation | Notes / Missing Verified Facts |
|---|---|---|---|
| `/` (`index.html`) | `Dentist`, `WebSite`, `WebPage`, `FAQPage`, `ItemList` | Valid | 12 confirmed treatments; no fake ratings |
| `/about-us/` | `BreadcrumbList`, `Dentist`, `AboutPage` | Valid | Pending `HIG Flats` & geo-coordinates |
| `/teams/` | `BreadcrumbList`, `CollectionPage`, `Person` (×2) | Valid | RSDC numbers, college name, Dr. Nikita years omitted pending approval |
| `/teams/dr-ajay-gupta/` | `BreadcrumbList`, `ProfilePage`, `Person` | Valid | Verified fields only |
| `/teams/dr-nikita-gupta/` | `BreadcrumbList`, `ProfilePage`, `Person` | Valid | Verified fields only |
| `/our-treatments/` | `BreadcrumbList`, `CollectionPage`, `ItemList` (12 items) | Valid | Matches 12 published pages |
| `/services/scaling-polishing/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/root-canal-treatment/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/dental-fillings/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/crowns-bridges/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/cosmetic-dentistry-smile-designing/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/orthodontic-treatment/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/extraction/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/post-and-core/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/full-mouth-rehabilitation/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/complete-denture/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/implants/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/services/veneers/` | `BreadcrumbList`, `MedicalWebPage`, `Service` | Valid | Linked to `#dentist` |
| `/gallery-page/` | `BreadcrumbList`, `ImageGallery` | Valid | Linked to `#dentist` |
| `/reviews/` | `BreadcrumbList`, `WebPage` | Valid | No `AggregateRating` added until GBP count/rating verified |
| `/blogs/` | `BreadcrumbList`, `Blog` | Valid | Primary canonical blog hub |
| `/blog/` | *None (intentionally excluded)* | N/A | Duplicate slug; canonical → `/blogs/`; awaits server `301` |
| `/2026/08/03/root-canal-treatment-in-jaipur/` | `BreadcrumbList`, `BlogPosting` | Valid | Author = `Organization` (no fabricated personal author/review date) |
| `/2026/08/07/complete-dentures-in-jaipur-.../` | `BreadcrumbList`, `BlogPosting` | Valid | Author = `Organization` |
| `/2025/08/20/smile-makeovers-cosmetic-dentistry-explained/` | `BreadcrumbList`, `BlogPosting` | Valid | Author = `Organization` |
| `/2025/08/20/the-future-of-dentistry-latest-technology-trends/` | `BreadcrumbList`, `BlogPosting` | Valid | Author = `Organization` |
| `/faqs/` | `BreadcrumbList`, `FAQPage` (23 Q&As) | Valid | Exact parity with visible FAQs *(rich results NOT promised — Google restricts FAQ rich results to select authoritative sites)* |
| `/contact-us/` | `BreadcrumbList`, `Dentist`, `ContactPage` | Valid | Verified NAP only |
| `/appointment/` | `BreadcrumbList`, `WebPage` | Valid | Linked to `#dentist` |
| `/privacy-policy/` | `BreadcrumbList`, `WebPage` | Valid | Linked to `#dentist` |
| `/terms-and-conditions/` | `BreadcrumbList`, `WebPage` | Valid | Linked to `#dentist` |
| 14 legacy `2025/08/20/*` demo posts | *None (intentionally excluded)* | N/A | Marked `noindex, follow`; `"Dentistry of Miami"` demo text must never carry clinic schema |

> **External tool note:** Full live Google Rich Results Test / Schema.org Validator execution requires public production URLs after deployment to `https://guptasdentistree.com/`.
