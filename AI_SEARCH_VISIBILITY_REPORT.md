# AI Search & Public Visibility Report — Gupta's Dentistree
**Date Tested:** 26 December 2026  
**Testing Tool / Platform Used:** **Web Search with Grounded Synthesis (`search_web`)** — *live interactive sessions inside ChatGPT, Gemini UI, Perplexity UI, and Claude UI were **NOT** available in this sandbox and are therefore not claimed as tested.*

---

## Recorded Public Grounded-Search Tests

| Query Tested | Clinic Appears? | Accuracy of Returned Information | Sources Cited / Observed | Competitors Mentioned | Errors / Omissions Spotted |
|---|---|---|---|---|---|
| `"Gupta's Dentistree" Jaipur location dentists treatments` | **Yes** (primary entity) | **Mostly accurate** — identifies Pratap Nagar, Jaipur; Dr. Ajay Gupta (Prosthodontist & Implantologist); Dr. Nikita Gupta (Cosmetic & Root Canal Specialist); core services. | `guptasdentistree.com`, `kivihealth.com`, `justdial.com`, `wheree.com`, `theglobaldentalcare.com` | None in this brand query | **2 notable errors:** (1) includes **`HIG Flats`** from Justdial/KiviHealth while website omits it; (2) cites unrelated `theglobaldentalcare.com` and mentions **`teeth whitening/bleaching`** & **`pediatric dental care`** unconfirmed on current 12-treatment site. |
| `Where can someone find a dentist in Pratap Nagar Jaipur?` | **Yes** (#2 bullet in synthesized answer!) | **Minor spelling error** — states Dr. Ajay Gupta and **`Dr. Nitika Gupta`** (misspelled `"Nitika"` instead of `"Nikita"`). Mentions RCT and smile design. | `guptasdentistree.com` (plus Justdial, Practo, KiviHealth for directory guidance) | **Clove Dental** (Pratap Nagar), **Sapphire Dental Hospital**, **Pushpanjali Dental Clinic**, **Molar Support Dental Clinic**, **Dr. Smile Complete Dental Solution** | Missing Dr. Ajay Gupta's **MDS Prosthodontist & Implantologist** specialty, missing exact Sector 3 street address, and misspells **Nikita → Nitika**. |
| `best dental clinic dentist Pratap Nagar Sanganer Jaipur` *(Stage 0 search)* | **No** (did not appear in synthesized top 5) | N/A | `clovedental.in`, `justdial.com`, `pushpanjalidentalclinic.com`, `dentee.com`, `drgauraventdental.com` | Urmil Dental Hospital, Clove Dental, Pushpanjali Dental Clinic, Yoganta Maxillofacial, Sapphire Dental Hospital | Opportunity gap: local competitors emphasize clear specialty positioning + established multi-platform directory consistency. |

---

## Key GEO Takeaways & Action Items
1. **Entity spelling consistency:** Ensure `"Dr. Nikita Gupta"` (never `"Nitika"`) appears identically across all external directories (`Justdial`, `Practo`, `KiviHealth`, `Magicpin`, `GBP`) and schema `Person` profiles.
2. **Third-party source contamination:** Because `theglobaldentalcare.com` surfaced alongside Gupta's Dentistree brand queries, strengthening canonical domain authority (`https://guptasdentistree.com/`) + `Dentist` / `Person` schema + official `sameAs` profiles helps AI systems rely on official clinic pages instead of third-party aggregators.
3. **Directory NAP & services alignment:** Confirm `"HIG Flats"` and `"Teeth Whitening"` availability so AI answers stop pulling conflicting service lists from Justdial/WordPress snippets.
4. **Live AI platform re-test needed (post-launch):** After deploying Stages 1–3 to `https://guptasdentistree.com/`, manually test the 5 target prompts inside **ChatGPT Search**, **Perplexity**, **Gemini**, and **Google AI Overviews** and log dated screenshots/citations.
