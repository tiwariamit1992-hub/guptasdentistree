# Topical Authority & Content Cluster Architecture
## Gupta's Dentistree (`https://guptasdentistree.com/`)

Each cluster separates **commercial/clinical consultation intent** (dedicated `/services/*` pillar page) from **informational/comparison/aftercare intent** (supporting `/blogs/` articles and `/faqs/` entries) to prevent keyword cannibalisation.

| # | Cluster | Primary Pillar Page | Supporting Blog Articles | Lead Clinician Profile | Key Internal Link Loops |
|---|---|---|---|---|---|
| **1** | **Dental Implants** | `/services/implants/` | *Rewrite needed:* `dental-implants-vs-bridges-pros-and-cons/` (`noindex` demo) | `/teams/dr-ajay-gupta/` | Implants ↔ Crowns & Bridges ↔ Complete Dentures ↔ Full Mouth Rehab |
| **2** | **Root Canal Treatment** | `/services/root-canal-treatment/` | **LIVE:** `/2026/08/03/root-canal-treatment-in-jaipur/` | `/teams/dr-nikita-gupta/` | RCT ↔ Post & Core ↔ Crowns & Bridges ↔ Dental Fillings *(bidirectional link added in Stage 3!)* |
| **3** | **Cosmetic Dentistry & Smile Designing** | `/services/cosmetic-dentistry-smile-designing/` | **LIVE:** `/2025/08/20/smile-makeovers-cosmetic-dentistry-explained/` | `/teams/dr-nikita-gupta/` | Smile Designing ↔ Veneers ↔ Orthodontics ↔ Scaling *(bidirectional link added in Stage 3!)* |
| **4** | **Dental Crowns & Bridges** | `/services/crowns-bridges/` | *Rewrite needed:* `dental-implants-vs-bridges-pros-and-cons/` | `/teams/dr-ajay-gupta/` | Crowns ↔ Post & Core ↔ Implants ↔ RCT |
| **5** | **Veneers** | `/services/veneers/` | **LIVE:** `/2025/08/20/smile-makeovers-cosmetic-dentistry-explained/` | `/teams/dr-nikita-gupta/` | Veneers ↔ Smile Designing ↔ Dental Fillings |
| **6** | **Orthodontics (Braces & Aligners)** | `/services/orthodontic-treatment/` | *Rewrite needed:* `braces-vs-aligners-which-is-right-for-you/` (`noindex` demo) | Both doctors | Orthodontics ↔ Scaling & Polishing ↔ Smile Designing |
| **7** | **Scaling & Polishing** | `/services/scaling-polishing/` | *Rewrite needed:* `why-regular-dental-checkups-are-essential/` (`noindex` demo) | `/teams/dr-nikita-gupta/` | Scaling ↔ Dental Fillings ↔ FAQs |
| **8** | **Dental Fillings** | `/services/dental-fillings/` | *Future optional guide:* cavity prevention & sensitivity (do not create thin pages) | `/teams/dr-nikita-gupta/` | Fillings ↔ RCT ↔ Scaling & Polishing |
| **9** | **Complete Dentures** | `/services/complete-denture/` | **LIVE:** `/2026/08/07/complete-dentures-in-jaipur-when-do-you-need-them-and-what-to-expect/` | `/teams/dr-ajay-gupta/` | Dentures ↔ Implants ↔ Full Mouth Rehab *(bidirectional link added in Stage 3!)* |
| **10** | **Full Mouth Rehabilitation** | `/services/full-mouth-rehabilitation/` | **LIVE:** `/2025/08/20/the-future-of-dentistry-latest-technology-trends/` (imaging/planning) | `/teams/dr-ajay-gupta/` | FMR ↔ Crowns & Bridges ↔ Implants ↔ Dentures |
| **11** | **Tooth Extraction** | `/services/extraction/` | *Rewrite needed:* `emergency-dental-care-what-to-do-when-pain-strikes/` (`noindex` demo) | `/teams/dr-ajay-gupta/` | Extraction ↔ Implants ↔ Crowns & Bridges ↔ RCT |

### Anti-Cannibalisation Rules
1. **Treatment pages** answer *clinical indications, assessment steps, suitability, limitations, and consultation booking*.
2. **Blog guides** answer *symptoms, comparisons, preparation, recovery timelines, and patient education*.
3. **Do NOT** create duplicate city-keyword pages (e.g., `/root-canal-sanganer/`, `/root-canal-jagatpura/`) or separate articles for trivial keyword variations.
4. **Teeth Whitening** stays excluded from cluster targets until clinic confirms availability.
