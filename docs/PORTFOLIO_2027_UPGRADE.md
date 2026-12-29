# Portfolio 2027 Upgrade Blueprint — Clean UI, SEO & GEO Master Doc

**Project:** `Ishwar-portfolios` (Next.js 16 Static Export · React 19 · TypeScript · Tailwind CSS v4)  
**Target Positioning (2027):** **Software Engineer** (~2 Years Production Experience · Next.js, React, TypeScript, Tailwind CSS, Zustand)  
**Audit Baseline:** Full codebase + [resume_ishwar_sahani.pdf](file:///Users/ishwar/docs/repos/Ishwar-portfolios/public/resume/resume_ishwar_sahani.pdf) (updated Dec 30, 2026)

---

## 1. 2027 Portfolio Philosophy: "Signal Over Sparkles"

In 2027, hiring managers, senior engineering leads, and AI recruiting agents evaluate developer portfolios very differently than in 2023–2025:

1. **Restraint = Seniority (Clean UI):** Junior portfolios stack 10+ glowing/shimmering MagicUI effects on every card. Senior-looking 2027 portfolios (inspired by Linear, Vercel, Raycast) use **whitespace, sharp typography, clear button hierarchy, and 1 subtle signature motion** so a recruiter scans your real impact in **6 seconds**.
2. **Proof of Production Engineering:** Listing pill tags (`React`, `Next.js`) is no longer enough. 2027 portfolios win through **indexable Case Studies** showing architecture, authentication/RBAC, state design (`Zustand` / `Redux Toolkit`), API integration, and Core Web Vitals outcomes.
3. **Dual Discovery (Google SEO + AI/GEO Search):** Recruiters and founders increasingly search via ChatGPT Search, Perplexity, Google AI Overviews, and LinkedIn link previews. Entity consistency across **HTML + JSON-LD + `llms.txt` + Resume PDF** is mandatory.

```mermaid
flowchart LR
  Source["Single Source of Truth (content/*.ts)"] --> UI["Clean Server-First Sections"]
  Source --> CaseStudies["Static Case Studies (/projects/[slug])"]
  Source --> Schema["JSON-LD Graph + Sitemap"]
  Source --> LLMs["Auto-Generated /llms.txt & /llms-full.txt"]
  GitHubAPI["Build-Time GitHub Snapshot"] --> UI
```

---

## 2. Priority 0: Critical Data & Resume Mismatches (Fix First)

> [!WARNING]
> Comparing your latest [resume_ishwar_sahani.pdf](file:///Users/ishwar/docs/repos/Ishwar-portfolios/public/resume/resume_ishwar_sahani.pdf) against your live website content reveals major contradictions—even between two components on the same homepage. Recruiters cross-checking your site and resume will notice these immediately.

| Area | Latest Resume (`Dec 30, 2026`) | Current Website Codebase | Required 2027 Fix |
| :--- | :--- | :--- | :--- |
| **Current Employer** | **Riverhead Software Pvt. Ltd.** (`Aug 2025 – Present`), building **Klakar** & **DiziVizi** | [experience.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/experience.ts#L6-L56) lists *Klakar* and *Dizivizi* as separate employers; [motion-demo.client.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/home/motion-demo.client.tsx#L7-L10) hardcodes *RiverHead Software* in Hero | Make **Riverhead Software Pvt. Ltd.** the primary current employer in `content/experience.ts` & JSON-LD `worksFor`, with **Klakar** and **DiziVizi** as product tracks under it |
| **Previous Employer** | **Recon Aesthetics Private Limited** — *Front End Developer* (`Feb 2025 – Aug 2025`, Gurgaon) | **Completely missing** from [experience.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/experience.ts), [llms.txt](file:///Users/ishwar/docs/repos/Ishwar-portfolios/public/llms.txt), and JSON-LD | Add **Recon Aesthetics Pvt. Ltd.** (`Feb 2025 – Aug 2025`) to `content/experience.ts` |
| **Primary Role Title** | **Software Engineer** (~2 years experience) | Mixes `"Frontend Developer"` ([profile.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/profile.ts#L5)), `"Frontend Engineer"` ([seo.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/lib/seo.ts#L14)), and `"Software Engineer, Frontend"` | Standardize headline title to **Software Engineer** across `profile.ts`, `seo.ts`, JSON-LD, and `llms.txt` |
| **Flagship Projects** | **Klakar** (`Aug '25 – Present`) & **DiziVizi** (`Apr '26 – Present`, Next.js + TS + Maps) | **DiziVizi is missing** from [projects.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/projects.ts#L3), while basic `Todos App` & PHP `MQUAD` sit on the main grid | Put **Klakar** & **DiziVizi** at #1 and #2 as Flagship Case Studies; move older/beginner builds to an archive list or remove `Todos App` |
| **Core Stack Focus** | `Zustand`, `Redux Toolkit`, `MobX`, `shadcn/ui`, `Radix UI`, Auth/RBAC, Swagger/Postman | [skills.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/skills.ts#L11-L30) puts `"MERN Stack"` and `"PERN Stack"` first and omits `Zustand`, `Redux Toolkit`, `shadcn/ui`, `Radix UI`, `RBAC` | Reorder `content/skills.ts` around modern Frontend Engineering, State Management, UI Systems, and Auth/Performance |
| **Certifications** | **HackerRank Frontend Developer (React)** (`Apr '25`), Ducat MERN, Anthropic AI Fluency (`Mar '26`) | Missing **HackerRank React** in [certifications.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/certifications.ts); highlights non-technical *LinkedIn Profile Optimization* | Add **HackerRank Frontend Developer (React)** at the top; remove or demote non-engineering filler cards |
| **Education Details** | B.Tech CSE, *All Saints' College of Technology* (`2023 – 2026`) | Only generic `"B.Tech in Computer Science Engineering"` in [profile.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/profile.ts#L7) | Add institution + graduation year in About & JSON-LD `alumniOf` |
| **Resume Page Hint** | **2 pages** | [command-palette.client.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/ui/command-palette.client.tsx#L118) says `"PDF · 1 page"` | Update hint to `"PDF · Updated for 2027"` |

> [!TIP]
> **2027 Resume & Privacy Hygiene:** Your public [resume_ishwar_sahani.pdf](file:///Users/ishwar/docs/repos/Ishwar-portfolios/public/resume/resume_ishwar_sahani.pdf) currently exposes your exact street address (`Sector-14 Rajiv Nagar...`), `DOB`, and `Gender`, and [layout.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/app/layout.tsx#L53) includes `gender: "male"`. For 2027 ATS standards and anti-scraping privacy, keep location strictly as `Gurugram, Haryana, India` and remove DOB, Gender, and street address.

---

## 3. Page Flow & Section Order Upgrade

Currently, a recruiter has to scroll through **5 tall sections** (including 4 GitHub cards and 5 oversized 280px certificate frames) before reaching your **Projects** at position #6 in [page.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/app/page.tsx#L38-L44).

```mermaid
flowchart TD
  subgraph Current["Current Flow (Projects buried at #6)"]
    C1["1. Hero (Overloaded: 7 blocks)"] --> C2["2. About + 4 Tall GitHub Cards"]
    C2 --> C3["3. Experience"]
    C3 --> C4["4. Certifications (Huge 2-col cards)"]
    C4 --> C5["5. Skills"]
    C5 --> C6["6. Projects"]
    C6 --> C7["7. Contact (No Footer)"]
  end

  subgraph Upgrade2027["2027 Clean Flow (Proof-First Hierarchy)"]
    N1["1. Clean Hero (Value Prop + Primary CTA + Proof Strip)"] --> N2["2. Experience (Riverhead + Recon)"]
    N2 --> N3["3. Flagship Projects & Case Studies (Klakar, DiziVizi, Client Builds)"]
    N3 --> N4["4. Engineering Stack & Skills"]
    N4 --> N5["5. About + Unified Bento GitHub Card"]
    N5 --> N6["6. Verified Certifications (Compact Grid)"]
    N6 --> N7["7. Frictionless Contact (Copy Email + Direct Links)"]
    N7 --> N8["8. Semantic Footer (Sitemap, llms.txt, Freshness)"]
  end
```

---

## 4. Section-by-Section Audit: Kaha-Kaha Kya Improve Karna Hai

### 4.1 Navigation & Command Palette
**Files:** [components/navigation/index.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/navigation/index.tsx), [content/navigation.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/navigation.ts), [command-palette.client.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/ui/command-palette.client.tsx)

- **What's cluttered / broken right now:**
  - `#certifications` exists on the page and in `⌘K`, but is missing from `navbarConfig.links`.
  - Heavy `nav-aurora-shift` blurred orb pseudo-element in [globals.css](file:///Users/ishwar/docs/repos/Ishwar-portfolios/app/globals.css#L381-L398) adds visual tint clutter over page content while scrolling.
  - WhatsApp inquiry text in `CommandPalette` (*"discuss a frontend project"*) contradicts `ContactSection` (*"full-time frontend engineering opportunity"*).
- **2027 Clean Upgrade:**
  - Use a crisp translucent glass pill navbar (`bg-background/80 backdrop-blur-md border-border/60`) without floating color blobs.
  - Order nav links to match the new flow: `Experience`, `Projects`, `Skills`, `About`, `Contact`, plus a clean `Resume` button and `⌘K`.
  - Upgrade `⌘K` Command Palette with direct actions: **"Copy Email Address"**, **"Switch Theme"**, and **"Open Case Study: Klakar / DiziVizi"**.

---

### 4.2 Hero Section (`#home`) — Biggest Visual Declutter Win
**Files:** [components/home/index.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/home/index.tsx), [motion-demo.client.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/home/motion-demo.client.tsx)

- **What's cluttered right now:**
  - **7 stacked blocks in the left column alone:** 2 sparkle/shiny pills → `H1` + tagline → full 110-word summary (duplicated verbatim in `#about`!) with 5 rainbow `rough-notation` highlights → 3 `MagicCard` metrics → 3 competing dark `ShimmerButton`s → infinite `Marquee` (duplicated in `#skills`!) → hardcoded `MotionDemo` 3-card widget.
  - **7 simultaneous visual effects above the fold:** `FlickeringGrid` canvas + `LightRays` (x2) + `SparklesText` + `AnimatedShinyText` + `Highlighter` (x5) + `MagicCard` orbs + `ShimmerButton` (x3).
- **2027 Clean Upgrade:**
  1. **Keep only 1 ambient background:** Keep a subtle CSS radial/grid mask (or ultra-low-opacity static grid) and remove `FlickeringGrid` canvas + double `LightRays` to cut main-thread CPU/battery drain and boost Core Web Vitals (INP/LCP).
  2. **4-Part Left Column Only:**
     - **Availability Badge:** `● Open to Software Engineer Roles · Gurugram / Hybrid / Remote`
     - **Sharp Headline (`<h1>`) + 2-Line Pitch:**
       > **Ishwar Sahani**  
       > *Software Engineer building scalable Next.js, React & TypeScript products.*
     - **True CTA Hierarchy (1 Primary, 1 Secondary, Quick Socials):**
       - Primary solid theme-aware button: `View Case Studies` (`#projects`)
       - Secondary clean outline button: `Download Resume`
       - Minimal icon/text links: `GitHub`, `LinkedIn`, `Copy Email` (stop making every button a `ShimmerButton`!)
     - **Clean 3-Metric Proof Strip:** `~2 Yrs Experience` · `2 Live Startup Products` · `Next.js • TypeScript • Zustand`
  3. **Delete from Hero:** Remove the duplicated 110-word `profile.summary` paragraph, remove the Hero `Marquee`, and remove `motion-demo.client.tsx` (fold its Riverhead/Swagger/Prisma details cleanly into `#experience`).

---

### 4.3 Experience Section (`#experience`)
**Files:** [components/experience/index.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/experience/index.tsx), [content/experience.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/experience.ts)

- **What to improve:**
  - The sticky left column (`360px` wide) uses 4 colorful stat boxes (`"2 Roles"`, `"2 Product tracks"`, `"2 Locations"`, `"9 Focus areas"`) that look auto-generated and squeeze the actual experience cards on laptop screens (`1280px`).
  - Bullet points describe duties rather than engineering ownership.
- **2027 Clean Upgrade:**
  - Switch to a clean **single-column or asymmetric `240px date/company rail + wide content card` timeline** with generous reading width.
  - Structure entries accurately per your 2027 resume:
    1. **Riverhead Software Pvt. Ltd.** — *Software Engineer* (`Aug 2025 – Present · Gurugram`)
       - Nested product pills/tabs or sub-cards for **Klakar** (Artist network: profiles, events, jobs, AI workflows, RBAC/protected routes) and **DiziVizi** (Map-based location video discovery, search & filtering, Next.js + TypeScript).
    2. **Recon Aesthetics Pvt. Ltd.** — *Front End Developer* (`Feb 2025 – Aug 2025 · Gurgaon`)
       - Pixel-perfect Figma-to-React/Next.js component architecture, REST API integration, QA/UX iteration, and browser performance optimization.

---

### 4.4 Projects Section (`#projects`) → Upgrade to Case Studies
**Files:** [components/projects/index.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/projects/index.tsx), [content/projects.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/projects.ts), plus new `app/projects/[slug]/page.tsx`

- **What to improve:**
  - Every project—from a live multi-module startup platform (`Klakar`) to a beginner vanilla JS `Todos App` (`3 KB` screenshot)—gets the exact same card weight and size! That lowers your perceived engineering level.
  - Only external `"Live Demo"` links exist; there is no architectural breakdown for technical interviewers (and zero extra URLs for Google to index).
- **2027 Clean Upgrade:**
  - **Tier 1 — Flagship Case Studies (2 Large Featured Cards):**
    - **Klakar** (`/projects/klakar`) — *Next.js App Router, TypeScript, Tailwind CSS, Zustand, RBAC Auth, AI Workflows*
    - **DiziVizi** (`/projects/dizivizi`) — *Next.js, React, TypeScript, Interactive Map Video Discovery, Geo-Filtering*
    - Each card shows: **Role**, **3 Key Engineering Highlights**, **Tech Stack**, **`Read Case Study →`** (internal static route!), and **`Live Product ↗`**.
  - **Tier 2 — Client & Commercial Deliveries (2 Clean Medium Cards):**
    - **Sandhee** (React + Vite + Tailwind brand storefront) & **Learning Network** (Auth + task/learning workflows).
  - **Remove or Archive:** Drop `Todos App` from the main portfolio (keep it only on GitHub).

---

### 4.5 Skills Section (`#skills`)
**Files:** [components/skills/index.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/skills/index.tsx), [content/skills.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/skills.ts)

- **What to improve:**
  - `MongoDB`, `Express.js`, `React.js`, `Node.js` repeat across 3 different cards (`MERN Stack`, `PERN Stack`, `Backend & API`).
  - Missing your strongest 2027 resume keywords: **`Zustand`**, **`Redux Toolkit`**, **`MobX`**, **`shadcn/ui`**, **`Radix UI`**, **`RBAC / Auth Flows`**, **`Swagger UI`**, **`Postman`**.
- **2027 Clean Upgrade:**
  - Remove the top ticker `Marquee` (static categorized pills are much faster to scan for recruiters) and organize into **5 zero-duplication categories**:
    1. **Core Frontend:** `Next.js (App Router)`, `React 19`, `TypeScript`, `JavaScript (ES6+)`, `HTML5`, `CSS3`
    2. **State & Architecture:** `Zustand`, `Redux Toolkit`, `MobX`, `React Context`, `Reusable Component Systems`
    3. **UI, Styling & Accessibility:** `Tailwind CSS v4`, `shadcn/ui`, `Radix UI`, `Responsive Design`, `WCAG Accessibility`
    4. **APIs, Auth & Backend Familiarity:** `REST APIs`, `Auth & RBAC`, `Protected Routes`, `Node.js / Express`, `PostgreSQL & MongoDB`
    5. **Performance, SEO & Tooling:** `Core Web Vitals`, `Technical SEO & JSON-LD`, `Git & GitHub Actions`, `Swagger UI`, `Postman`, `Figma`

---

### 4.6 About & Live GitHub Section (`#about`, `#github`)
**Files:** [components/about/index.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/about/index.tsx), [github-stats.client.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/about/github-stats.client.tsx)

- **What to improve:**
  - `AboutSection` repeats `profile.summary` word-for-word from Hero.
  - Both `AboutSection` (lines 189–214) AND `GithubStatsClient` (lines 466–485) render identical **"Open GitHub"** and **"View Repositories"** button rows right next to each other!
  - `GithubStatsClient` fetches `api.github.com` purely in the browser (`useEffect`), which causes:
    1. Loading skeleton layout shift on first visit.
    2. Search engine / AI crawlers seeing **zero GitHub stats** in static HTML.
    3. `HTTP 403` rate-limit errors on shared office/coworking Wi-Fi (`60 req/hr` unauthenticated limit).
- **2027 Clean Upgrade:**
  - Write a concise, authentic **About narrative** (how you approach frontend architecture, design-to-code fidelity, and startup ownership + your B.Tech CSE from *All Saints' College of Technology*).
  - **Pre-fetch GitHub data at build time** (in a tiny server loader or `prebuild` JSON snapshot) and pass it as `initialData` props to `GithubStatsClient`! It renders instantaneously in static HTML for SEO, has zero CLS, and refreshes quietly in the background only if stale.
  - Consolidate the 4 separate GitHub glow cards into **1 clean Bento card** (Profile counters + Top Languages bar + 4 Pinned/Top Repos) and remove the duplicate CTA row.

---

### 4.7 Certifications Section (`#certifications`)
**Files:** [components/certifications/index.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/certifications/index.tsx), [content/certifications.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/content/certifications.ts)

- **What to improve:**
  - The entire **510-line component** is marked `"use client"`, breaking your own [README.md](file:///Users/ishwar/docs/repos/Ishwar-portfolios/README.md#L112-L128) architecture rule (*"Use tiny client islands instead of converting full sections to client"*).
  - Each certificate card has a huge `280px` preview container + verbose boilerplate text (*"Every certificate card now prioritizes readable metadata first..."* — meta-commentary about the UI rather than your credentials!).
- **2027 Clean Upgrade:**
  - Convert `CertificationsSection` back to a **Server Component** and extract only `<CertificatePreviewDialog />` (~70 lines) as a `.client.tsx` island.
  - Display a **compact 3-column verified credential grid**: **HackerRank Frontend Developer (React)**, **Anthropic AI Fluency**, and **Ducat MERN Full Stack**, with a clean thumbnail/badge, issuer, date, credential ID, and 1-click `"Preview"` / `"Verify ↗"` action.

---

### 4.8 Contact Section (`#contact`) + NEW Semantic `<Footer />`
**Files:** [components/contact/index.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/contact/index.tsx), plus new `components/footer/index.tsx`

- **What to improve:**
  - Clicking `mailto:` often opens an unconfigured desktop mail client on recruiters' laptops.
  - There is **no `<footer>` landmark** anywhere on the site—the page abruptly terminates after Contact.
- **2027 Clean Upgrade:**
  - Add a **1-click "Copy Email" button** (`ishwar.sahani119@gmail.com` → `Copied ✓`) right beside `Send Email`, `LinkedIn`, and `WhatsApp`.
  - Add a clean, minimal **`<Footer />` Server Component**:
    - Copyright `© 2027 Ishwar Sahani · Software Engineer (Gurugram, India)`
    - Quick links: `Case Studies`, `Resume PDF`, `GitHub`, `LinkedIn`, `/sitemap.xml`, and `/llms.txt` (explicitly discoverable for AI agents).

---

## 5. 2027 SEO & GEO (AI Search) Technical Audit

> [!IMPORTANT]
> Your foundation (`robots.ts` AI bot rules, `ProfilePage` JSON-LD, `llms.txt`, `sr-only` summary) is already ahead of 90% of developers. Fixing the 7 items below takes it to the **top 1% for 2027 Google + AI Search**.

### 5.1 Fix Broken Social / OpenGraph Image Aspect Ratio
- **Bug in [lib/seo.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/lib/seo.ts#L29-L34) & [app/layout.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/app/layout.tsx#L54-L76):** `openGraph.images` and `twitter.images` (`summary_large_image`) use `/images/profile/img-2.jpeg` with vertical portrait dimensions **`899 × 1599`**. LinkedIn, WhatsApp, X, and Slack crop `summary_large_image` cards to **`1.91:1` (`1200 × 630`)**, slicing off the top/bottom of your portrait!
- **Fix:** Add a dedicated **`1200 × 630` landscape OpenGraph card** (via `app/opengraph-image.tsx` with `export const dynamic = "force-static"` or `/public/og-banner-2027.png`) showing your portrait on the right and **"Ishwar Sahani — Software Engineer | Next.js • React • TypeScript"** on the left.

### 5.2 Add Indexable Static Case Study Routes (`/projects/[slug]`)
- **Gap:** `sitemap.xml` currently has only **1 HTML page (`/`)**. Single-page `#hash` links cannot rank independently for technical queries.
- **Fix:** Create `app/projects/[slug]/page.tsx` using `generateStaticParams()` (100% compatible with Next.js `output: "export"`). Each case study gets its own custom `<title>`, meta description, canonical URL, `BreadcrumbList` JSON-LD, and `sitemap.ts` entry!

### 5.3 Fix JSON-LD Schema Bugs & Missing 2027 Properties ([lib/seo.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/lib/seo.ts#L132-L255))
1. **`Person.email` format bug (line 195):** Currently `"mailto:ishwar.sahani119@gmail.com"`. Schema.org `email` expects a plain email string (`"ishwar.sahani119@gmail.com"`), not a `mailto:` URI.
2. **`Person.worksFor` (line 213):** Update from `Klakar` to **`Riverhead Software Pvt. Ltd.`** (and reference `Klakar` & `DiziVizi` under `ItemList` / `SoftwareApplication`).
3. **`ProfilePage.dateModified`:** Google's `ProfilePage` Rich Result guidelines specifically look for `dateCreated` and `dateModified` to rank fresh profiles.
4. **Add `alumniOf` & `hasCredential`:** Add *All Saints' College of Technology* (`CollegeOrUniversity`) and your *HackerRank React* + *Anthropic AI* credentials (`EducationalOccupationalCredential`) to strengthen E-E-A-T entity authority.

### 5.4 Auto-Generate `llms.txt` & `llms-full.txt` at Build Time (Zero Drift)
- **Gap:** `public/llms.txt` and `public/llms-full.txt` are manually edited text files that have already drifted out of sync with your resume.
- **Fix:** Delete static `public/llms*.txt` and create **`app/llms.txt/route.ts`** and **`app/llms-full.txt/route.ts`** (`export const dynamic = "force-static"`) that generate clean Markdown directly from `content/profile.ts`, `content/experience.ts`, `content/projects.ts`, and `content/skills.ts` during `pnpm build`!

### 5.5 Stop Meta Keyword Stuffing ([lib/seo.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/lib/seo.ts#L42-L96))
- **Gap:** `siteConfig.keywords` packs **47 near-duplicate keyword permutations** (`Frontend Developer Gurgaon`, `Front End Developer Gurgaon`, `Frontend Engineer Gurgaon`...). Google ignores `<meta name="keywords">`, while spam heuristics flag 40+ repetitive city/title lists.
- **Fix:** Trim `siteConfig.keywords` to **8–10 clean brand/role identifiers** and weave natural location/stack phrases (`Gurugram / Gurgaon`, `Next.js App Router`, `Software Engineer`) into real visible section headings and case study copy.

### 5.6 Add `lastModified` to `app/sitemap.ts`
- Include `lastModified: new Date()` (or content update ISO date) on `/` and `/projects/[slug]` entries in [app/sitemap.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/app/sitemap.ts), and remove the PDF from XML page entries if you want cleaner HTML crawl focus (or keep PDF with accurate `lastModified`).

### 5.7 Custom Domain Upgrade (Highest Off-Code SEO Multiplier)
- Move from `ishwar8264.github.io` to a clean custom domain (**`ishwarsahani.com`** or **`ishwarsahani.dev`**) via GitHub Pages custom domain (`public/CNAME`) + `NEXT_PUBLIC_SITE_URL`. GitHub Pages automatically `301`-redirects `ishwar8264.github.io` to your custom domain!

---

## 6. Clean Codebase & Performance Hygiene

| File / Target | Issue Found | Clean Action |
| :--- | :--- | :--- |
| `components/ui/{animated-gradient-text,border-beam,retro-grid,text-reveal,typing-animation,word-rotate}.tsx` | **6 completely unused UI files** (`0` imports across the repo) | Delete dead components to keep `components/ui/` lean |
| `public/images/profile/img-1.jpeg` (`38 KB`) & `img-2.jpeg` (`164 KB`) | Unused `.jpeg` duplicates (UI uses `.webp`) | Replace `img-2.jpeg` reference in `seo.ts` with a `1200×630` OG banner and delete unused `.jpeg` files |
| [next.config.ts](file:///Users/ishwar/docs/repos/Ishwar-portfolios/next.config.ts#L7-L20) | Legacy `remotePatterns` (`github-readme-stats`, `streak-stats`, `activity-graph`) no longer used anywhere | Remove unused `remotePatterns` block |
| Hardcoded button gradients (`background="linear-gradient(115deg, rgb(15,23,42)...)"`) | Breaks color harmony on Light / Ocean / Sunset / Forest themes | Use theme token variants (`bg-primary text-primary-foreground`, `variant="outline"`, `variant="ghost"`) from [button.tsx](file:///Users/ishwar/docs/repos/Ishwar-portfolios/components/ui/button.tsx) |
| Canvas & Pointer Listeners | `FlickeringGrid` 20fps canvas + 15+ `MagicCard`/`ModernGlowCard` pointermove trackers on one page | Reserve cursor-glow for Flagship Project cards only; use clean 1px `border-border/80 hover:border-primary/40` transitions elsewhere |

---

## 7. Phased Execution Roadmap

- [x] **Phase 1 — Data & Resume 100% Sync:** Update `content/profile.ts`, `content/experience.ts` (Riverhead Software + Recon Aesthetics), `content/projects.ts` (Klakar, DiziVizi & Nikharta Roop with 5-screen interactive galleries), `content/skills.ts` (6 balanced full-stack pillars with official SVG links), and `content/certifications.ts` (Anthropic AI, HackerRank React, Ducat MERN, P2E AI).
- [x] **Phase 2 — 2027 Clean UI Declutter & Layout Reorder:** Floating specular glass dock Navbar with spring active pill & Pikaicons `⌘K`, precision Hero + Aceternity-style centered Experience timeline + Left-Right multi-screen Featured Work dialogs + 6-card `<TechBadge />` Engineering Stack + structured About & SSR-prefetched GitHub Bento + Verified Certifications + Spinning-border Contact & 3-column `<Footer />`.
- [x] **Phase 3 — Technical SEO & GEO 2027 Upgrade:** Generated `1200×630` studio OpenGraph & Twitter cards (`app/opengraph-image.png`, `app/twitter-image.png`), fixed JSON-LD (`email`, `worksFor`, `dateModified`, `alumniOf`, `hasCredential`, `SoftwareApplication`), converted `llms.txt` & `llms-full.txt` to build-time static Route Handlers, trimmed stuffed keywords, and pre-snapshotted GitHub data at build time (`lib/github.ts`).
- [x] **Phase 4 — Static Case Study Pages & Repo Cleanup:** Added `app/projects/[slug]/page.tsx` static routes (`/projects/klakar`, `/projects/dizivizi`, `/projects/nikharta-roop`) with `BreadcrumbList` JSON-LD, registered all routes & gallery images in `app/sitemap.ts`, removed 15 unused UI files + unused `rough-notation` package + legacy duplicate `.jpeg`/`.webp` assets, bumped `sw.js` cache to `v2`, and verified `tsc`, `eslint`, and `next build`.
