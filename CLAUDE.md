# Myrna's Boots 'N' Bits — Claude Code Context

## What is this?
Website for Myrna's Boots 'N' Bits — a country, western, and equestrian retail store in Richmond, VA. Single-page site focused on driving foot traffic (calls + directions).

## Business Details
- **Name**: Myrna's Boots 'N' Bits
- **Address**: 1112 Carmia Way, Richmond, VA 23235
- **Phone**: (804) 794-6774
- **Facebook**: facebook.com/myrnasbootsnbits
- **Established**: September 1974
- **Current location**: 17,000 sq ft showroom, open since June 2003
- **Hours**: Wed/Fri/Sat 11-6, Sun 1-5 (verify with owner)
- **Carries**: English AND western riding apparel, boots, tack, stable equipment, accessories
- **Boot brands**: Ariat, Justin, Tony Lama, Dan Post, Nocona, Twisted X
- **Hat brands**: Stetson, Resistol, Serratelli
- **Also**: Carhartt workwear, Brighton jewelry
- **Competitors**: Bass Pro Shops, Cabela's, Green Top Hunting & Fishing

## Commands
```bash
npm run dev          # Start Vite dev server
npm run build        # Production build to dist/
npm run preview      # Preview production build
```

## Architecture

### Stack
- **Frontend**: Vanilla JS + Tailwind CSS v4 via @tailwindcss/vite plugin
- **Bundler**: Vite
- **Deploy**: GitHub Pages via `.github/workflows/deploy.yml` on push to `master`
- **URL**: https://chacra5162.github.io/Myrnas/

### File Structure
```
index.html              # Main single-page site (Tailwind utility classes)
admin.html              # PIN-gated social posting panel (inline styles, separate)
vite.config.js          # Vite + Tailwind plugin, multi-page input
src/
  main.js               # Entry: imports CSS, initializes all JS modules
  styles/
    app.css             # Single Tailwind entry — @theme, @layer base/components
  js/
    nav.js              # Scroll effect, hamburger, mobile drawer, focus trap
    reveal.js           # IntersectionObserver scroll-in animations
    lightbox.js         # Gallery lightbox (keyboard nav, focus trap)
    back-to-top.js      # Scroll-throttled back-to-top button
    announcement.js     # Dismissible bar with sessionStorage persistence
    contact-form.js     # Client-side validation with ARIA error association
    newsletter.js       # Email validation + success state
public/
  favicon.svg           # SVG favicon (MB monogram)
  site.webmanifest      # PWA-lite manifest
  robots.txt
  404.html              # Branded 404 page
```

### Design System
- **Fonts**: Oswald (display/headings), Source Sans 3 (body)
- **Palette**: Black (#1A1A1A) + white + single accent rust (#B7603F)
- **Aesthetic**: Ariat/Carhartt-inspired — bold condensed uppercase headings, maximal whitespace, no ornament
- **Mobile**: Sticky bottom CTA bar (Call + Directions)

### Key Sections (page order)
1. Announcement bar (hours + phone, dismissible)
2. Nav (fixed, phone in desktop header)
3. Hero (full-screen, Call + Directions CTAs)
4. Value props (50+ years, 17K sq ft, 11 brands, 4.5 stars)
5. About + "What Sets Us Apart"
6. Shop categories (5 cards)
7. Brands strip
8. Testimonials (3 cards — PLACEHOLDER)
9. Location (Google Maps embed + hours + dual CTA)
10. FAQ (5 accordion items — PLACEHOLDER)
11. Contact (phone/address/hours + form)
12. Newsletter signup
13. Footer

## Conventions
- No emojis anywhere on the site
- Tailwind utility classes in HTML, minimal custom CSS in app.css
- All fabricated content marked with `<!-- PLACEHOLDER -->` comments
- Phone number appears in: nav, hero CTA, announcement bar, contact section, mobile CTA, JSON-LD
- `has-announcement` class on body controls nav offset

## Placeholder Content (needs real data)
- About section copy
- Testimonial quotes and names
- FAQ answers
- Business email address
- Instagram handle
- Gallery photos (section currently removed)
- Hours need owner verification

## JCodeMunch
- Repo identifier: `Chacra5162/Myrnas`
- 10 files indexed, 15 symbols
