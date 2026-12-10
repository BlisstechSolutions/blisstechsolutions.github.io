# Blisstech Solutions Website — Modernization & Architecture Proposal

**Live Website:** `https://blisstechsolutions.in/`  
**Repository:** `blisstechsolutions.github.io`  
**Prepared:** December 9, 2026  
**Related Documents:** [website-audit-report.md](./website-audit-report.md) | [blisstechsolutions_audit_tracker.xlsx](./blisstechsolutions_audit_tracker.xlsx)

---

## 1. Purpose of This Proposal

This document outlines the recommended **typography, multi-page layout, modern tech stack, folder structure, and business improvements** for upgrading `https://blisstechsolutions.in/` from a heavy single-page site into a fast, maintainable, SEO-ready multi-page website.

---

## 2. Typography & Visual System

Currently, `index.html` loads **Poppins**, `style.css` references unloaded **Montserrat** and **Inter**, and `career.html` / `feed.html` fall back to generic `sans-serif`.

### Recommended Font Pairing
| Element | Recommended Font | Weights | Why It Fits Blisstech |
| --- | --- | --- | --- |
| **Headings (`h1`–`h3`)** | **Plus Jakarta Sans** | 600, 700 | Clean, geometric, modern B2B tech/SaaS feel that elevates brand perception. |
| **Body & UI (`p`, forms, buttons)** | **Inter** | 400, 500, 600 | Industry standard for digital products; highly readable on mobile and in forms/cards. |
| **Alternative (Minimal Change)** | **Poppins** (Headings) + **Inter** (Body) | 400–700 | Retains current heading character while improving body legibility across all pages. |

### Brand Color Standardization
- **Primary Accent:** Blisstech Orange (`#E68133` → `#C9302E` gradient for primary CTAs)
- **Secondary Accent:** Teal (`#0AAC9D`) for product highlights & trust badges
- **Surfaces:** Clean White (`#FFFFFF`) and Soft Slate (`#F8FAFC`) *(removing `lightyellow` body background)*
- **Typography Colors:** Deep Slate (`#0F172A`) for headings, Muted Slate (`#475569`) for body text (meeting WCAG contrast standards)

---

## 3. Layout Strategy: Single Page → Focused Multi-Page Site

Currently, `index.html` stacks **15+ sections** on a single scrolling page (~2,115 lines), causing long mobile scrolls, heavy initial load (**55.55 MB**), and buried calls-to-action. Splitting into focused pages improves conversion rates, speed, and Google SEO.

### Recommended Sitemap

| Page | Route | Sections & Purpose |
| --- | --- | --- |
| **Home** | `/` | **1.** Hero (*"Build Smart. Support Lean. Scale Fast."*)<br>**2.** Trust Bar (Startup India, MSME, Razorpay Partner)<br>**3.** Flagship Products Preview (Servoji & BlissMeeting)<br>**4.** Core Services Grid (3×2 static grid instead of auto-scrolling marquee)<br>**5.** Featured Client Case Study (Aozoom)<br>**6.** Testimonials<br>**7.** Final CTA & Newsletter |
| **Services** | `/services` | App/Web/UI-UX Development, Foundation & Infrastructure, Growth & Optimization (AI UI/UX & Ecommerce), Maintenance & Evolution, Razorpay Payment Onboarding + *"Request Quote"* CTA |
| **About / Products** | `/about` *(or `/products`)* | Our Vision, deep dive into Servoji & BlissMeeting, Core Values, Recognition (Startup India & MSME), Expanding Network |
| **Investors & Partners** | `/investors` | Partner With Us, Investor Corner, strategic funding details, and `investor-relations@blisstechsolutions.in` CTA |
| **Careers** | `/careers` *(redirect from `/career.html`)* | Team stats, Why Work With Us, **working** Location & Type filters, expandable job descriptions (`See More`), and Apply action |
| **Feeds / News** | `/feeds` *(redirect from `/feed.html`)* | **Working** category tabs, **real** search input, accurate post counts, and individual article pages (`/feeds/<slug>`) |
| **Contact** | `/contact` | Working Contact Form (for India & international users), registered office address, phone, email, and CIN details |
| **Legal Pages** | `/privacy-policy` & `/terms` | Dedicated crawlable URLs (required for Razorpay & mobile app stores) instead of popup-only modals |
| **404 Page** | `/404` | Branded error page with navigation back to Home/Services |

---

## 4. Recommended Modern Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| **Framework** | **Astro** *(Alternative: **Next.js Static Export** if React-only is preferred)* | Built for fast marketing websites: ships zero JS by default, optimizes images automatically, and enables reusable components. |
| **Styling** | **Tailwind CSS** | Consistent spacing/colors, clean mobile responsiveness, eliminates `5,187` lines of conflicting CSS & Bootstrap overhead. |
| **Language** | **TypeScript** | Catches form, filter, and UI bugs before deployment. |
| **Forms & Chatbot** | **Google Apps Script** *(existing)* | Keeps current Google Sheets workflows active with zero backend cost. |
| **Hosting & CI/CD** | **GitHub Pages + GitHub Actions** | Free hosting on `blisstechsolutions.in` with automated, safe builds. |

---

## 5. Proposed Project Folder Structure

```text
blisstechsolutions.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Automated build & deploy to GitHub Pages
├── public/
│   ├── CNAME                       # Preserves custom domain: blisstechsolutions.in
│   ├── robots.txt                  # Search engine crawl rules
│   ├── favicon.png                 # Consistent site icon across all pages
│   └── redirects/                  # Redirects /career.html -> /careers, /feed.html -> /feeds
├── src/
│   ├── assets/
│   │   └── images/                 # Optimized WebP/AVIF assets (auto-compressed at build)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.astro        # Shared header across all pages
│   │   │   ├── Footer.astro        # Shared footer across all pages
│   │   │   └── ChatbotWidget.tsx   # Interactive Q&A assistant
│   │   ├── home/
│   │   │   ├── Hero.astro
│   │   │   ├── TrustBadges.astro
│   │   │   ├── FlagshipProducts.astro
│   │   │   ├── ClientShowcase.astro
│   │   │   └── Testimonials.tsx
│   │   └── forms/
│   │       ├── ContactForm.tsx     # International + Indian state support & validation
│   │       └── NewsletterForm.tsx
│   ├── content/                    # Structured data (no HTML editing needed to add posts/jobs)
│   │   ├── jobs/                   # Job openings (.md / .json)
│   │   └── feeds/                  # News & updates (.md / .json)
│   ├── layouts/
│   │   └── BaseLayout.astro        # Shared <head>, SEO meta tags, fonts, Navbar & Footer
│   ├── pages/
│   │   ├── index.astro             # Home (/)
│   │   ├── services.astro          # Services (/services)
│   │   ├── about.astro             # About & Products (/about)
│   │   ├── investors.astro         # Investors & Partners (/investors)
│   │   ├── careers.astro           # Careers (/careers)
│   │   ├── feeds/
│   │   │   ├── index.astro         # Feeds hub (/feeds)
│   │   │   └── [slug].astro        # Individual feed post
│   │   ├── contact.astro           # Contact (/contact)
│   │   ├── privacy-policy.astro    # Dedicated Privacy Policy URL
│   │   ├── terms.astro             # Dedicated Terms of Service URL
│   │   └── 404.astro               # Custom 404 page
│   └── styles/
│       └── global.css              # Tailwind setup & brand design tokens
├── astro.config.mjs                # Static build, image optimization, sitemap config
├── package.json
└── tsconfig.json
```