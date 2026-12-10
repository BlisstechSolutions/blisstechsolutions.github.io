# Blisstech Solutions Website — Comprehensive Technical & UX Audit Report

**Repository:** `blisstechsolutions.github.io`  
**Audit Date:** December 7, 2026  
**Files Reviewed:** `index.html`, `career.html`, `feed.html`, `style.css`, and all assets under `/` and `images/`

---

## 1. Executive Summary

A full line-by-line review of the Blisstech Solutions website codebase and asset directory identified **critical functional bugs, severe page-weight bloat, broken mobile layouts, accessibility gaps, SEO omissions, legal/copy errors, and high code duplication**.

While the visual design and core landing structure are in place, several user-facing flows (such as international contact submissions, job filters, news search/tabs, and parts of the chatbot) are broken or non-functional, and the home page loads **55.55 MB** of unoptimized images on initial visit.

### Key Highlights at a Glance

| Area | Severity | Key Finding |
| --- | --- | --- |
| **Performance & Assets** | Critical | `index.html` loads **55.55 MB** of images (6 service JPEGs alone total ~47 MB); ~11.5 MB of unused files sit in the repo; existing `.webp` Aozoom images are not wired up. |
| **Forms & Lead Capture** | High | Contact form requires an Indian State even for international countries; success alert styling fails; `no-cors` hides submission errors; chatbot phone validation can be bypassed with empty input. |
| **Subpage Interactivity** | High | Career filters & "See More" and Feed tabs, search bar, card menu, and engagement counters have zero JavaScript functionality. |
| **Mobile & Responsive CSS** | High | Aozoom section mobile media queries target obsolete class names, causing horizontal overflow; invalid CSS grid rules in `career.html` break tablet/mobile grids; `style.css` has an unhandled `901px–992px` breakpoint gap. |
| **Copywriting & Legal** | High | `feed.html` refers to **"techCorp"**; Terms modal contains an unedited AI/template prompt note; company name is misspelled **"Blissstech"**; footer and Privacy Policy list different office addresses; broken `mailto:` links on `career.html` and `feed.html`. |
| **HTML, SEO & Accessibility** | Medium | Malformed `<head>` tags in `index.html`; duplicate IDs and `class` attributes; missing `alt` attributes; non-semantic `<div>`/`<span>` controls; missing meta descriptions, Open Graph tags, `sitemap.xml`, and `robots.txt`. |
| **Maintainability** | Medium | Navbar, footer, legal modals, and ~600+ lines of CSS are duplicated across 3 HTML files instead of shared CSS/JS modules. |

---

## 2. Detailed Findings

### 2.1 Critical Bugs & Broken Features

#### A. Malformed `<head>` & Invalid HTML Markup
- **`index.html` (lines 4–20):**
  - Duplicate `<meta charset>` (`utf-8` on line 4 and invalid `<meta charset = "UTF- 8">` with a space on line 13).
  - Duplicate `<meta name="viewport">` (lines 5 and 14).
  - Capitalized `<Link>` tags with invalid spaces inside URLs: `href="https ://fonts.googleapis.com"` and `href="https ://fonts.gstatic.com"` (lines 15–16).
  - Duplicate stylesheet link for `style.css` (lines 11 and 19), where line 19 is missing its closing `>`: `<link rel="stylesheet" href="style.css"`.
  - Font Awesome is loaded **twice** in two different versions (`7.0.1` on line 8 and `6.5.0` on line 1007).
- **Duplicate `id="country"`:** Used on both the contact form `<select>` (`index.html:706`) and the dynamically generated chatbot `<select>` (`index.html:1864`).
- **Duplicate `class` attributes on `<i>` tags:** Browsers ignore the second `class` attribute (`class="fa-solid fa-envelope" class="email-icon"`):
  - `index.html`: lines 658, 836, 991
  - `career.html`: line 1495
  - `feed.html`: lines 1834, 1991
