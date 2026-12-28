# Hosting Redirect & Staging Protection Configuration
## Gupta's Dentistree (`https://guptasdentistree.com/`)

**Status:** **PENDING — Apply and verify on actual production host after cutover.**  
*(Do **NOT** rely on GitHub Pages for HTTP `301` redirects or custom `X-Robots-Tag` headers — GitHub Pages only serves static `200` HTML responses.)*

---

## 1. Duplicate Blog Hub Consolidation (`/blog/` → `/blogs/`)

`blog/index.html` currently declares `<link rel="canonical" href="https://guptasdentistree.com/blogs/">` and receives `0` inbound internal links. Once deployed to a real web host, apply **one** of the exact rules below matching your server:

### Option A — Apache / WordPress (`.htaccess`)
```apache
# Place ABOVE WordPress # BEGIN WordPress rules
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteRule ^blog/?$ https://guptasdentistree.com/blogs/ [R=301,L]
</IfModule>
```

### Option B — Nginx
```nginx
location ~ ^/blog/?$ {
    return 301 https://guptasdentistree.com/blogs/;
}
```

### Option C — Cloudflare Pages / Netlify (`_redirects` file at site root)
```text
/blog   https://guptasdentistree.com/blogs/   301!
/blog/  https://guptasdentistree.com/blogs/   301!
```

### Option D — Cloudflare Dashboard (Single Redirect Rule — if proxied)
- **Match:** `(http.request.uri.path eq "/blog" or http.request.uri.path eq "/blog/")`
- **Action:** Dynamic/Static redirect → `https://guptasdentistree.com/blogs/`, Status **`301`**, Preserve query string: Off.

### Post-Deployment Verification Command
```bash
curl -I https://guptasdentistree.com/blog/
# Expect: HTTP/1.1 301 Moved Permanently
# Expect: Location: https://guptasdentistree.com/blogs/
```

---

## 2. Staging Crawler Protection (`tiwariamit1992-hub.github.io/guptasdentistree`)

- **Do NOT put `<meta name="robots" content="noindex">` inside production HTML** (it would block `guptasdentistree.com`!).
- After production cutover, either:
  1. Disable GitHub Pages on the staging repo (**recommended & cleanest**), **OR**
  2. Host staging behind Cloudflare/Netlify with HTTP header:
     ```text
     X-Robots-Tag: noindex, nofollow
     ```

---

## 3. Optional Legacy `noindex` Blog Post Retirements (Apply ONLY After Owner Decision)
If Dr. Ajay Gupta chooses to **retire** (rather than rewrite) any of the 10 lower-priority legacy `2025/08/20/*` demo posts, return **`410 Gone`** (do **not** `301` unrelated demo posts to the homepage!). Example Apache snippet:
```apache
# Replace SLUG with retired post slug only after owner sign-off
# Redirect 410 /2025/08/20/SLUG/
```
