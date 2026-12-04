# Pabitra Technology — Design System & Style Guide (`STYLEGUIDE.md`)

## 1. Typography (Single Variable Font)
- **Font Family**: `'Sora'` (self-hosted variable `woff2`, weights `400–700`, Latin subset, `font-display: swap`) loaded via `/fonts/sora-latin.woff2` and CSS variable `--font-main`.
- **Type Scale (`CSS/globals.css`)**:
  - `h1`: `clamp(2.4rem, 4.5vw, 4rem)`, weight `700`, letter-spacing `-0.02em`, line-height `1.15`
  - `h2`: `clamp(1.8rem, 3.2vw, 2.8rem)`, weight `700`, letter-spacing `-0.02em`, line-height `1.2`
  - `h3`: `clamp(1.3rem, 2.2vw, 1.8rem)`, weight `700`, letter-spacing `-0.02em`, line-height `1.28`
  - `body`: `1rem`, line-height `1.7`

## 2. Color System (`CSS/globals.css`)
- **Core Brand**:
  - `--bg-dark-primary`: `#0A192F` (Light mode: `#F4F7FB`)
  - `--bg-dark-secondary`: `#112240` (Light mode: `#E9EFF8`)
  - `--color-primary`: `#00C4FF` (Cyan)
  - `--color-accent`: `#FFD700` (Gold — highlights, stats, icons)
- **Accents & CTA**:
  - `--color-violet`: `#6C5CE7`
  - `--color-pink`: `#FF4DA6`
  - `--color-cta`: `#FF9F1C` (Primary CTA buttons only)
- **Gradients & Glows**:
  - `--gradient-brand`: `linear-gradient(135deg, #6C5CE7 0%, #00C4FF 52%, #FF4DA6 100%)`
  - `--gradient-text`: `linear-gradient(135deg, #00C4FF 0%, #FF4DA6 60%, #FFD700 100%)`
  - `--gradient-border`: `linear-gradient(135deg, rgba(108, 92, 231, 0.75), rgba(0, 196, 255, 0.75), rgba(255, 77, 166, 0.75))`
  - `--glow-cyan` / `--glow-violet`

## 3. Reusable Classes (`CSS/advanced.css`)
- **Sections**: `.pt-section` (`5rem 0` desktop / `3rem 0` mobile), `.pt-section-alt`
- **Cards**: `.pt-card` (`16px` radius, glassmorphism blur, hover lift & cyan/violet glow), `.glass-card`, `.glass-gradient-border`
- **Typography & Badges**: `.pt-gradient-text`, `.pt-badge`, `.pt-eyebrow`
- **Buttons**: `.pt-btn`, `.btn-cta-accent` (shimmer sweep on hover + click ripple), `.pt-btn-pulse`
- **Graphics & Motion**:
  - Inline SVG sprite in `/images/svg/pt-graphics.svg` (`#pt-wave`, `#pt-diagonal`, `#pt-network`, `#pt-icon-web`, `#pt-icon-app`, `#pt-icon-seo`, `#pt-icon-cloud`, `#pt-icon-ai`, `#pt-icon-security`)
  - `.pt-page-hero` + `.pt-orb` (dot-grid + drifting gradient orbs)
  - `.pt-marquee` / `.pt-marquee-track` (CSS-only logo marquee)
  - Reusable inner-page hero template: `components/page-hero.html`

## 4. Build Command
Always edit source files in `html/*.html`, `components/*.html`, `CSS/`, or `JS/`, then run:
```powershell
node build.js
```