- **Broken `mailto:` link in Terms of Use:**
  - `career.html:1703` and `feed.html:1977` use `href="support@blisstechsolutions.in"` without `mailto:`, causing a broken relative link (404). (`index.html:977` has `mailto:`, so only the two subpages are affected.)

#### B. Contact Form & Newsletter (`index.html`)
- **International users blocked from submitting:** The Country dropdown lists ~185 countries (`index.html:1200–1416`), but the State dropdown only contains Indian states (`index.html:1437–1445`) and is marked required (`index.html:1502`). Anyone outside India must select an Indian state to submit.
- **Default Country / Country Code mismatch:** The default placeholder `<option>` (`line 707`) and `"India"` preselection (`line 1425`) are commented out, so the Country dropdown visually defaults to `"Afghanistan"` while `#countryCode` defaults to `"+91"` (`line 1426`).
- **Success alert styling broken:** `showAlert("✅ Message has been sent successfully")` (`line 1553`) omits the second `type` argument (`"success"`), setting `className = "form-alert undefined"` and skipping `.form-alert.success` styling.
- **Silent error handling via `no-cors`:** Contact and newsletter `fetch()` calls (`lines 1538–1539`, `1596–1597`) pass `mode: "no-cors"` with `Content-Type: application/json`. Under `no-cors`, JSON headers are downgraded to `text/plain` and responses are opaque, so server errors (4xx/5xx) still show a success message to the user.
- **Unused endpoint constant:** `GOOGLE_SCRIPT_URL` (`line 1162`) is declared but never used; line 1535 hardcodes a different Apps Script URL.
- **No submit lock/loading indicator:** Rapid clicks trigger duplicate Google Sheets submissions.

#### C. Chatbot Assistant (`#qa-side-panel` in `index.html`)
- **Leftover browser extension attributes:** `fdprocessedid="odseu2"`, `fdprocessedid="sr9fic"`, `fdprocessedid="idgdx2"`, and `fdprocessedid="sczka"` appear on line 770.
- **Unused Tailwind CSS classes:** Classes like `flex-grow`, `px-4`, `py-2`, `rounded-l-xl`, `bg-blisstech-primary`, `w-8`, `h-8` are present in HTML and JS (`lines 770`, `1778`, `1798`, `1803`, `1828`, `1902`, `1905`), though Tailwind CSS is not loaded.
- **Validation bypass on phone & email:** `select.value + " " + phoneInput.value` (`line 1908`) produces `"+91 "` even when the phone input is blank, bypassing `(!phone || phone.trim() === "")` (`line 1975`). Email also lacks format validation.
- **Dead-end static input & unused listener:** `#qa-static-bar` (`lines 2061–2079`) only prints a static local reply without sending inquiries, and the `#chatIcon` listener (`line 2096`) references an ID that does not exist in the DOM.
- **CORS discrepancy:** Chatbot `handleSubmit()` (`line 2033`) omits `mode: "no-cors"` and checks `res.ok`, unlike the contact and newsletter scripts.

#### D. Non-Functional Interactive Controls
- **`career.html`:**
  - The location (`All / Remote / Onsite / Hybrid`) and employment type (`All / Full Time / Freelance / Part Time`) `<select>` filters (`lines 1452–1466`) have **no JavaScript** attached and do not filter job listings.
  - `"See More"` (`line 1490`) is a static `<span>` with no click handler, modal, or expandable description.
- **`feed.html`:**
  - Category tabs (`All News`, `Product Updates`, `Company News`, `Partnerships`, `lines 1574–1587`) have **no JavaScript** and do not filter cards.
  - Tab count mismatch: `All News` badge shows `6`, while only **3** cards exist (`2` Product, `1` Partner).
  - The search bar (`lines 1569–1592`) is a static `<p>Search news, topics or tags...</p>` inside a `<div>`, not an `<input>`, with no search logic.
  - Card menu icons and like/comment counters are non-interactive static markup.
