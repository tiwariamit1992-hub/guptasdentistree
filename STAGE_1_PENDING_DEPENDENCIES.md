# Stage 1 Pending Technical Dependencies
## Gupta's Dentistree

These items cannot be completed safely inside a static GitHub Pages repository without external credentials, hosting access, or owner decisions.

---

### 1. Contact & Appointment Form Backend Delivery (**P0 #4 — BLOCKED BY TECHNICAL DEPENDENCY**)
- **Current state:** Both `contact-us/index.html` and `appointment/index.html` run on static GitHub Pages hosting (`tiwariamit1992-hub.github.io`), validate client-side with honeypot + 4-second duplicate-submit cooldown + pop-up fallback, and prepare a pre-filled WhatsApp message to `+91 98286 25984`. **No server-side email, CRM, or database storage exists yet.**
- **What is required:** Choose one real delivery backend and provide credentials/configuration:
  - **Option A — WordPress Contact Form 7 (Recommended if deploying to `guptasdentistree.com` WordPress hosting):** Reconnect existing endpoints `/contact-us/#wpcf7-f2774-p474-o1` and `/appointment/#wpcf7-f2774-p437-o1`, verify SMTP deliverability (`WP Mail SMTP` / authenticated mailbox), and add Turnstile/reCAPTCHA spam protection.
  - **Option B — External Form Backend (if staying static / Cloudflare Pages / Netlify):** Provide a configured Formspree / Web3Forms / Cloudflare Worker endpoint + clinic recipient inbox (`drajaygupta3@gmail.com`) + spam protection key.
- **Safety note:** Never embed SMTP passwords, private API keys, or admin tokens in frontend JavaScript.

### 2. Production Domain Cutover & Staging `noindex` Protection (**P0 #1 — AWAITING LIVE VALIDATION**)
- **Current state:** `index.html` canonical, `og:url`, `og:image`, and all 5 JSON-LD blocks now point to `https://guptasdentistree.com/`.
- **Why staging `noindex` was NOT put in HTML `<meta>`:** Adding `<meta name="robots" content="noindex">` directly inside `index.html` would either block the production site when deployed **or** conflict with the canonical pointing to `https://guptasdentistree.com/`.
- **What is required:**
  - Confirm final hosting destination for `https://guptasdentistree.com/` (WordPress replacement, Cloudflare Pages, Netlify, or GitHub Pages custom domain).
  - If GitHub Pages (`tiwariamit1992-hub.github.io/guptasdentistree/`) stays live purely as a staging preview after cutover, protect it via host-level HTTP header (`X-Robots-Tag: noindex, nofollow` on Cloudflare/Netlify staging) or make the GitHub repo private (if on a paid plan) / remove staging deployment once production launches.

### 3. Missing External Analytics, Search Console & Backlink Tool Access
- **Google Search Console (GSC):** Needed to inspect live index status, validate canonical resolution, monitor `sitemap.xml` processing, and catch crawl errors after deployment.
- **Google Business Profile (GBP) Manager:** Needed to confirm exact rating, review count, `HIG Flats` postal address, hours, and verified photos.
- **Backlink Index (Ahrefs / Semrush / Moz):** Needed to measure true referring domains, anchor distribution, and broken/lost backlinks.

### 4. WordPress Redirects (`301`) & Live Server Files
- GitHub Pages does not execute `.htaccess` or server-side `301` redirects. When deploying to production hosting, configure:
  - `301` redirect from duplicate `/blog/` → `/blogs/` (or vice versa, matching the live WordPress slug).
  - `robots.txt` deployed at `https://guptasdentistree.com/robots.txt` referencing `https://guptasdentistree.com/sitemap.xml`.
  - Optional `410` or `301` decisions for any retired legacy WordPress demo blog posts.
