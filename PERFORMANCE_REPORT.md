# Performance & Image Optimisation Report — Gupta's Dentistree
**Date:** 26 December 2026

> **Measurement Distinction:** Static local file sizes, image dimensions, and headless Chrome screenshots were **directly measured**. Field Core Web Vitals (**CrUX LCP / INP / CLS**) and live **PageSpeed Insights / Lighthouse** scores are **Unavailable** inside this offline sandbox (`node`/`npx`/Lighthouse not installed and no live production deployment access).

## Static Local Transfer Weight (Representative Pages)

| Page | HTML | CSS | JS | Local Images (Count / Size) | External Imgs Remaining |
|---|---:|---:|---:|---|---:|
| `/` (`index.html`) | 172.7 KB | 40.9 KB | 0 KB *(inline)* | 28 imgs · **6,140.5 KB** *(note: `srcSet` serves 800w on mobile)* | **0** |
| `/our-treatments/` | 34.3 KB | 79.0 KB | 22.3 KB | 14 imgs · **1,220.0 KB** | 1 (`i0.wp.com` hero) |
| `/services/implants/` | 41.5 KB | 79.0 KB | 22.3 KB | 6 imgs · **583.9 KB** | 1 (`i0.wp.com` hero) |
| `/services/root-canal-treatment/` | 43.4 KB | 79.0 KB | 22.3 KB | 6 imgs · **553.8 KB** | 1 (`i0.wp.com` hero) |
| `/teams/dr-ajay-gupta/` | 27.2 KB | 67.8 KB | 22.3 KB | 2 imgs · **87.3 KB** | 2 (`i0.wp.com`) |
| `/2026/08/03/root-canal-.../` | 35.4 KB | 67.8 KB | 22.3 KB | 2 imgs · **87.3 KB** | 5 (`i0.wp.com`) |
| `/contact-us/` | 28.9 KB | 67.8 KB | 22.3 KB | 3 imgs · **219.5 KB** | **0** |

## Improvements Completed in Stage 2
1. **Localized 72 external WebP image references** (eliminating `uditarenatraining-hue.github.io` dependency completely — `0` refs remain).
2. **Added explicit `width` and `height` attributes** across **21 HTML pages** using exact measured PNG/JPG/WebP pixel dimensions (`0` real `<img>` elements missing dimensions on `index.html`), reducing CLS risk without altering display crops or aspect ratios.
3. **Verified lazy loading & priority hints:** Hero images keep `fetchpriority="high"`; below-the-fold treatment/gallery/blog images use `loading="lazy"`; homepage preloads exact variable `.woff2` fonts (`playfair` & `inter`).

## Largest Local Assets Requiring Re-Compression (`cwebp` / Squoosh)
| File | Current Size | Recommended Target |
|---|---:|---:|
| `assets/ref/images-opt/clinic/glass-bead-sterilizer-1600.webp` | **781.9 KB** | ~120–160 KB (q75, max 1200 px) |
| `assets/ref/images-opt/clinic/ultrasonic-instrument-cleaner-1600.webp` | **748.9 KB** | ~120–160 KB (q75, max 1200 px) |
| `assets/ref/images/clinic/doctors-emblem-standing.jpg` | **538.7 KB** | ~150–200 KB WebP (note: already paired with `288 KB` WebP) |
| `assets/hero-patient.jpg` | **508.5 KB** | Unused on current homepage — archive or compress if reused |
| `assets/ref/images-opt/clinic/clinic-exterior-wide-1600.webp` | **411.9 KB** | ~140–180 KB |
| `assets/ref/images/clinic/clinic-tour-6.webp` | **405.6 KB** | ~140–180 KB |
| `assets/ref/images-opt/clinic/fomos-class-b-autoclave-1600.webp` | **354.8 KB** | ~110–150 KB |

## Outstanding Performance Items (Unavailable / Next Step)
- **`i0.wp.com` hotlinks:** Still present on hero backgrounds, legacy gallery photos, doctor bios, and 4 genuine blog articles (offline sandbox cannot download from `i0.wp.com`). Localize and compress to WebP in Stage 3 / local desktop build.
- **Asset re-compression:** Requires `cwebp`, `sharp`, or `ffmpeg` (not installed in this sandbox).
- **CSS consolidation:** Inner pages load `styles.css` + `inner.css` + `master.css` (`79 KB` uncompressed, ~14–16 KB gzipped/brotli on modern hosts — acceptable, can be minified later).
- **Live Lighthouse / PageSpeed Insights:** Run against `https://guptasdentistree.com/` immediately after production deployment to record real lab & CrUX field LCP/INP/CLS.