- **Testimonials Slider (`index.html` & `style.css`):**
  - `.dot1` (the 4th pagination dot) is hidden via `display: none` at `min-width: 768px` (`style.css:2487–2489`), leaving 4 testimonial cards with only 3 dots on tablet/desktop.
  - Manual horizontal swipe/scroll does not sync the active dot/card index.
- **Dead footer links:** All 6 links under `"Services"` in the footer point to `href="#"` across all 3 pages.

---

### 2.2 Performance & Asset Optimization

Total image payload referenced on `index.html` (HTML + CSS): **55.55 MB**

| File | Current Size | Observation |
| --- | --- | --- |
| `images/service-img1.jpg` | **16.08 MB** (16,465 KB) | Extremely large photo rendered inside a `350px` card |
| `images/service-img6.jpg` | **6.82 MB** (6,983.2 KB) | Uncompressed photo |
| `images/service-img3.jpg` | **6.73 MB** (6,889.2 KB) | Uncompressed photo |
| `images/service-img5.jpg` | **6.66 MB** (6,815.6 KB) | Uncompressed photo |
| `images/service-img4.jpg` | **6.26 MB** (6,406.7 KB) | Uncompressed photo |
| `images/service-img2.jpg` | **4.40 MB** (4,503.5 KB) | Uncompressed photo |
| `images/aozoom-dashboard.png` | **2.13 MB** (2,176.2 KB) | Optimized `images/aozoom-dashboard.webp` (309 KB) exists in repo but is unused |
| `images/hero_img.png` | **2.08 MB** (2,133.3 KB) | Large PNG background image |
| `images/aozoom-mobile.png` | **2.03 MB** (2,078.1 KB) | Optimized `images/aozoom-mobile.webp` (209.9 KB) exists in repo but is unused |
| Animated GIFs (5 files) | **~1.26 MB** | `visionary.gif`, `service.gif`, `flagship-title-img.gif`, `Wallet.gif`, `Values.gif` |

**Additional Performance Issues:**
- **~11.5 MB of unused assets committed in the repository:**
  - Root duplicate `aozoom-mobile.png` (2,137.3 KB / 2.09 MB)
  - `images/foundation_line.pdf` (6,567.5 KB / 6.41 MB)
  - `images/Mentoria da Plenitude.gif` (405.7 KB — duplicate of `mind_icon.gif`)
  - Unused icons/graphics: `mind_icon.gif`, `mind_icon.png`, `payment_icon.png`, `Rectangle 92.png`, `service-section-heading.png`, `linkedIn_img.png`, and 5 unused `foundation-icon3*` files
  - Unused team section files: `team-member1.png`–`6.png` and `team-member4.jpg`–`6.jpg`
- **No lazy loading or dimensions:** Images lack `loading="lazy"`, `decoding="async"`, and explicit `width`/`height` attributes.
- **Heavy external framework overhead:** Full Bootstrap 5.3.8 CSS + JS is loaded on every page despite minimal usage, and Bootstrap classes (`.container`, `.row`, `.card`, `.badge`, `.modal`) conflict with custom styles.

---

### 2.3 CSS & Responsive Design Issues

- **Page background bleed:** `style.css:8` sets `body { background: lightyellow; }`, which shows around `.container` on `index.html`.
- **Invalid CSS declarations:**
  - `style.css:3470`: `padding: 60px auto 0 ;` (`auto` is invalid on `padding`, ignored by browsers).
  - `style.css:4825`: `border: 1ps solid #25A941;` (`1ps` typo).
  - `style.css:4485`: `letter-spacing: 0.3;` (missing unit).
  - `career.html:348`: `grid-template-columns: 1fr,1fr;` (comma syntax error).
  - `career.html:400`: `grid-template-columns: repeat(1fr);` (invalid `repeat()` syntax, leaving 3 columns active between `441px` and `992px`).
  - `career.html:604`: `font-weight: semibold;` (invalid CSS keyword; ignored).
