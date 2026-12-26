# Remaining Issues Register — Post Stage 2
## Gupta's Dentistree

Only allowed status labels used: `FIXED AND VERIFIED`, `FIXED, AWAITING LIVE VALIDATION`, `PENDING CLINIC APPROVAL`, `BLOCKED BY TECHNICAL DEPENDENCY`, `NOT REPRODUCED`.

| Priority | Affected URL(s) | Issue | Status | Required Action | Dependency |
|---|---|---|---|---|---|
| **P0** | `/contact-us/`, `/appointment/` | No server-side form submission backend (WhatsApp handoff only) | **BLOCKED BY TECHNICAL DEPENDENCY** | Reconnect WordPress CF7 (`f2774-p474-o1`, `f2774-p437-o1`) or configured Formspree/Worker endpoint + SMTP/spam protection | Hosting / backend access |
| **P0** | `/` (`index.html`) | Live canonical & `robots.txt` validation on production domain | **FIXED, AWAITING LIVE VALIDATION** | Deploy to `https://guptasdentistree.com/` and verify in GSC URL Inspection + protect staging host via `X-Robots-Tag` | Production cutover |
| **P1** | `/blog/` → `/blogs/` | Duplicate WordPress blog hub needs server-side HTTP `301` redirect | **BLOCKED BY TECHNICAL DEPENDENCY** | Configure `301` rule in `.htaccess` / Nginx / Cloudflare (GitHub Pages cannot run `301`) | Production web server |
| **P1** | Inner pages (`i0.wp.com` URLs) | External WordPress/Jetpack image hotlinks remaining | **BLOCKED BY TECHNICAL DEPENDENCY** | Download original files outside sandbox, rename cleanly, convert to WebP, add `width`/`height` | Network download / build machine |
| **P1** | `assets/ref/images-opt/clinic/*` | Heavy WebP/JPG assets (355–782 KB) | **BLOCKED BY TECHNICAL DEPENDENCY** | Re-compress with `cwebp` / Squoosh / `sharp` to ~120–180 KB | Image compression tool |
| **P1** | Homepage vs. inner pages | Two slightly different palettes (`#123B40/#FAF8F3/#C6A77A` vs `#0F4C4C/#FAFBF9/#B8DED3`) | **PENDING CLINIC APPROVAL** | Choose one unified palette for Stage 3 without altering approved layouts | Owner design sign-off |
| **P1** | Website, schema, Justdial, KiviHealth | Address `"HIG Flats"` discrepancy & landmark confirmation | **PENDING CLINIC APPROVAL** | Confirm canonical postal address & update directories identically | Dr. Ajay Gupta |
| **P1** | Sitewide | Teeth Whitening availability (`12` vs `13` treatments) | **PENDING CLINIC APPROVAL** | Confirm if offered; if yes, approve clinical page content | Clinic owner |
| **P1** | `robots.txt` (training crawlers) | `GPTBot`, `Google-Extended`, `ClaudeBot` paused conservatively | **PENDING CLINIC APPROVAL** | Confirm whether clinic wants AI training bots allowed or blocked | Clinic owner policy |
| **P2** | `2025/08/20/*` (14 legacy URLs) | Legacy `"Dentistry of Miami"` / `"Oral-B"` demo articles (`noindex`) | **PENDING CLINIC APPROVAL** | Decide per URL: dentist-reviewed rewrite (top 4 first) vs. `410`/`301` retirement | Dentist input |
| **P2** | `teams/*`, `index.html` | RSDC reg numbers, Associate Professor college name, Dr. Nikita years, exact GBP rating/count, operatory specs | **PENDING CLINIC APPROVAL** | Supply verified facts before adding to bios/schema (`CLINIC_FACTS_REQUIRING_APPROVAL.md`) | Dr. Ajay & Dr. Nikita Gupta |
| **P2** | 41 inner pages + treatment pages | `be-human` polish: `"Navigate directly..."` ×41, `not only...but also` ×1, `vital` ×1, excess em-dashes | **PENDING CLINIC APPROVAL** | Scheduled for Stage 3 editorial refinement | Content pass |
| **P2** | `/faqs/`, `/privacy-policy/`, `/terms-and-conditions/` | Short/long meta descriptions (`faqs/` 165 ch; legal 66–72 ch) | **PENDING CLINIC APPROVAL** | Tighten meta descriptions in Stage 3 | None |
| **P3** | Site root (`/llms.txt`) | Optional AI discovery summary file absent | **PENDING CLINIC APPROVAL** | Create after verified clinic facts & canonical domain cutover | Facts locked |
| **P3** | Footer / `sameAs` | Permanent Facebook page slug (replacing `/share/1CvQotHN1L/`), LinkedIn/YouTube URLs | **PENDING CLINIC APPROVAL** | Provide permanent URLs | Clinic owner |
| **P3** | Production URLs | Live Lighthouse / PageSpeed Insights / Rich Results Test / CrUX checks | **BLOCKED BY TECHNICAL DEPENDENCY** | Run post-deployment on `https://guptasdentistree.com/` | Live domain & tools |
