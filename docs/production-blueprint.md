# Blisstech Solutions Website — Production Redesign & Migration Blueprint

**Domain:** `https://blisstechsolutions.in/`  
**Version Control & CI/CD:** GitHub (`blisstechsolutions.github.io` repository)  
**Production Hosting:** VPS (Nginx + SSL) deployed automatically from GitHub  
**Status:** Approved to Build — Production Master Specification  
**Date:** December 10, 2026  

> This master blueprint consolidates all verified findings from [website-audit-report.md](./website-audit-report.md), the layout/architecture plan from [modernization-proposal.md](./modernization-proposal.md), and management's final decisions (Razorpay removal, VPS hosting via GitHub, and Brand SEO goals).

---

## 1. Management Decisions & Scope Lock

| # | Decision | Implementation Requirement |
| --- | --- | --- |
| **1** | **Remove Razorpay Completely** | Remove the *Payment & Onboarding Support* section (`index.html:380–399`), its CSS (`style.css:1816–1967`), its images (`payment_img.png`, `Wallet.gif`, `payment_icon.png`), *Card 3 (`Blisstech Solutions × Razorpay`)* in `feed.html:1684–1726` + `feed_card3.png`, and replace `"(e.g., Razorpay)"` in Terms of Service with `"third-party payment gateway"`. |
| **2** | **Host on VPS Using GitHub for Version Control** | Use GitHub (`staging` + `main` branches) as source of truth. Build with **GitHub Actions** and deploy automatically via SSH/`rsync` to the **VPS (Nginx)** with HTTPS (Let's Encrypt), Gzip/Brotli, caching, clean URLs, and `301` redirects from old `.html` routes. |
| **3** | **SEO-First Multi-Page Architecture** | Fix Google search snippets, build dedicated indexed pages + Sitelinks for `"blisstech solutions"`, rank Top 3 for `"blisstech"` (and typos like `"biisstech"`), and maximize visibility for `"bliss"` variants (with realistic global expectations documented in Section 5). |
| **4** | **Zero-Downtime Safe Rollout** | Never touch live DNS/production until `staging` preview passes full QA (forms, mobile, Lighthouse, redirects, copy, legal). |

---

## 2. Modern Tech Stack (Production Standard)

| Layer | Technology | Why This Stack for Production |
| --- | --- | --- |
| **Framework** | **Astro** *(Static / Hybrid Output)* | Ships **zero unused JS** by default (instant loads & top Google Core Web Vitals), built-in `astro:assets` WebP/AVIF image optimization, native Markdown/JSON Content Collections for Careers & Feeds, and easy component reuse. |
| **Interactive Islands** | **TypeScript + Preact/React** *(only for interactive widgets)* | Used strictly where needed: Contact Form, Newsletter Form, Chatbot Assistant, Career Filters, Feed Search/Tabs, and Testimonial Slider. |
| **Styling** | **Tailwind CSS** | Replaces 5,187 lines of conflicting CSS + removes Bootstrap `5.3.8` bloat and class collisions (`.container`, `.card`, `.modal`, `.badge`). |
| **Forms & Chatbot Backend** | **Google Apps Script** *(existing)* | Preserves existing Google Sheets lead capture workflows with proper CORS/response handling, loading states, and validation. *(Can optionally move to a VPS API endpoint later without UI changes.)* |
| **Web Server & Hosting** | **VPS + Nginx + Certbot (HTTPS)** | Full control over clean URLs, `301` redirects, security headers, compression, and staging subdomains. |
| **CI/CD** | **GitHub Actions** | Automated `npm run build` + typecheck + deploy to VPS on merge. |

---

## 3. Design System: Fonts, Colors & UI Standards

### 3.1 Typography
Replaces inconsistent `Poppins` / unloaded `Montserrat` & `Inter` / subpage `sans-serif`:
- **Headings (`h1`–`h3`):** **Plus Jakarta Sans** (`600`, `700`) — clean, geometric, modern B2B tech/SaaS look.
- **Body, Forms & UI (`p`, `input`, `button`):** **Inter** (`400`, `500`, `600`) — crisp legibility across mobile screens, forms, and cards.
- Self-hosted via `@fontsource/plus-jakarta-sans` and `@fontsource/inter` (eliminates external Google Fonts network lag and layout shift).

### 3.2 Standardized Brand Palette
- **Primary CTA / Brand Accent:** Blisstech Orange (`#E68133` → `#C9302E` gradient)
- **Secondary Accent:** Teal (`#0AAC9D`) for product highlights (Servoji / BlissMeeting) & badges
- **Background Surfaces:** Pure White (`#FFFFFF`) & Soft Slate (`#F8FAFC`) — removes `body { background: lightyellow; }` bleed
- **Text Hierarchy:** Deep Slate (`#0F172A`) for headings, Muted Slate (`#475569`) for body (WCAG AA compliant)
- **Dark Surface (Footer / Highlight Cards):** Deep Charcoal (`#0B0F19`)

---

## 4. Multi-Page Sitemap & Content Migration Map

Splits the 15-section single page (`index.html`, 2,115 lines) into focused, fast, SEO-indexed routes so **zero existing content is lost** (except Razorpay, which is intentionally removed).

| Page | URL Route | Legacy Source Mapped Here | Key Sections & Features |
| --- | --- | --- | --- |
| **Home** | `/` | `index.html` (Hero, Recognition strip, Flagship, Services, Aozoom, Testimonials, Newsletter) | **1.** Hero (*"Build Smart. Support Lean. Scale Fast."*)<br>**2.** Trust Strip (Startup India & MSME badges)<br>**3.** Flagship Products Preview (Servoji & BlissMeeting)<br>**4.** Core Services Grid (3×2 static grid — replaces auto-moving carousel)<br>**5.** Featured Client Case Study (Aozoom — using `.webp` & mobile-safe layout)<br>**6.** Testimonials Slider (all 4 dots visible + swipe sync)<br>**7.** CTA Banner + Newsletter |
| **Services** | `/services` | `index.html` (Services, Foundation & Infrastructure, Growth & Optimization, Maintenance & Evolution) | Full breakdown of App/Web/UI-UX/Consulting/Prototyping/Graphic Design, Foundation & Infrastructure (4 pillars), Growth & Optimization (UI/UX with AI, Ecommerce Tech Help), Maintenance & Evolution + *"Talk to Our Team"* CTA |
| **About & Products** | `/about` | `index.html` (Vision, Flagship, Core Values, Recognition, Expanding Network) | Our Vision, deep dive on Servoji & BlissMeeting, 6 Core Values (Teamwork, Innovation, Goals, Honesty, Quality, Customers), Startup India & MSME Recognition, Expanding Network |
| **Investors** | `/investors` | `index.html` (Partner With Us, Investor Corner, Footer Investment Bar) | Partner With Us, Investor Corner (*1st & Last Round – Strategic Partners Only*), direct contact (`investor-relations@blisstechsolutions.in`) |
| **Careers** | `/careers` *(301 from `/career.html`)* | `career.html` | Team stats (*"1 Country"* grammar fixed), Why Work With Us (typos fixed), **working** Location & Job Type filters, expandable Job Details (`See More`), Resume mailto CTA (`hradmin@blisstechsolutions.in`) |
| **Feeds / News** | `/feeds` *(301 from `/feed.html`)* | `feed.html` | **Working** Category tabs (`All News`, `Product Updates` — Razorpay card removed), **live** Search `<input>`, accurate counts, individual post pages (`/feeds/<slug>`) |
| **Contact** | `/contact` | `index.html` (Get in Touch Form + Footer Contact details) | Contact Form supporting **both India & international users** (State optional/text outside India, valid default Country), phone/email/address, CIN (`U62013DL2024PTC437479`) |
| **Privacy Policy** | `/privacy-policy` | Legal Modal in all 3 files | Dedicated crawlable URL (fixes `"Blissstech"` typo, spacing, and address consistency) |
| **Terms of Service** | `/terms` | Legal Modal in all 3 files | Dedicated crawlable URL (removes AI draft note, fixes `"Blissstech"` typo, generalizes payment gateway wording, fixes `mailto:` links) |
| **404 Page** | `/404` | *(New)* | Branded error page with quick links back to Home, Services, Contact |

> **Global Persistent Components (on every page):**
> - **Navbar:** Logo (`alt="Blisstech Solutions"`), links to Home, Services, About, Investors, Careers, Feeds, and `Contact Us` CTA (`/contact`), keyboard-accessible mobile `<button>` menu.
> - **Footer:** Brand summary, Company links, working Services links (pointing to `/services#<section>` — no dead `#` links), Contact info, Startup India & MSME logos, direct links to `/privacy-policy` & `/terms`, Investor bar, Copyright `© 2026 Blisstech Solutions Pvt. Ltd.`.
> - **Chatbot Widget (`#qa-side-panel`):** Clean TypeScript component with fixed phone/email validation, no dead controls, and no leftover extension attributes.

---

## 5. SEO & Search Ranking Strategy (Production Checklist)

Based on the live Google search screenshot for `"blisstech solutions"` (which currently shows `"Blisstech Solutions Website"` and pulls footer text because `<meta name="description">` is missing):

### 5.1 Target: `"blisstech solutions"` (Dominate Page 1 + Multiple Pages / Sitelinks)
1. **Unique `<title>` & `<meta name="description">` per route:**
   - Home: `Blisstech Solutions — Digital Tech Services & SaaS Products`
   - Services: `Services — App, Web, UI/UX & Infrastructure | Blisstech Solutions`
   - About: `About Us & Products (Servoji, BlissMeeting) | Blisstech Solutions`
   - Careers: `Careers at Blisstech Solutions | Join Our Tech Team`
   - Feeds: `News & Product Updates | Blisstech Solutions`
   - Contact: `Contact Blisstech Solutions | New Delhi, India`
2. **Structured Data (JSON-LD) on every page:**
   - `Organization` schema (`name: "Blisstech Solutions Pvt. Ltd."`, `alternateName: ["Blisstech", "Bliss", "Bliss Tech"]`, `url: "https://blisstechsolutions.in"`, `logo`, `address`, `contactPoint`, `sameAs` linking LinkedIn, Instagram, Facebook, `servoji.com`, `blissmeeting.com`).
   - `WebSite` + `SiteNavigationElement` + `BreadcrumbList` schemas to encourage **Google Sitelinks**.
3. **Technical SEO & Indexing:**
   - Canonical tags (`<link rel="canonical">`) on every page
   - Open Graph (`og:*`) + Twitter Cards with custom preview banner (`og-image.jpg`)
   - Auto-generated `sitemap-index.xml` + `robots.txt`
   - Submit `sitemap.xml` in **Google Search Console** after launch and request indexing of all new routes
   - Set up / verify **Google Business Profile** for the New Delhi office (generates Google Knowledge Panel for `"blisstech solutions"`).

### 5.2 Target: `"blisstech"` (Top 3 Rank) & `"biisstech"` (Typo)
- Fix `"Blissstech"` typo everywhere so Google associates one exact brand token: **Blisstech**.
- Include `"Blisstech"` in `<title>`, `<h1>`, image `alt` texts, and Schema `alternateName`.
- Cross-link back to `https://blisstechsolutions.in/` from **Servoji** (`servoji.com`), **BlissMeeting** (`blissmeeting.com`), **Aozoom** (`aozoom.in`), LinkedIn, Instagram, and Facebook. *(Google automatically spell-corrects `"biisstech"` to `"blisstech"`.)*

### 5.3 Target: `"bliss"` (Realistic Expectation & Action Plan)
- **Important Production Reality Note:** Bare `"bliss"` is a high-competition global dictionary word (spa, skincare, retail, apps worldwide). On-page SEO alone cannot guarantee Top 3 globally for a single dictionary word without sustained domain authority and backlinks.
- **What we will implement:** Add `"Bliss"` and `"Bliss Tech"` in Schema `alternateName` + natural brand context, optimize local/regional signals (`New Delhi, India`, `facebook.com/indbliss`), and target high-intent phrases like **`"bliss tech"`**, **`"bliss tech solutions"`**, and **`"bliss solutions delhi"`**.

---

## 6. VPS + GitHub Deployment Architecture

### 6.1 Branch & Deployment Flow
```text
Developer commits to feature branch
        │
        ▼ (Pull Request + Review)
  [ staging branch ] ──► GitHub Actions builds ──► Deploys to staging.blisstechsolutions.in (Manager QA)
        │
        ▼ (Manager Approves)
   [ main branch ]   ──► GitHub Actions builds ──► Deploys to blisstechsolutions.in (Production VPS)
```

### 6.2 Nginx Server Configuration Checklist (On VPS)
- Serve static `dist/` folder with `try_files $uri $uri/ $uri.html =404;`
- Permanent **`301` redirects** so existing indexed URLs & bookmarks never 404:
  - `/career.html` → `/careers`
  - `/feed.html` → `/feeds`
  - `/index.html` → `/`
- Enforce **HTTPS** (Let's Encrypt Certbot) + `http://` → `https://` redirect + canonical `www` vs non-`www` redirect (`www.blisstechsolutions.in` → `blisstechsolutions.in` or vice versa — pick one!).
- Enable **Gzip / Brotli** compression and `Cache-Control` headers (`1 year immutable` for hashed `_astro/*` assets, short cache for HTML).
- Security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`).

---

## 7. Production Folder Structure

```text
blisstechsolutions.github.io/
├── .github/
│   └── workflows/
│       ├── deploy-staging.yml      # Builds & rsyncs `staging` branch -> VPS staging dir
│       └── deploy-prod.yml         # Builds & rsyncs `main` branch -> VPS prod dir
├── deploy/
│   └── nginx.conf                  # Reference Nginx config (301 redirects, SSL, cache, gzip)
├── public/
│   ├── robots.txt                  # Crawl rules + Sitemap URL
│   ├── favicon.png                 # Favicon across all routes
│   └── og-image.png                # Social share preview card (1200x630)
├── src/
│   ├── assets/
│   │   └── images/                 # ONLY used, compressed WebP/PNG/SVG assets (< 2 MB total)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.astro        # Shared accessible navigation bar
│   │   │   ├── Footer.astro        # Shared footer (no Razorpay, valid links)
│   │   │   └── ChatbotWidget.tsx   # Fixed Q&A widget (valid phone/email, no dead bars)
│   │   ├── home/
│   │   │   ├── Hero.astro
│   │   │   ├── TrustStrip.astro    # Startup India & MSME badges
│   │   │   ├── FlagshipProducts.astro
│   │   │   ├── ServicesGrid.astro  # 6 service cards (accessible alt, static responsive grid)
│   │   │   ├── AozoomShowcase.astro
│   │   │   └── Testimonials.tsx    # 4-dot synced slider
│   │   ├── forms/
│   │   │   ├── ContactForm.tsx     # India + International support, loading lock, honeypot
│   │   │   └── NewsletterForm.tsx
│   │   ├── careers/
│   │   │   └── JobBoard.tsx        # Working Location/Type filters + expandable details
│   │   └── feeds/
│   │       └── FeedExplorer.tsx    # Working Category tabs + live search + accurate counts
│   ├── content/
│   │   ├── config.ts               # Zod schemas validating job & feed frontmatter
│   │   ├── jobs/                   # Markdown/JSON job postings
│   │   └── feeds/                  # Markdown/JSON news articles (BlissMeeting, Servoji, etc.)
│   ├── layouts/
│   │   └── BaseLayout.astro        # Clean <head>, SEO meta, JSON-LD, self-hosted fonts
│   ├── pages/
│   │   ├── index.astro             # /
│   │   ├── services.astro          # /services
│   │   ├── about.astro             # /about
│   │   ├── investors.astro         # /investors
│   │   ├── careers.astro           # /careers
│   │   ├── feeds/
│   │   │   ├── index.astro         # /feeds
│   │   │   └── [slug].astro        # /feeds/<article>
│   │   ├── contact.astro           # /contact
│   │   ├── privacy-policy.astro    # /privacy-policy
│   │   ├── terms.astro             # /terms
│   │   └── 404.astro               # /404
│   └── styles/
│       └── global.css              # Tailwind CSS + brand tokens
├── astro.config.mjs                # Site URL, sitemap integration, image optimization
├── package.json
└── tsconfig.json
```

---

## 8. All Verified Audit Fixes Included in This Rebuild

Every bug, typo, performance issue, and accessibility gap found during the audit is resolved by this rebuild:

1. **Performance (< 2 MB total page weight vs. 55.55 MB today):**
   - Compress and convert `service-img1..6.jpg` (~47 MB) and `hero_img.png` (2.08 MB) to responsive WebP.
   - Use WebP for Aozoom showcase (`aozoom-mobile.webp`, `aozoom-dashboard.webp`).
   - Delete ~11.5 MB of dead repository files (root `aozoom-mobile.png`, `foundation_line.pdf`, duplicate `Mentoria da Plenitude.gif`, unused `team-member*.png/.jpg`, `mind_icon.*`, `payment_icon.png`, `Wallet.gif`, `payment_img.png`, `feed_card3.png`, etc.).
2. **Forms & Chatbot:**
   - State field becomes a dropdown for India and optional text/hidden for other countries.
   - Default Country properly initialized; `showAlert` applies success/error styles cleanly; submit button disables while sending; honeypot field blocks basic spam.
   - Chatbot trims phone input before prepending country code, validates email, removes `fdprocessedid` and dead `#qa-static-bar` / `#chatIcon` code.
3. **Interactive Subpages:**
   - Working Career filters (Location + Job Type) and expandable `"See More"` job descriptions.
   - Working Feed category tabs, live keyword search `<input>`, accurate counts, and clickable article pages.
4. **Copy & Legal Fixes:**
   - Replace `"techCorp"` → `"Blisstech Solutions"`.
   - Remove AI prompt paragraph from Terms of Service (`"This version is more detailed..."`).
   - Fix `"Blissstech"` → `"Blisstech"`, `"millians"` → `"millions"`, `"1 Countries"` → `"1 Country"`, `"comprehensive"` → `"Comprehensive"`, `"Onsite"` → `"On-site"`.
   - Fix all missing spaces after periods (`workspace.Stay`, `gate.fast`, `solutions.this`, legal spacing) and broken `mailto:` links.
   - Standardize `"BlissMeeting"`, `"Visit"`, `"Graphic Designing"`.
5. **Accessibility & HTML Validity:**
   - Single `<h1>` per page, `<main>` landmark, matching `<label for>` + `id` attributes, `<button>` controls for menu/slider/modals, `alt` text on all images, `rel="noopener noreferrer"` on external `target="_blank"` links, zero duplicate IDs or duplicate `class` attributes.

---

## 9. Confirmations Needed Before Final Go-Live

Before switching `blisstechsolutions.in` to production on the VPS, confirm these 4 items with management:

1. **Official Registered Office Address:** Footer currently says `55, 3rd Floor, Lane-2, Westend Marg, Saidulajab, Gadaipur, New Delhi – 110030`, while Privacy Policy says `5, Second Floor, Lane 2...`. Which one is officially registered?
2. **Open Job Role Details:** Is the *Business Developer* role (`Date: 20/11/2025`) still active, what should the updated posting date be, and what full responsibilities/requirements should appear under `"See More"`?
3. **Feeds Content:** After removing the Razorpay post, only 2 posts remain (`BlissMeeting` and `Servoji`). Should we launch with those 2 posts (and count `2`) or add 1–2 new posts (e.g., *Aozoom Client Project* or *Company Milestone*)?
4. **VPS & DNS Access:** Confirm VPS OS/Nginx access, SSH deploy key setup for GitHub Actions, preferred canonical domain (`https://blisstechsolutions.in` vs `www`), and whether to add Google Analytics 4 / Search Console verification tags.

---

## 10. Pre-Launch QA Gate (Must Pass 100% Before Going Live)

- [ ] `npm run build` & `astro check` pass with **0 errors / 0 TypeScript warnings**
- [ ] All pages tested on Desktop (`1440px`), Laptop (`1280px`), Tablet (`768px–992px`), and Mobile (`360px–430px`) with **0 horizontal overflow**
- [ ] Contact Form (India + non-India), Newsletter, and Chatbot verified end-to-end against Google Sheets
- [ ] Career filters + `"See More"` and Feed tabs + search verified
- [ ] Lighthouse scores verified on staging: **Performance ≥ 90**, **Accessibility ≥ 95**, **Best Practices ≥ 95**, **SEO ≥ 95**
- [ ] `301` redirects verified (`/career.html` → `/careers`, `/feed.html` → `/feeds`)
- [ ] `sitemap-index.xml`, `robots.txt`, canonical tags, and Open Graph previews verified
- [ ] SSL certificate active (`https://blisstechsolutions.in`) with zero mixed-content or console errors