- **Aozoom section mobile overflow & dead CSS (`style.css:4932–5187`):**
  - `.aozoom-section`, `.aozoom-btn`, and `.aozoom-mobile` are defined twice.
  - Responsive tablet/mobile rules (`lines 5048–5125`) target old class names (`.aozoom-wrapper`, `.aozoom-dashboard`) instead of the actual HTML classes (`.aozoom-container`, `.aozoom-images`, `.aozoom-laptop`), leaving `.aozoom-laptop` at `width: 470px` on mobile and causing horizontal overflow.
- **Breakpoint gap (`901px–992px`):** Media queries jump from `max-width: 900px` to `min-width: 993px` in several sections, leaving tablet/small-laptop viewports (`901px–992px`) unstyled.
- **Brittle fixed section heights:** Mobile styles hardcode fixed pixel heights (`.flagship-section { height: 1240px; }`, `.foundation-center-card { height: 660px; }`, `.maintenance-wrapper { height: 760px; }`, `.partner-section { height: 1100px; }`) with `position: absolute` child images.
- **Feed grid overflow (`>=1501px`):** `feed.html:806–811` uses `padding: 0px 240px` and `flex-wrap: nowrap` with three `440px` cards, overflowing viewports around `1536px–1600px`.
- **Unloaded fonts & inconsistent typography:** `style.css` specifies `montserrat` (`line 3137`) and `"Inter"` (`line 3992`) without importing them, while `career.html` and `feed.html` omit `Poppins` and fall back to `sans-serif`.
- **Dead CSS:** Unused `.team-section` rules (`style.css:1970–2208`).

---

### 2.4 Accessibility (a11y)

- **Missing / empty `alt` attributes:**
  - All 6 service card images (`index.html:213–240`) and feed avatars (`feed.html:1608, 1652, 1696`) lack `alt` attributes.
  - Main navbar logo (`index.html:29`) and social links (`index.html:799–802`, `career.html:1525–1527`, `feed.html:1798–1800`) use `alt=""` with no `aria-label`, leaving icon links unlabeled for screen readers.
- **Broken form label associations:** `for="firstname"`, `for="lastname"`, `for="email"`, `for="phone"`, and `for="message"` (`index.html:678–725`) do not match any `id` attributes on the form inputs.
- **Non-semantic interactive controls:** Hamburger menu (`<div class="menu-toggle">`), modal close icons (`<span class="close">`), and testimonial dots (`<span class="dot">`) should be `<button>` elements with keyboard (`Enter`/`Space`/`Escape`) and ARIA support (`aria-expanded`, `role="dialog"`, `aria-modal="true"`).
- **Document structure:** No `<main>` landmark on any page, and `index.html` uses 13 `<h1>` tags instead of a single page `<h1>` followed by `<h2>`/`<h3>`.

---

### 2.5 SEO, Metadata & Hosting Readiness

- **Generic `<title>` tags:** All 3 pages use `"Blisstech Solutions Website"` / `"Blisstech solutions website"`.
- **Missing metadata:** No `<meta name="description">`, `<link rel="canonical">`, Open Graph (`og:*`), Twitter Card tags, or `Organization` JSON-LD structured data.
- **Missing favicon on subpages:** `career.html` and `feed.html` do not include `<link rel="icon">`.
- **Missing GitHub Pages / crawl files:** No `robots.txt`, `sitemap.xml`, or `404.html`.

---

### 2.6 Content, Copywriting & Legal Consistency

- **Wrong brand name in `feed.html:1559`:** `"Stay informed with the latest developments, announcements and insights from techCorp.Discover..."` (leftover placeholder text + missing space).
- **Unedited template/AI note in Terms of Service (`index.html:941–942`, `career.html:1667–1668`, `feed.html:1941–1942`):**
  > *"Specific Terms & Conditions for a Mobile App — This version is more detailed, addressing the user-professional relationship, accounts, payments, and the unique legal complexities of a gig economy app."*
