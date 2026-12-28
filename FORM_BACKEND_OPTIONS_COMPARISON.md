# Form Backend Options Comparison — Gupta's Dentistree
**Date:** 28 December 2026 | **Status:** **PENDING OWNER DECISION — NOT IMPLEMENTED**

> **Notice:** No backend form delivery service has been configured, assumed, or implemented. Both `contact-us/index.html` and `appointment/index.html` currently retain their existing design, validation, 4-second duplicate-submit cooldown, honest WhatsApp handoff (`+91 98286 25984`), and direct `mailto:` / `tel:` fallbacks.

---

## Side-by-Side Technical Comparison

| Evaluation Criterion | Option 1: WordPress Contact Form 7 + SMTP | Option 2: Hosted Form Service (e.g., Formspree / Web3Forms) | Option 3: Cloudflare Worker + Transactional Email API (e.g., Resend / Postmark / SES) |
|---|---|---|---|
| **Hosting Compatibility** | **Requires WordPress hosting** (`guptasdentistree.com` running PHP + MySQL). Does **NOT** work on GitHub Pages / static hosts. | Works on **any host** (GitHub Pages, Cloudflare Pages, Netlify, or WordPress static export). | Works best with **Cloudflare Pages / Workers** (or custom API subdomain for any static host). |
| **Ongoing Cost** | Plugin free (`CF7` + `WP Mail SMTP`); WordPress hosting + optional transactional SMTP tier (often free tier for low volume). | Free tier usually limited (~50 submissions/month on Formspree); paid plans typically ~\$8–15+/mo for higher limits & attachments. | Cloudflare Workers generous free tier (100k req/day); email provider free tier typically covers small clinic volume cleanly. |
| **Delivery Reliability** | Moderate–High **only when paired with authenticated SMTP** (default PHP `mail()` frequently lands in spam or fails silently). | High — managed delivery infrastructure, built-in logging/inbox dashboard & retry handling. | Very High — direct DKIM/SPF-verified API delivery + custom error logging/fallback possible. |
| **Spam Protection** | Supports **Cloudflare Turnstile** or Google reCAPTCHA v3 + honeypot. | Built-in spam filtering + honeypot + Turnstile/reCAPTCHA options. | Full control: **Cloudflare Turnstile** verification server-side + rate limiting + honeypot. |
| **Data Privacy & Compliance** | Data stays on clinic's own WordPress database (if using Flamingo) & chosen SMTP relay. Full owner control, requires WP security hygiene. | Submissions pass through a third-party SaaS processor (check retention settings, India DPDP / healthcare privacy suitability). | Minimal third-party surface — worker forwards straight to clinic email (`drajaygupta3@gmail.com`) without persisting sensitive patient details unless explicitly stored. |
| **Maintenance Burden** | **Higher** — WP core, PHP, CF7, SMTP plugins require regular security updates & backups. | **Lowest** — zero server code to patch; update endpoint URL only if migrating. | **Low–Moderate** — minimal serverless script, API key rotation & DNS records (SPF/DKIM/DMARC). |
| **Configuration Requirements** | WP admin access, existing form IDs (`f2774-p474-o1`, `f2774-p437-o1`), SMTP credentials, DNS SPF/DKIM, Turnstile keys. | Account signup, recipient email verification, form endpoint URL, optional custom thank-you redirect, Turnstile keys. | Cloudflare account, Worker deployment, email API key stored in **Worker secrets** (never in frontend JS!), DNS SPF/DKIM/DMARC. |
| **Patient Enquiry Handling** | Can auto-email front desk + auto-reply acknowledgement + store backup log in WP (`Flamingo`) + keep optional WhatsApp CTA. | Sends instant email notification + dashboard backup log + clean in-page confirmation; can keep optional WhatsApp button. | Sends instant structured email + custom patient auto-reply + clean JSON success/error state + optional WhatsApp fallback. |

---

## Conditional Recommendation (Pending Confirmed Production Host)
- **If keeping WordPress hosting on `guptasdentistree.com`:** Evaluate **Option 1 (CF7 + authenticated SMTP + Turnstile)** because existing form shortcodes may already exist.
- **If moving to static hosting (Cloudflare Pages / Netlify / GitHub Pages):**
  - Choose **Option 3 (Cloudflare Worker + email API + Turnstile)** for lowest recurring cost, minimal third-party data retention, and strong privacy control (if technical setup access is available), **OR**
  - Choose **Option 2 (hosted form service)** if zero-code maintenance is preferred and third-party privacy terms are acceptable.

**No implementation will occur until the clinic owner confirms (a) final production hosting platform and (b) preferred backend option + credentials/mailbox.**
