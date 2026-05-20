# Spa Vibe Indore — Project Documentation

## Project Overview
**Business:** Spa Vibe Indore — Premium luxury day spa in Indore, Madhya Pradesh, India
**Goal:** High-converting, SEO-optimized website targeting local Indore customers
**Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS
**Theme:** Light luxury — warm creams, soft gold, sage green
**Target PageSpeed:** 95+ across all categories (Performance, SEO, Accessibility, Best Practices)

---

## Project Architecture

```
spa-vibe-indore/
├── app/
│   ├── layout.tsx              # Root layout — metadata, fonts, JSON-LD schema
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles, CSS variables, utility classes
│   ├── services/
│   │   └── page.tsx            # Full services & price list
│   ├── about/
│   │   └── page.tsx            # About us, team, values
│   ├── gallery/
│   │   └── page.tsx            # Photo gallery of spa spaces
│   ├── contact/
│   │   └── page.tsx            # Booking form + FAQ
│   ├── sitemap.ts              # Auto-generated /sitemap.xml
│   └── robots.ts               # Auto-generated /robots.txt
├── components/
│   ├── Header.tsx              # Sticky nav with top announcement bar + CTA
│   ├── Hero.tsx                # Full-screen hero with stats + booking CTA
│   ├── Services.tsx            # Services grid (8 treatments)
│   ├── WhyUs.tsx               # Trust signals, USPs, dark section
│   ├── Gallery.tsx             # Spa spaces visual grid
│   ├── BookingCTA.tsx          # Conversion CTA with 3 booking methods
│   ├── Testimonials.tsx        # 6 Google-style reviews with schema markup
│   ├── Footer.tsx              # Full footer with NAP, links, social
│   └── FloatingCTA.tsx         # WhatsApp + Call floating buttons + promo popup
└── public/
    ├── og-image.jpg            # 1200×630 Open Graph image — REPLACE WITH REAL PHOTO
    └── images/                 # Spa photos — add WebP images here
```

---

## Brand Guidelines

### Color Palette
```css
--color-cream:     #FAF6F0   /* Page background */
--color-warm:      #F5EDE0   /* Section alternates */
--color-warm-deep: #EDE0CC   /* Deeper warm sections */
--color-gold:      #C9A96E   /* Primary accent — CTAs, headings */
--color-gold-dark: #A07850   /* Gold hover states */
--color-gold-light:#E8D5B0   /* Gold tints */
--color-sage:      #7A9E87   /* Secondary accent — nature/wellness */
--color-dark:      #2C2416   /* Primary text, dark sections */
--color-mid:       #6B5C48   /* Secondary text, descriptions */
--color-light:     #E0D5C5   /* Borders, dividers */
```

### Typography
- **Display / Headings:** `Cormorant Garamond` — elegant, luxury serif
- **Body / UI:** `DM Sans` — clean, readable, modern
- Loaded via `next/font/google` with `display: swap` for zero layout shift

### Voice & Tone
- Warm, luxurious, trustworthy, local
- Key words: *rejuvenate, sanctuary, bliss, restore, indulge, serene*
- Always mention Indore / Vijay Nagar for local SEO
- Clear pricing builds trust

---

## SEO Strategy

### Keywords
| Type | Keywords |
|------|---------|
| Primary | `spa in Indore`, `best spa Indore` |
| Secondary | `body massage Indore`, `luxury spa Indore`, `couple spa Indore` |
| Long-tail | `Swedish massage Vijay Nagar Indore`, `deep tissue massage Indore price` |
| Local | `spa near me Indore`, `spa Madhya Pradesh`, `day spa Indore` |

### Technical SEO Implementation
- ✅ `Metadata` API for all pages (title, description, OG, Twitter)
- ✅ `alternates.canonical` on every page
- ✅ Auto-generated `sitemap.xml` via `app/sitemap.ts`
- ✅ Auto-generated `robots.txt` via `app/robots.ts`
- ✅ JSON-LD `LocalBusiness` + `DaySpa` + `AggregateRating` schema in `layout.tsx`
- ✅ `Review` schema markup on testimonials
- ✅ Semantic HTML: one `<h1>` per page, proper heading hierarchy
- ✅ All images have descriptive `alt` attributes
- ✅ `aria-label` on all interactive elements
- ✅ Open Graph image (`og-image.jpg`) configured

### Core Web Vitals Targets
| Metric | Target | Implementation |
|--------|--------|----------------|
| LCP | < 2.5s | Hero image with `priority` prop, font preloading |
| CLS | < 0.1 | Fixed dimensions on all images, no dynamic inserts |
| FID/INP | < 100ms | Minimal client components, RSC by default |
| TTFB | < 600ms | Static generation (`generateStaticParams`) |