- **Company name typo:** Spelled **"Blissstech Solutions Private Limited"** (three `s`s) in Privacy Policy and Mobile App Terms across all 3 pages.
- **Office address mismatch:**
  - Footer (`index.html:838`): `55, 3rd Floor, Lane-2, Westend Marg, Saidulajab, Gadaipur, New Delhi – 110030`
  - Privacy Policy (`index.html:914`): `5, Second Floor, Lane 2, Westend Marg, Saidulajab, Gadaipur, New Delhi, Southwest Delhi`
- **Typos & stale text:**
  - `career.html`: `"millians of users"` (`line 1414`), `"1 Countries"` (`line 1389`), lowercase `"comprehensive"` (`line 1444`), outdated `"Date: 20/11/2025"` (`line 1483`).
  - `feed.html`: Missing spaces after periods (`workspace.Stay`, `gate.fast`, `solutions.this`), inconsistent date format (`Nov 01, 2025` vs `Sept 03, 2025`), and mismatched tags (`Team`, `Innovation`, `Culture` on Razorpay post).
  - `index.html`: Inconsistent casing (`Blissmeeting` / `BlissMeeting` / `Bliss Meeting`; `visit` vs `Visit`; `Graphic designing` vs `Design and Prototyping`).
- **Missing `rel="noopener noreferrer"`** on external `target="_blank"` links in legal modals and partner links.

---

### 2.7 Code Architecture & Maintainability

- `career.html` (~1,330 lines of inline CSS) and `feed.html` (~1,520 lines of inline CSS) comment out `style.css` and duplicate the navbar, footer, modals, and modal JavaScript inline.
- `style.css` is 5,187 lines long in a single file with conflicting media queries, duplicate selectors, and dead rules.

---

## 3. Recommended Remediation Plan

### Phase 1 — Critical Fixes & Performance (Immediate Priority)
1. **Optimize & clean assets:** Compress and convert `service-img1..6.jpg` and `hero_img.png` to `.webp`, switch Aozoom images to the existing `.webp` files, remove the ~11.5 MB of unused files, and add `loading="lazy"` + dimensions. *(Reduces initial load from **55.55 MB** to **< 2 MB**.)*
2. **Fix `<head>` & broken links:** Clean malformed `<head>` tags in `index.html`, remove duplicate Font Awesome/CSS loads, add favicons & `Poppins` font to `career.html` and `feed.html`, fix `mailto:` in Terms modals, and fix footer Services links.
3. **Fix Contact Form & Chatbot bugs:** Make State conditional on India (or free-text/optional for other countries), default Country cleanly, fix `showAlert` `"success"` class, prevent empty chatbot phone submissions, add loading/disabled button states, and clean `fdprocessedid` / duplicate IDs.

### Phase 2 — Responsive Layout & Interactive Subpages (High Priority)
4. **Fix mobile/tablet CSS bugs:** Remove `body { background: lightyellow; }`, fix invalid CSS rules (`padding: auto`, `1ps`, `1fr,1fr`, `repeat(1fr)`, `semibold`), fix Aozoom mobile overflow, cover the `901px–992px` breakpoint gap, and fix testimonial 4th dot visibility.
5. **Implement Career & Feed interactivity:** Wire up Career filter dropdowns and expandable job details (`See More`), and turn Feed tabs, search input, and counts into working dynamic filters.

### Phase 3 — Copy, Legal, SEO, Accessibility & Cleanup (Standard Priority)
6. **Legal & copy audit:** Remove `"techCorp"` and the AI template paragraph in Terms, correct `"Blissstech"` spelling, unify the registered office address, and fix all typos.
7. **Accessibility & SEO:** Add `<main>`, single `<h1>` hierarchy, `alt` texts, matching input `id`s, `<button>` controls for modals/menus/dots, unique page `<title>`s, meta descriptions, Open Graph tags, `robots.txt`, `sitemap.xml`, and `404.html`.
8. **Codebase refactoring:** Extract shared navbar, footer, legal modals, and common CSS/JS into reusable files (`css/common.css`, `js/common.js`) to eliminate duplication across all 3 pages.
