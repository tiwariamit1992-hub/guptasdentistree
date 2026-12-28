# Colour Palette Consistency Report — Option A Implemented
## Gupta's Dentistree (`https://guptasdentistree.com/`)

**Date:** 28 December 2026 | **Status:** **FIXED AND VERIFIED LOCALLY**  
**Approved Decision:** **Option A** — preserve the approved homepage (`index.html`) 100% visually untouched; update inner-page shared design tokens to match the homepage palette.

---

## 1. Exact Token Mapping Applied (`styles.css :root`)

| CSS Variable | Previous Inner Value | **New Option A Value** | Semantic Role & Restraint Rule |
|---|---|---|---|
| `--color-primary` | `#0F4C4C` | **`#123B40`** | Primary dark teal (headers, footer, primary buttons, strong borders) |
| `--color-primary-dark` | `var(--color-primary)` | **`#0D2D31`** | Primary hover teal (darker hover states, active links) |
| `--color-accent-dark` | `#286B5E` | **`#0D2D31`** | Active/checkmark/emphasis teal (high WCAG contrast on white/ivory) |
| `--color-bg` | `#FAFBF9` | **`#FAF8F3`** | Warm ivory main page background (matches homepage) |
| `--color-accent` | `#DCEBE5` | **`#E9F2EF`** | Soft surface (alternating sections, hero leaf/curve SVG tints) |
| `--color-secondary` | `#B8DED3` | **`#DCE5E2`** | Soft border-mist *(intentionally NOT mapped to gold so large fills/curves never turn gold)* |
| `--color-border` | `#E3EAE7` | **`#DCE5E2`** | Consistent card/form/divider borders |
| `--color-text` | `#263238` | **`#243238`** | Primary body text |
| `--color-text-secondary` | `#667477` | **`#526168`** | Secondary supporting text |
| `--color-gold` *(new)* | — | **`#C6A77A`** | Muted gold accent — **sparingly** (eyebrow dot, `.quick-answer-box` left border, subtle hairline above `.helpful-resources`) |
| `--color-gold-dark` *(new)* | — | **`#8A6B3F`** | Dark gold accent — reserved sparingly for accessible accent text |
| `--shadow-sm/md/dropdown` | `rgba(15, 76, 76, …)` | **`rgba(18, 59, 64, …)`** | Shadows harmonized to `#123B40` |

## 2. Files Modified
- `styles.css` (`?v=7` cache-buster across all 45 inner pages) — `:root` tokens + 3 hardcoded `#FAFBF9` + restrained gold accents (`.eyebrow::before`, `.helpful-resources` top hairline, `.quick-answer-box` left border).
- `master.css` (`?v=5`) — replaced 8 hardcoded fallback hexes.
- `inner.css` — updated `rgba(15, 76, 76, …)` shadow tint.
- **All 45 inner HTML pages** — updated `<meta name="theme-color" content="#0F4C4C">` → `#123B40`, inline hero SVG fills (`#DCEBE5` → `#E9F2EF`, `#B8DED3` → `#DCE5E2`), and cache-busters (`styles.css?v=7`, `master.css?v=5`).
- **`index.html`:** **Zero colour, spacing, typography, layout, or imagery changes.**

## 3. Verification
- Old palette hexes remaining in `styles.css`, `inner.css`, `master.css`: **`0`**
- Old `<meta name="theme-color" content="#0F4C4C">` remaining in HTML: **`0`**
- Contrast check (computed ratios): `#123B40` on `#FFFFFF` ≈ **12.2:1**; `#243238` on `#FAF8F3` ≈ **12.4:1**; `#526168` on `#FFFFFF` ≈ **6.4:1**; `#526168` on `#FAF8F3` ≈ **6.0:1** — all comfortably exceed WCAG 2.2 AA (`4.5:1`).
- Large background areas painted muted gold: **`0`**.