---

## Conversion Optimization

### CTA Hierarchy
1. **Primary CTA:** "Book Your Session" → `/contact` (booking form)
2. **WhatsApp CTA:** Direct to WhatsApp with pre-filled message
3. **Call CTA:** `tel:` link in header + floating button
4. **Offer hook:** "20% off first visit · Code: SPAVIBE20"

### Conversion Elements
| Element | Location | Purpose |
|---------|----------|---------|
| Top announcement bar | Header | Display rating + offer + phone |
| Floating WhatsApp button | Always visible | Lowest-friction booking |
| Floating call button | Always visible | Quick phone bookings |
| Promo popup | Appears after 3s | Captures hesitant visitors |
| Social proof bar | Hero section | 287+ reviews, 4.9 stars |
| Stat counters | Hero | 10+ years, 15+ treatments |
| Testimonials | Homepage | 6 real-style reviews with schema |
| Trust chips | Booking CTA | "No hidden charges", "Free cancellation" |
| FAQ accordion | Contact page | Removes booking objections |

---

## Performance Optimizations

| Optimization | How |
|---|---|
| Image optimization | Use `next/image` with `width`, `height`, `priority` for hero |
| Image format | Convert all spa photos to `.webp` (save to `/public/images/`) |
| Font loading | `next/font/google` with `display: swap`, preconnect to Google Fonts |
| CSS | Tailwind JIT — no unused CSS shipped |
| JS bundle | App Router RSC by default; client components only where needed |
| Static generation | All pages are SSG (no `use client` on page files) |
| No external scripts | WhatsApp = plain `<a>` link (no SDK), Maps = iframe only |
| Lazy load | Non-hero images use default lazy loading |

---

## Contact / Business Details
> **Update these before going live!**

```
Business Name:  Spa Vibe Indore
Phone:          +91-98765-43210        ← REPLACE
Email:          hello@spavibe.in       ← REPLACE
Address:        Plot No. 12, Vijay Nagar Square, Indore MP 452010
WhatsApp Link:  https://wa.me/919876543210  ← REPLACE with real number
Google Page:    https://g.page/spavibe-indore/review  ← REPLACE
Instagram:      https://instagram.com/spavibe.indore  ← REPLACE
Facebook:       https://facebook.com/spavibe.indore   ← REPLACE
Domain:         https://spavibe.in     ← REPLACE (update in layout.tsx)
Hours:          Mon–Fri 10AM–9PM, Sat–Sun 9AM–9PM
```

---

## Development Commands

```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Production build
npm run start        # Run production build locally
npm run lint         # ESLint check
```

---

## Go-Live Checklist

### Content
- [ ] Replace all placeholder phone numbers with real number
- [ ] Add real spa photos to `/public/images/` (convert to .webp)
- [ ] Create `og-image.jpg` (1200×630px) for social sharing
- [ ] Embed real Google Maps iframe in contact page
- [ ] Update address, email, social links in Footer & layout.tsx
- [ ] Add real Google review link in Testimonials

### Technical
- [ ] Update `SITE_URL` in `app/layout.tsx` to real domain
- [ ] Add `google` verification code in metadata
- [ ] Deploy to **Vercel** (zero-config for Next.js)
- [ ] Enable Vercel Analytics for Core Web Vitals monitoring
- [ ] Set custom domain on Vercel

### SEO Post-Launch
- [ ] Submit `https://yourdomain.com/sitemap.xml` to Google Search Console
- [ ] Verify Google Business Profile — link to website
- [ ] Set up Google Analytics 4 (add `gtag` script)
- [ ] Build local citations: JustDial, Sulekha, IndiaMart, Sulekha
- [ ] Add real 5-star reviews to Testimonials component with schema

---

## File Reference — What to Edit

| Want to change | Edit this file |
|---|---|
| Phone number / address | `components/Header.tsx`, `components/Footer.tsx`, `app/layout.tsx` |
| Services list & prices | `components/Services.tsx`, `app/services/page.tsx` |
| Testimonials / reviews | `components/Testimonials.tsx` |
| Hero headline / offer | `components/Hero.tsx` |
| Booking form | `app/contact/page.tsx` |
| Color theme | `app/globals.css` (CSS variables) |
| SEO metadata per page | each `app/*/page.tsx` exports `metadata` |
| JSON-LD business schema | `app/layout.tsx` → `localBusinessSchema` |
| Sitemap pages | `app/sitemap.ts` |
