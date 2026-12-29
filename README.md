# FitForge — Template 32 (Premium Fitness & Gym Website)

**Designed by PixelCoderStudio at Megamart.**

FitForge is a complete, commercially sellable multi-page premium fitness and gym website template built with **React 19, Vite, TypeScript, Tailwind CSS v4, React Router, and Lucide React**.

It runs **100% in the browser with no backend, no database, and no paid APIs**. All interactive member features (memberships, bookings, saved programs, profile edits, calculator results, contact inquiries, and newsletter signups) are simulated using **React Context + LocalStorage**.

---

## Table of Contents

1. [Quick Start](#quick-start)
2. [Build & Deployment](#build--deployment)
3. [Pages & Routes](#pages--routes)
4. [Demo Functionality Guide](#demo-functionality-guide)
5. [Customization Guide](#customization-guide)
6. [Project Structure](#project-structure)
7. [Accessibility, SEO & Performance](#accessibility-seo--performance)
8. [Important Demo Disclaimers](#important-demo-disclaimers)

---

## Quick Start

### Prerequisites
- **Node.js** v18+ (recommended: v20 or newer)
- **npm** v9+

### Install & Run Locally

```bash
# Install dependencies
npm install

# Start the development server (with hot reload)
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

---

## Build & Deployment

### Production Build

```bash
npm run build
```

This produces a self-contained production bundle in `dist/` (configured with `vite-plugin-singlefile` so `dist/index.html` contains compiled JS and CSS inline).

### Preview Production Build

```bash
npm run preview
```

### Deployment Notes (Why HashRouter?)

Routes use **`HashRouter`** (`#/about`, `#/programs`, etc.).

**Why this matters:** Because the template is designed to work on *any* static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, shared cPanel hosting, S3 buckets, or directly serving a single HTML file) **without configuring server-side URL rewrite rules**, `HashRouter` guarantees that:
- Refreshing the browser on `/about` or `/trainers/maya-reyes` always loads the right page.
- Copying and pasting any deep link works out of the box.

### Deploying to Common Hosts
- **Netlify / Vercel / Cloudflare Pages:** Upload the `dist` folder (or connect Git with Build Command `npm run build` and Output Directory `dist`). No redirects configuration needed.
- **GitHub Pages:** Upload `dist` contents to your repo/branch's Pages root.
- **Static Hosting:** Upload `dist/index.html` to `public_html`.

---

## Pages & Routes

| Route | Page | Highlights |
|---|---|---|
| `/` | Home | Full-bleed hero, marquee, overlapping quick cards, brand intro (light contrast), animated stats, filterable featured programs, interactive "Why FitForge" tabs, 5-zone facility photo gallery with lightbox, trainers preview, membership preview with billing toggle, weekly class highlights with booking, sample testimonial carousel, CTA & newsletter. |
| `/about` | About Us | Brand story + interactive year timeline, Philosophy / Mission / Vision pillars, 4-step Training Approach tabs, gym culture, facility highlights, team introduction, animated stats, membership CTA. |
| `/programs` | Programs | 10 detailed training programs with search, category filter bar (with counts), difficulty dropdown, "Saved Favorites" toggle, Clear Filters and EmptyState. |
| `/programs/:slug` | Program Details | Cinematic banner, benefits, equipment, 4-block sample workout structure, Mon–Sun weekly schedule, coaching team, **Join Program** (saves to profile), Favorites toggle, Share link, sticky sidebar, related programs. |
| `/trainers` | Trainers | 6 realistic sample coach profiles with portraits, titles, experience, bios, specializations filter, search, and EmptyState. |
| `/trainers/:slug` | Trainer Profile | Large portrait, biography, philosophy, certifications, training approach, preferred days, session offerings with individual book buttons, live list of your bookings with this trainer (with cancellation), related programs. |
| `/schedule` | Classes & Schedule | Monday–Sunday navigation + "All Week" view, category & difficulty filters, search, **List view** and **Week Grid timetable view**, demo spots & progress bars, **Book Class** modal with confirmation step, duplicate/overlap prevention, saved bookings sidebar with cancel buttons, LocalStorage explanation. |
| `/membership` | Membership Plans | **STARTER, PRO, ELITE** plans with Monthly/Annual toggle (exact savings math), interactive 3-question **Plan Finder Quiz** with card highlighting, active selection banner, 12-row feature comparison matrix (sticky column on mobile), FAQ accordion, Select Membership confirmation modal, membership inquiry CTA. |
| `/calculator` | Fitness Goal Calculator | Age, biological sex (formula constant), height (metric & imperial support), weight, activity level, fitness goal. Calculates **BMI**, **BMI category** with visual spectrum bar, **BMR** and **TDEE (daily calories)** via the **Mifflin–St Jeor equation** (with formula numbers shown!), goal calorie target, protein range, goal-oriented guidance, and clear medical/nutrition disclaimers. Full input validation. |
| `/dashboard` | Member Dashboard | Demo profile card + Edit Profile modal, credit-card-style selected membership card (change/remove), Saved Programs (Joined & Favorites tabs with remove controls), Class Bookings & Personal Training Bookings with confirmations to cancel, saved calculator results, interactive weekly activity tracker with adjustable goal, quick navigation, **Load Sample Data** button, **Reset Demo Data** with confirmation. Clearly labeled as a frontend demo, not a real account. |
| `/journal` | Fitness Journal / Blog | Featured editorial story + 8 full-length articles across 8 topics, category filter bar with counts, search, Clear filters, EmptyState. |
| `/journal/:slug` | Article Detail | Magazine-style typography, key takeaways box, author card linked to trainer profile, share-to-clipboard button, related articles. |
| `/contact` | Contact | Contact cards (demo address, 555 fictional phone, demo email), validated contact form with loading state & honest demo success panel (explicitly states no real message was sent), opening hours highlighting today, interactive vector map (zoom + pin highlight) with copy-address button, FAQ accordion, membership inquiry CTA. |

---

## Demo Functionality Guide

### LocalStorage Key
All demo state is stored under a single LocalStorage key:
```
fitforge_demo_state_v1
```
This makes it simple to inspect in DevTools (`Application -> Local Storage`) or clear manually.

### Bookings System
- **Group classes:** Book from Home highlights, the Schedule page (list or Week Grid), or anywhere `ClassCard` appears.
  - Prevents booking the exact same class slot twice.
  - Prevents booking two overlapping classes on the same weekday.
  - Clicking Cancel (on schedule cards, sidebar, or dashboard) asks for confirmation and frees the demo spot.
- **Trainer sessions:** Book from Trainer Cards, Program Details (coaches), or the Trainer Profile page.
  - Choose session type (duration and sample rate label update), a future date, an available time slot, and optional focus notes.
  - Prevents duplicate bookings with the same trainer at the same time and overlapping personal training bookings on the same date.
  - Appears immediately on the Trainer Profile sidebar and the Member Dashboard.

### Program Saving ("Save their favorite programs" & "Join Program")
Two complementary actions are supported:
- **Join Program** -> Adds the program to your `joinedPrograms` list (Member Dashboard -> *Joined Programs* tab).
- **Heart icon (Save to Favorites)** -> Adds the program to `favoritePrograms` (Member Dashboard -> *Favorites* tab, and filterable on the Programs page).

### Membership Selection
- Selecting a plan never asks for payment details or processes any payment.
- It saves a `MembershipSelection` object (`planId`, `planName`, `billing`, `monthlyDisplay`, `billingSummary`, `selectedAt`) that is displayed on both the Membership page banner and your Member Dashboard.

### Quick Search (Command Palette)
- Press **`Ctrl+K`** (or **`Cmd+K`** on Mac), or press **`/`** when not typing in an input—or click the search icon in the top navigation bar (desktop & mobile).
- Searches instantly across all **programs, trainers, class types, journal articles, and pages**.
- Keyboard navigation: **`↑` / `↓`** to highlight results, **`Enter`** to open, **`Esc`** to close.
- Class results deep-link into `/schedule?q=...`, pre-filtering the weekly schedule automatically!

### Plan Finder Quiz (Membership Page)
- An interactive **3-question "20-Second Fit Quiz"** below the membership cards scores your training frequency, style preference, and recovery priorities.
- Recommends **STARTER, PRO, or ELITE** and can highlight that card with a *"Your Best Match"* ring and badge, scrolling directly to it.

### Schedule Filters & Deep Links
- Filter by **Monday–Sunday** (or *All Week*), **class category**, **difficulty level**, and **time of day** (*Morning 5–12*, *Afternoon 12–17*, *Evening 17–22*), plus free-text search.
- Direct links like `/schedule?q=Boxing%20Fit` pre-populate the search box automatically (used by Quick Search).
- Switch between **List view** and **Week Grid** timetable views on the fly.

### Fitness Calculator Quick Presets
- On `/calculator`, click one-click sample presets (*Desk Worker*, *Muscle Builder*, *Cardio Enthusiast*, *New Starter*) to populate all fields and compute instantly—perfect for sales demos. Supports both Metric and Imperial units.

### Load Sample Data & Reset
On the **Member Dashboard** top banner:
- **Load Sample Data:** Populates realistic entries in one click—great for showcasing a fully populated dashboard during a sales demo.
- **Reset Demo Data:** Clears all locally saved data with a confirmation dialog and resets to the clean default state.

---

## Customization Guide

All content lives in plain TypeScript data files inside `src/data/`—buyers can customize their gym brand in minutes:

| File | What to Edit |
|---|---|
| `src/data/programs.ts` | Add/edit training programs (names, slugs, prices via copy, descriptions, benefits, equipment, `workoutStructure`, `weeklySchedule`, `trainerIds`, `imageId`, `featured`). |
| `src/data/trainers.ts` | Add/edit trainers, specializations (`TRAINER_SPECIALIZATIONS`), bios, qualifications, session offerings, and available time slots. |
| `src/data/classes.ts` | Edit the weekly schedule (`gymClasses` entries with `day`, `startTime`, `endTime`, `duration`, `trainerId`, `category`, `spotsTotal`, `baseSpotsLeft`). |
| `src/data/memberships.ts` | Edit **plan names and prices** (`monthlyPrice`, `annualMonthlyEquivalent`, `annualTotal`), plan features, `comparisonRows` matrix, and `membershipFaqs`. |
| `src/data/articles.ts` | Add or edit blog articles. `content` uses typed blocks: `paragraph`, `heading`, `list`, and `quote`—no Markdown parser needed. |
| `src/data/site.ts` | Edit sample testimonials, facilities gallery (`facilities`), `brandStats`, `whyChooseFitForge` pillars, `openingHours`, `contactInfo` (address, phone, email, socials), `generalFaqs`, and timeline milestones. |

### Colors, Fonts & Design Tokens
Open `src/index.css` and edit the `@theme` block (Tailwind CSS v4):
```css
@theme {
  --color-obsidian: #101112; /* Deep Obsidian */
  --color-graphite: #1B1D1F; /* Graphite */
  --color-lime: #C6FF3D;     /* Electric Lime */
  --color-fog: #A5A7A8;      /* Soft Grey */
  --color-bone: #F4F5F1;     /* Light Background */

  --font-heading: "Space Grotesk", ...;
  --font-sans: "Inter", ...;
}
```
Fonts are loaded via Google Fonts `<link>` in `index.html`—swap the URL if you prefer a different typeface and update `--font-heading` / `--font-sans`.

### Replacing Photography
Images are served from reliable, optimized **Pexels** CDN URLs via the `pxImage(imageId, width)` helper in `src/utils/format.ts` (or `imageId` prop on `ResponsiveImage`).
- To use your own photos or URLs, pass `src="https://your-domain.com/your-photo.jpg"` to `<ResponsiveImage src="..." alt="..." />`.
- `ResponsiveImage` includes **automatic fallback handling** (`onError` retry + branded fallback graphic), so images never render as broken icons.

### Brand Credit & Logo
- Logo SVG component: `src/components/common/Logo.tsx` (shared custom geometric monogram & wordmark).
- Footer (including the `"Designed by PixelCoderStudio at Megamart"` credit): `src/components/layout/Footer.tsx`.

### Favicons & Social Preview Assets
- **Inline SVG favicon:** Embedded directly as a `data:image/svg+xml` URI in `index.html` so the browser tab icon works even when serving only `dist/index.html`.
- **Standalone favicon & PNG icons:** `public/favicon.svg` is also copied to `dist/` during normal builds, along with `public/favicon-32x32.png` and `public/apple-touch-icon.png`. To use file-based icons only (when deploying the full `dist` folder), replace the inline favicon link in `index.html` with `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />`.
- **Social share image (Open Graph / Twitter card):** Preconfigured with `og:image` and `twitter:image` in `index.html` and dynamically updated per page in `src/hooks/useSEO.ts`. Change `OG_IMAGE` in `useSEO.ts` to your own banner image URL when customizing for a real gym.

---

## Project Structure

```
src/
  (Photography note: curated Pexels image URLs are used so builds stay fast and single-file friendly—swap via `imageId` or `src` props.)
  components/
    common/               Logo, ResponsiveImage, Reveal, SectionHeading, PrimaryButton, SecondaryButton,
                          StatisticCard, SearchInput, FilterBar, Tabs, Accordion, Modal, BookingModal,
                          ConfirmationModal, FormInput, EmptyState, LoadingState, ToastNotification,
                          ScrollToTop, Marquee, CtaBanner, HeroSection, PageHero, SocialIcons
    cards/                ProgramCard, TrainerCard, ClassCard, MembershipCard, ArticleCard, TestimonialCard
    layout/               Navbar, MobileMenu, Footer
  context/                MemberContext.tsx (LocalStorage state & actions), ToastContext.tsx (notifications)
  data/                   programs.ts, trainers.ts, classes.ts, memberships.ts, articles.ts, site.ts
  hooks/                  useSEO.ts (page titles & meta descriptions), useCountUp.ts (animated statistics)
  layouts/                MainLayout.tsx (Navbar, main landmark, Footer, skip link, scroll handlers)
  pages/                  Home, About, Programs, ProgramDetails, Trainers, TrainerProfile, Schedule,
                          Membership, Calculator, Dashboard, Journal, ArticleDetails, Contact, NotFound
  styles/                 theme.ts (JS/TS brand color & font tokens mirroring src/index.css)
  index.css               Tailwind CSS v4 entry, `@theme` palette, typography & animation utilities
  types/                  index.ts (TypeScript interfaces for all models)
  utils/                  storage.ts, format.ts, calculator.ts
  App.tsx                 Routing configuration & providers
  main.tsx                React entry point
index.html                Meta tags, fonts, SVG favicon, title
README.md                 This documentation
```

---

## Accessibility, SEO & Performance

- **Semantic HTML:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, proper `<h1>`–`<h3>` hierarchy.
- **Skip to main content link** visible on keyboard focus.
- **Keyboard-friendly modals:** Escape key to close, backdrop click to close, focus moved inside on open, Tab focus trapped inside dialog, focus returned to trigger on close, background scroll locked.
- **Accessible forms:** `<label htmlFor>` on all inputs, `aria-invalid` and `aria-describedby` linked to inline error messages with `role="alert"`.
- **Focus indicators:** High-visibility Electric Lime `:focus-visible` outlines globally.
- **Reduced motion:** `prefers-reduced-motion: reduce` respected in CSS animations/transitions, scroll reveals, smooth scroll, and counters.
- **Per-page SEO:** `useSEO` hook sets unique `document.title`, `meta[name="description"]`, and Open Graph tags on every page and dynamic detail route.

---

## Important Demo Disclaimers

FitForge Template 32 is a **front-end website template**. By design:
- All names, trainer personas, testimonials, addresses, phone numbers, schedules, and prices are **editable demonstration content**.
- No authentication server exists—"Member Dashboard" is a local demo workspace, not a real secure login.
- No payments are collected and no real bookings, emails, or messages are transmitted.
- Calculator results are mathematical estimates based on the Mifflin–St Jeor equation, **not medical advice or a personalized nutrition prescription**.
"# fitforge" 
