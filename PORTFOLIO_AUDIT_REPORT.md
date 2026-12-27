# Complete Portfolio Website Audit — Eranda Buddhika

**Audit Date:** December 26, 2026  
**Target Repository:** `d:\My Projects\eranda-portfolio` (`https://github.com/Eranda342/eranda-portfolio.git`, branch `main`)  
**Live Website:** `https://www.eranda.tech`  
**Audit Mode:** Inspection-only (no existing files modified, deleted, renamed, or refactored)  
**Context:** Post-graduation transition — graduated **December 4, 2026** (BSc (Hons) Computer Science, NSBM Green University / University of Plymouth, UK), transitioning from university student to Computer Science graduate seeking software development opportunities.

---

## Executive Summary

The portfolio has a strong visual foundation: a dark-mode cyan glassmorphism aesthetic, smooth Lenis scrolling, scroll-driven storytelling (`EngineeringProcess`), and clean section-level organization in `src/components/sections/`.

However, the audit uncovered **several critical issues** across career positioning, accessibility/HTML validity, missing assets, performance, and repository bloat:

1. **Outdated Career Positioning (Everywhere):** The site, resume PDF (`public/files/Eranda_Buddhika_Resume.pdf`), and data files still present Eranda as a *"Final-Year Computer Science Student"*, *"Expected Graduation: 2026"*, and *"Seeking Software Engineering Internship opportunities"* rather than a recent Computer Science graduate (graduated Dec 4, 2026).
2. **Severe Performance Bottleneck (LCP 27.2 s mobile / 4.8 s desktop):** Existing Lighthouse reports (`lh-mobile.json`, `lh-desktop.json`) show a **4,963 KiB** initial payload, ~97% of which is a single unoptimized **4.83 MB** portrait PNG (`src/imports/Me.png`, 2449×3265 px).
3. **Broken `asChild` Prop in `Button.tsx` (Invalid HTML / Accessibility):** [Button.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/ui/Button.tsx#L10-L31) accepts `asChild` but ignores it and always renders `<button>`. In `Hero.tsx`, this nests `<a>` tags inside `<button>` elements — invalid HTML that hurts accessibility, keyboard navigation, and screen readers.
4. **Missing Public Assets & Placeholder Metadata:**
   - `public/manifest.json` references `/icon-192.png` and `/icon-512.png`, neither of which exists.
   - `src/config/site.ts` / `src/config/seo.ts` reference `/og.png`, which does not exist.
   - `src/config/seo.ts` (currently unused) contains `@yourhandle` placeholders.
   - Domain mismatch across files: `https://www.eranda.tech` (user's live URL) vs `https://eranda.tech` (`site.ts`, `robots.txt`, `sitemap.xml`, `projects.ts`, resume) vs `https://eranda.dev` (`src/data/socials.ts`).
5. **Massive Dependency & Template Bloat:** `package.json` declares ~65 dependencies (including MUI, Three.js, Recharts, React Router, React DnD, and all 27 `@radix-ui/*` packages), yet the **active application imports only 7 runtime packages** (`react`, `react-dom`, `motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`).
6. **Build & TypeScript Checks Not Executable Locally:** `node_modules` is **not installed** in `d:\My Projects\eranda-portfolio`, so `tsc` and `vite build` could not be executed offline during this inspection-only audit.

---

## 1. Project Architecture

### Technology Stack & Framework Versions
From [package.json](file:///d:/My%20Projects/eranda-portfolio/package.json):
- **Framework:** React `18.3.1` (declared in `peerDependencies` as optional — unusual; not listed in `dependencies`!)
- **Language:** TypeScript `^6.0.3` (note: `@types/react` is `^19.2.17` while peer React is `18.3.1` — major version mismatch!)
- **Build Tool:** Vite `6.3.5` with `@vitejs/plugin-react` `4.7.0`
- **Styling:** Tailwind CSS `4.1.12` via `@tailwindcss/vite` `4.1.12` (CSS-first config)
- **Animation:** `motion` `12.23.24` (Framer Motion v12)
- **Smooth Scrolling:** `lenis` `^1.3.23`
- **Icons:** `lucide-react` `0.487.0`
- **Utilities:** `clsx` `2.1.1`, `tailwind-merge` `3.2.0`
- **Package Manager:** `pnpm` (`pnpm-lock.yaml`, `pnpm-workspace.yaml`)

> **Note:** `package.json` name is still `"@figma/my-make-file"` (version `0.0.1`), confirming this repo originated from a Figma Make starter template.

### Project Folder & File Structure
```text
eranda-portfolio/
├── guidelines/Guidelines.md
├── public/
│   ├── favicon.svg
│   ├── manifest.json
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── files/Eranda_Buddhika_Resume.pdf     (58.7 KB, 1 page)
│   └── projects/
│       ├── agrobridge.jpeg                  (603.0 KB, 2518×1869)
│       ├── Eranda_portfolio.jpeg            (1,762.1 KB, 1864×6902)
│       ├── furnitureviz.png                 (148.8 KB, 1887×986)
│       ├── process_step_1.png .. 5.png      (3,062.1 KB total, 1024×1024 each)
│       └── aurora.svg, halcyon.svg, mira.svg, nebula.svg  (UNUSED placeholders)
├── src/
│   ├── main.tsx                             (entry point)
│   ├── vite-env.d.ts
│   ├── app/
│   │   ├── App.tsx                          (root composition)
│   │   └── components/ui/button.tsx         (duplicate shadcn Button)
│   ├── components/
│   │   ├── figma/ImageWithFallback.tsx
│   │   ├── sections/                        (13 files; Cursor.tsx unused)
│   │   ├── ui/                              (53 files; only 7 actively used)
│   │   └── webgl/                           (4 files; HeroScene.tsx unused)
│   ├── config/                              (navigation.ts, seo.ts [unused], site.ts)
│   ├── data/                                (about.ts, experience.ts [unused], projects.ts, skills.ts, socials.ts)
│   ├── hooks/                               (5 hooks; useParallax.ts & useScrollProgress.ts unused)
│   ├── imports/Me.png                       (4,712.2 KB / 4.83 MB, 2449×3265)
│   ├── styles/                              (index.css, fonts.css, tailwind.css, theme.css, tokens.css, glass.css, animations.css, globals.css [0 B])
│   ├── types/index.ts
│   └── utils/cn.ts
├── index.html
├── lh-desktop.json                          (493.9 KB stale Lighthouse report, Jun 2026)
├── lh-mobile.json                           (444.1 KB stale Lighthouse report, Jun 2026)
├── default_shadcn_theme.css                 (unused root file)
├── postcss.config.mjs                       (empty export, unnecessary with Tailwind v4 Vite plugin)
├── pnpm-workspace.yaml                      (contains unresolved placeholder strings)
├── tsconfig.json / tsconfig.node.json
└── vite.config.ts
```

### Main Entry Points & Routing
- **HTML Entry:** [index.html](file:///d:/My%20Projects/eranda-portfolio/index.html) mounts `<div id="root"></div>` and loads `/src/main.tsx`.
- **JS Entry:** [src/main.tsx](file:///d:/My%20Projects/eranda-portfolio/src/main.tsx) imports `App` and `./styles/index.css`.
- **Root App:** [src/app/App.tsx](file:///d:/My%20Projects/eranda-portfolio/src/app/App.tsx) wraps the single-page layout in `<MotionConfig reducedMotion="user">` with a skip-to-content link, `<SmoothScroll />`, `<Nav />`, `<main>`, and `<Footer />`.
- **Routing:** Pure single-page anchor navigation (`#top`, `#about`, `#skills`, `#work`, `#experience`, `#contact`) driven by `Lenis.scrollTo()` with `-80px` offset in [SmoothScroll.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/SmoothScroll.tsx#L27-L38). Although `react-router` `7.13.0` is installed in `package.json`, it is **never imported or used**.

### Component Architecture
- **Active sections (in render order):** `SmoothScroll`, `Nav`, `Hero`, `Marquee`, `About`, `Skills`, `Work`, `EngineeringHighlights`, `EngineeringProcess`, `Experience`, `Contact`, `Footer`.
- **Active custom UI primitives:** `Button.tsx`, `Container.tsx`, `GlassCard.tsx`, `ProjectImage.tsx`, `Reveal.tsx`, `SectionHeading.tsx`, `TiltCard.tsx`, plus `figma/ImageWithFallback.tsx`.
- **Active canvas effects (lazy-loaded):** `ParticleNetwork.tsx` (in `Hero`), `WaveBackground.tsx` (in `About`, mounted via `useInViewMount`), `MatrixRain.tsx` (in featured `AgroBridge` card). Note: despite living in `src/components/webgl/`, all three use HTML5 **2D Canvas**, not WebGL.
- **Unused / orphaned components:** `Cursor.tsx`, `HeroScene.tsx`, 46+ shadcn primitives in `src/components/ui/`, and `src/app/components/ui/button.tsx`.

### Styling Approach
- Imported via [src/styles/index.css](file:///d:/My%20Projects/eranda-portfolio/src/styles/index.css): `fonts.css` → `tailwind.css` → `theme.css` → `tokens.css` → `glass.css` → `animations.css`.
- **Conflict/overlap:** `theme.css` defines light/dark shadcn CSS variables (`--accent: #e9ebef` / `#269 0 0`), which are then overridden in `tokens.css` (`--accent: #22D3EE`, `--bg-0: #050816`). Both define `:root` tokens and base rules, creating unnecessary CSS bloat and subtle specificity traps.

### Dependencies & Purposes
- **Actively imported (7 packages):** `react`, `react-dom`, `motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`.
- **Unused runtime dependencies (58+ packages):** `@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`, `@popperjs/core`, `three`, `@react-three/fiber`, `@react-three/drei`, `canvas-confetti`, `class-variance-authority` (only in unused shadcn button), `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `next-themes`, `react-day-picker`, `react-dnd`, `react-dnd-html5-backend`, `react-hook-form`, `react-popper`, `react-resizable-panels`, `react-responsive-masonry`, `react-router`, `react-slick`, `recharts`, `sonner`, `tw-animate-css` (imported in `tailwind.css`? check — not used actively), `vaul`, and all **27 `@radix-ui/react-*` packages**.

### Build & Deployment Configuration
- **Build script:** `"build": "tsc -b && vite build"`
- **Dev script:** `"dev": "vite"`
- **No test, lint, or preview scripts** in `package.json`.
- **Vite config** ([vite.config.ts](file:///d:/My%20Projects/eranda-portfolio/vite.config.ts)): Includes a custom `figmaAssetResolver()` plugin (`figma:asset/` alias — unused), `@vitejs/plugin-react`, `@tailwindcss/vite`, `@` → `./src` alias, and `assetsInclude: ['**/*.svg', '**/*.csv']`.
- **TypeScript config** ([tsconfig.json](file:///d:/My%20Projects/eranda-portfolio/tsconfig.json)): `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`, `ignoreDeprecations: "6.0"`.
- **Vercel config:** No `vercel.json` or `.vercel/` directory exists in the repository; deployment relies on Vercel's default Vite auto-detection.

---

## 2. Current Website Content

| Section | Source File(s) | Components Used | Current Content Summary | Outdated / Needs Update |
| :--- | :--- | :--- | :--- | :--- |
| **Navigation bar** | [Nav.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Nav.tsx), [navigation.ts](file:///d:/My%20Projects/eranda-portfolio/src/config/navigation.ts) | `Nav` | Floating pill bar with `EB` monogram, links (`About`, `Skills`, `Projects`, `Experience`, `Contact`), `Resume` download button, mobile overlay menu with GitHub/LinkedIn/Email. | Nav label says `Experience` but section heading says `EDUCATION / My Journey So Far` — mismatch. Mobile menu lacks a Resume download button. |
| **Hero** | [Hero.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Hero.tsx), [site.ts](file:///d:/My%20Projects/eranda-portfolio/src/config/site.ts) | `Hero`, `ParticleNetwork`, `ImageWithFallback`, `Button` | Badge: *"Available for opportunities · 2026"*. Title: *Eranda / Buddhika*. Subtitle: *"Final-Year Computer Science Student. Building scalable web applications, AI-powered systems, and modern digital experiences..."* CTAs: View My Work, GitHub, LinkedIn. Floating B&W portrait. | **"Final-Year Computer Science Student"** is outdated. *"AI-powered systems"* is claimed in the Hero, but none of the 3 listed projects are AI systems. Update badge to reflect CS graduate open to full-time software engineering roles. |
| **Marquee** | [Marquee.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Marquee.tsx) | `Marquee` | Scrolling tech list: React, TypeScript, Next.js, Node.js, Tailwind CSS, Framer Motion, MongoDB, Docker, Express.js, Figma, WebSockets, REST APIs, Vercel. | Minor: lacks `role="region"`/`aria-hidden` on duplicated items so screen readers read every item twice. |
| **About Me** | [About.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/About.tsx), [about.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/about.ts) | `About`, `WaveBackground`, `TiltCard`, `Reveal`, `Container`, `ImageWithFallback` | Heading: *"A quiet builder, focused on craft."* Bio: *"Final-year Computer Science student at the University of Plymouth..."* Metrics: `Final Year / BSc Computer Science`, `Full-Stack / React, Node.js, TypeScript`, `2026 / Expected Graduation`. | **"Final-year Computer Science student"** and **"2026 / Expected Graduation"** are outdated (graduated Dec 4, 2026). Clarify NSBM Green University + University of Plymouth partnership accurately. Reuses the same 4.83 MB `Me.png` photo as Hero. |
| **Skills** | [Skills.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Skills.tsx), [skills.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/skills.ts) | `Skills`, `Shape3D`, `TiltCard`, `Reveal`, `SectionHeading`, `Container` | 6 cards: Frontend, Backend, Database & Cloud, Real-Time Systems, Tools & DevOps, UI/UX Design. | Lists `Next.js` and `Docker` as core skills, though `Experience.tsx` lists them under *"Current Learning Focus"* and resume lists Docker under *"Actively learning"*. Resume also lists `Java`, `MySQL`, `PostgreSQL`, `Postman`, which are missing from `skills.ts`. |
| **Projects** | [Work.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Work.tsx), [projects.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/projects.ts) | `Work`, `FeaturedProjectCard`, `ProjectCard`, `ProjectImage`, `MatrixRain`, `GlassCard`, `TiltCard` | 1 featured project (`AgroBridge`) + 2 supporting projects (`Eranda Portfolio`, `FurnitureViz`). | `AgroBridge` has `liveUrl: ''` despite resume claiming *"Live Demo"*. `Eranda Portfolio` uses `https://eranda.tech` (no `www`). No outcomes/impact metrics or architecture details despite `Project` type supporting them. |
| **Engineering Highlights** | [EngineeringHighlights.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/EngineeringHighlights.tsx) | `EngineeringHighlights`, `GlassCard`, `TiltCard`, `Reveal` | 4 cards: Full-Stack Web Development, Real-Time Applications, Database & Cloud, UI/UX Development. | Duplicates the `Capabilities` label and overlaps heavily with the `Skills` section right above it (both use `label="Capabilities"`). |
| **Engineering Process** | [EngineeringProcess.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/EngineeringProcess.tsx) | `EngineeringProcess` | 5-step scroll-driven sticky showcase (Problem Discovery → Deployment & Continuous Learning) with 5 PNG images (3.06 MB total). | Lists `Jest` and `CI/CD` in steps 4 & 5, though neither appears in `skills.ts` or any project repo config (no tests in this portfolio). Images are large unoptimized PNGs. |
| **Work Experience / Education** | [Experience.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Experience.tsx) (unused: [experience.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/experience.ts)) | `Experience`, `GlassCard`, `TiltCard`, `Reveal` | Heading: `EDUCATION / My Journey So Far`. 3 cards: `Education`, `Current Focus`, `Career Goals`. | Hardcodes `journeyData` instead of reading `src/data/experience.ts`. Still says *"Expected Graduation: 2026"*, *"Final-year Computer Science student"*, and *"Seeking Software Engineering Internship opportunities"*. |
| **Contact** | [Contact.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Contact.tsx), [socials.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/socials.ts) | `Contact`, `Reveal`, `Container` | Badge: *"Available for Internships • 2026"*. Title: *"Open to Opportunities."* 3 info cards (Location: Colombo, Sri Lanka; Education; Status: Seeking Internship Opportunities). Buttons: Email Me, Download Resume. Social cards: GitHub, LinkedIn, Phone. | **"Available for Internships • 2026"**, **"Final-year Computer Science student"**, and **"Seeking Internship Opportunities"** are all outdated. Location mismatch: website says **Colombo, Sri Lanka** while resume says **Mawanella**. `Download Resume` button hardcodes path instead of using `socialLinks.resume`. |
| **Footer** | [Footer.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Footer.tsx) | `Footer` | Dynamic year `© {new Date().getFullYear()} Eranda Buddhika`, tagline *"Designed and developed by Eranda Buddhika."*, Back to top link. | Clean; `siteConfig` import is commented out on line 1. |

---

## 3. Visual Design and User Experience

- **Visual Identity:** Cohesive dark-space + electric cyan palette (`#050816`, `#0A1029`, `#111836` backgrounds with `#22D3EE`, `#38BDF8`, `#00E5FF` accents). Very clean modern developer aesthetic.
- **Typography:** `Inter` (body/UI), `Instrument Serif` (headings/italic accents), `JetBrains Mono` (labels/meta). Loaded via CSS `@import url(...)` in `src/styles/fonts.css` — this is render-blocking!
- **Color Palette & Contrast:** Lighthouse flagged `color-contrast` failures on desktop and mobile. `--ink-3: #555c6d` against `#050816` has low contrast (~2.9:1, failing WCAG AA 4.5:1 for small text like `scroll to explore`, `— About`, and footer metadata).
- **Layout & Spacing:** Generous `marginTop: '140px'` between sections in `App.tsx` (in addition to `py-20` inside each section — totaling ~220–300px vertical gaps). On mobile viewports, this creates excessive vertical scrolling.
- **Animations & Transitions:** High polish overall (`motion/react` blur-in reveals, smooth scroll, 3D tilt cards, scroll-pinned `EngineeringProcess`, hovering screenshot scroll in `ProjectCard`). Respects `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` and `useReducedMotion`. Minor concern: `Hero.tsx` uses continuous `mousemove` listeners and `blur-[140px]` large radial divs, which can hurt mobile GPU performance.
- **Background Effects:** `ParticleNetwork`, `WaveBackground`, and `MatrixRain` are nicely lazy-loaded and tier-scaled by `useDeviceTier`. However, `useDeviceTier` only checks UA and `deviceMemory` (unsupported in Safari/Firefox).
- **Image Quality & Placement:**
  - `src/imports/Me.png` (2449×3265, **4.83 MB**) is massively oversized for its rendered container (`max 550×710` on desktop, `300×400` on mobile) and duplicated across Hero and About.
  - `Eranda_portfolio.jpeg` (1864×6902, **1.76 MB**) is extremely tall for a hover-scroll preview card.
  - `process_step_1–5.png` (1024×1024 each, **3.06 MB total**) are unoptimized PNGs.
- **Responsiveness & Mobile UX:**
  - `EngineeringProcess.tsx` properly switches from a sticky split layout (`lg:flex`) to a stacked vertical timeline on mobile (`lg:hidden`).
  - `Nav.tsx` mobile overlay lacks a Resume download button and focus-trap/Escape-key handling.
  - Notice `Hero.tsx` sets `overflow-hidden` on `<section>`, and `App.tsx` sets `overflow-x-clip`.
- **Visual Inconsistencies:**
  - `About.tsx` uses indigo/purple inline tints (`rgba(99,102,241,0.20)` and `rgba(168,85,247,0.10)`) on metric cards and the portrait overlay — clashing with the cyan/sky palette used everywhere else.
  - `EngineeringProcess.tsx` uses a darker `#02040a` background instead of `var(--bg-0)` (`#050816`), creating hard horizontal seam lines above and below it.
  - Both `Skills` and `EngineeringHighlights` use the exact same eyebrow label: `"Capabilities"`.

---

## 4. Projects Audit

### Project 1: AgroBridge – Smart Paddy Stock & Supply Management System *(Featured)*
- **Source Data:** [projects.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/projects.ts#L4-L25)
- **Description:** Full-stack agricultural marketplace connecting verified farmers and mill owners through a centralized digital platform.
- **Tech Stack (portfolio):** React, Node.js, Express.js, MongoDB, Socket.IO, JWT, Cloudinary, Microsoft Azure
- **GitHub Link:** `https://github.com/Eranda342/Smart-Paddy-Stock-Supply-Management-System.git`
- **Live Demo:** `''` (empty in `projects.ts` — **mismatch with resume**, which lists *"Live Demo"* text)
- **Screenshot:** `/projects/agrobridge.jpeg` (603.0 KB, 2518×1869)
- **Presentation:** Tier 1 split card with `MatrixRain`, problem/solution, 5 features, 4 metric badges (`Jan 2026 – May 2026`, `Academic Project`, `Full-Stack Developer`, `MERN Stack`).
- **Missing / Improvements Needed:**
  - Resume mentions **"15+ RESTful API endpoints"** and **MVC architecture** — neither is mentioned in the portfolio card.
  - Missing `architecture` and `outcome` fields (both already exist on the `Project` TypeScript interface).
  - Add a working live demo URL (or remove "Live Demo" from the resume).
  - Compress `agrobridge.jpeg` to WebP (~80–120 KB).

### Project 2: Eranda Portfolio
- **Source Data:** [projects.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/projects.ts#L26-L36)
- **Description:** Production-grade developer portfolio featuring cinematic glassmorphism UI, responsive layouts, smooth scrolling, interactive animations, and modern frontend architecture built for performance and accessibility.
- **Tech Stack (portfolio):** React, TypeScript, Tailwind CSS, Framer Motion, Vite
- **GitHub Link:** `https://github.com/Eranda342/eranda-portfolio.git`
- **Live Demo:** `https://eranda.tech` (canonical mismatch with `https://www.eranda.tech`)
- **Screenshot:** `/projects/Eranda_portfolio.jpeg` (1,762.1 KB, 1864×6902)
- **Source/README Cross-Check:** Matches `README.md` stack, though `README.md` omits TypeScript details and claims *"Performance Optimized"* while current Lighthouse mobile score is **65** (LCP 27.2 s).
- **Missing / Improvements Needed:** Compress `Eranda_portfolio.jpeg` (1.76 MB is huge for a supporting card) and update the screenshot after the post-graduation upgrade.

### Project 3: FurnitureViz — Room Designer
- **Source Data:** [projects.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/projects.ts#L37-L47)
- **Description:** Professional 2D and 3D furniture visualization platform for interior designers (2D canvas room layout, interactive 3D preview, catalog management, custom 3D model uploads, save/load projects).
- **Tech Stack (portfolio):** React, Three.js, Node.js, Express.js, MongoDB
- **GitHub Link:** `https://github.com/Eranda342/FurnitureViz`
- **Live Demo:** `''` (none)
- **Screenshot:** `/projects/furnitureviz.png` (148.8 KB, 1887×986)
- **Source/README Cross-Check:** Local source repo not present in this workspace, so README verification could not be performed directly.
- **Missing / Improvements Needed:** Add project timeline/role/team size, key features, and a live demo or short demo GIF/video if available. FurnitureViz is **not listed on the resume PDF** — consider adding it for consistency.

### General Portfolio Gap
- Only **3 projects** are showcased (1 is the portfolio itself), so the `"Show All Projects"` toggle in `Work.tsx` is dead/unreachable (`hiddenSupporting.length === 0`).
- No non-project academic/external repositories are linked. Adding 1–2 additional completed projects (if available on GitHub) would strengthen the graduate profile.

---

## 5. Personal Information and Career Positioning

Every occurrence of student/graduation/engineer/career-status copy found across the repo:

| File | Line | Current Text | Status |
| :--- | :--- | :--- | :--- |
| [Hero.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Hero.tsx#L70) | 70 | `Available for opportunities · 2026` | Update (remove year or specify graduate / full-time availability) |
| [Hero.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Hero.tsx#L99) | 99 | `Final-Year Computer Science Student. Building scalable web applications, AI-powered systems...` | **OUTDATED** — graduated Dec 4, 2026 |
| [about.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/about.ts#L3) | 3 | `Final-year Computer Science student at the University of Plymouth.` | **OUTDATED** |
| [about.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/about.ts#L6) | 6 | `{ k: 'Final Year', v: 'BSc Computer Science' }` | **OUTDATED** |
| [about.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/about.ts#L8) | 8 | `{ k: '2026', v: 'Expected Graduation' }` | **OUTDATED** — update to `Dec 2026` / `Graduated` |
| [experience.ts](file:///d:/My%20Projects/eranda-portfolio/src/data/experience.ts#L5-L14) | 5–14 | `period: '2023 — 2026'`, `Expected Graduation: 2026.` *(file unused)* | **OUTDATED** |
| [Experience.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Experience.tsx#L17) | 17 | `Expected Graduation: 2026` | **OUTDATED** |
| [Experience.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Experience.tsx#L59) | 59 | `Seeking Software Engineering Internship opportunities` | **OUTDATED** — now seeking graduate / junior / entry-level SWE roles |
| [Experience.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Experience.tsx#L63) | 63 | `Growing into a professional Software Engineer` | Review phrasing |
| [Experience.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Experience.tsx#L105) | 105 | `Final-year Computer Science student focused on full-stack development...` | **OUTDATED** |
| [Contact.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Contact.tsx#L25) | 25 | `Available for Internships • 2026` | **OUTDATED** |
| [Contact.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Contact.tsx#L41) | 41 | `Final-year Computer Science student seeking internship and graduate software engineering opportunities.` | **OUTDATED** |
| [Contact.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Contact.tsx#L73) | 73 | `Seeking Internship Opportunities` | **OUTDATED** |
| [site.ts](file:///d:/My%20Projects/eranda-portfolio/src/config/site.ts#L3) | 3 | `role: 'Software Engineer'` | Review (inconsistent with `Full-Stack Developer` in `<title>`) |
| [index.html](file:///d:/My%20Projects/eranda-portfolio/index.html#L8-L11) | 8–11 | `<title>... \| Full-Stack Developer</title>` vs `og:title: ... \| Software Engineer` | Inconsistent title & OG title |
| [manifest.json](file:///d:/My%20Projects/eranda-portfolio/public/manifest.json#L4) | 4 | `Portfolio of Eranda Buddhika, Software Engineer.` | Review for consistency |
| [Eranda_Buddhika_Resume.pdf](file:///d:/My%20Projects/eranda-portfolio/public/files/Eranda_Buddhika_Resume.pdf) | p. 1 | `SEEKING SOFTWARE ENGINEER INTERNSHIP`, `Final-year BSc (Hons) Computer Science undergraduate`, `Expected Graduation: 2026`, `Mawanella` | **OUTDATED** — update PDF to match post-graduation status and consistent location |

> **Location mismatch:** Website says **Colombo, Sri Lanka** (`site.ts`, `index.html`, `Contact.tsx`), whereas the resume PDF says **Mawanella**. Pick one consistent location (e.g., `Sri Lanka` or `Mawanella / Colombo, Sri Lanka`).

---

## 6. SEO and Performance

### SEO Metadata & Indexing
- **`<title>` & `<meta name="description">`:** Present in `index.html`, but inconsistent with `og:title` (`Full-Stack Developer` vs `Software Engineer`).
- **Open Graph:** Missing `og:url`, `og:image`, and `og:site_name` in `index.html`.
- **Twitter Card:** Has `twitter:card="summary_large_image"` but no `twitter:title`, `twitter:description`, or `twitter:image`.
- **Missing Canonical Tag:** No `<link rel="canonical" href="https://www.eranda.tech/" />`.
- **Structured Data:** No JSON-LD (`Person` schema) for rich search results.
- **Unused `seo.ts`:** [src/config/seo.ts](file:///d:/My%20Projects/eranda-portfolio/src/config/seo.ts) is never imported and contains `@yourhandle` placeholders and a missing `/og.png`.
- **Favicon & Manifest:** `/favicon.svg` exists (note: defines two overlapping `<text>` elements for `EB`). `manifest.json` references **`/icon-192.png` and `/icon-512.png`, both missing**.
- **`robots.txt` & `sitemap.xml`:** Both exist in `public/` and reference `https://eranda.tech` (non-www). `sitemap.xml` has stale `<lastmod>2026-06-09</lastmod>`.

### Existing Lighthouse Metrics (`lh-desktop.json` & `lh-mobile.json`, June 8, 2026)

| Metric | Desktop | Mobile | Assessment |
| :--- | :--- | :--- | :--- |
| **Performance** | **76** | **65** | Needs work |
| **Accessibility** | **92** | **91** | Good, fix contrast & targets |
| **Best Practices** | **100** | **100** | Excellent |
| **SEO** | **83** | **82** | Needs work |
| **FCP** | 1.0 s | 2.2 s | Needs improvement on mobile |
| **LCP** | **4.8 s** | **27.2 s** | **Critical failure** |
| **TBT** | 0 ms | 330 ms | Moderate on mobile |
| **CLS** | 0 | 0.004 | Excellent |
| **Total Payload** | **4,963 KiB** | **4,963 KiB** | **Critical (`Me.png` = ~4.7 MB)** |
| **Unused JS** | 44 KiB / 119 KiB | 44 KiB / 119 KiB | ~38% unused in main chunk |
| **Main-Thread Work** | — | 5.4 s | High on mobile |
| **Render-Blocking** | Est. 620 ms saved | — | Google Fonts `@import` in CSS |

> **Note on `robots.txt` Lighthouse Error:** In the June 2026 local preview run, `robots.txt` returned HTML (`22 errors found`) because it likely wasn't present yet or was caught by SPA fallback. Re-verify on `https://www.eranda.tech/robots.txt` after the next deploy.

### Key Optimization Opportunities
- **Image Optimization:** Convert `Me.png` (4.83 MB → resize to ~1000px wide WebP/AVIF, ~50–100 KB), `Eranda_portfolio.jpeg` (1.76 MB → ~150 KB WebP), `agrobridge.jpeg` (603 KB → ~100 KB WebP), and `process_step_1–5.png` (3.06 MB → ~350 KB total WebP). Expected payload reduction: **>90%**.
- **Font Loading:** Move Google Fonts from CSS `@import` in `src/styles/fonts.css` to `<link rel="preconnect">` + `<link rel="stylesheet">` in `index.html` (or self-host).
- **Accessibility:**
  - Fix nested interactive elements (`Button` `asChild` bug in `Hero.tsx`).
  - Improve `--ink-3` contrast (currently `#555c6d` on `#050816`).
  - Ensure all mobile touch targets meet 48×48px minimum (Lighthouse flagged `target-size`).
  - Add Escape-key close and focus management to mobile drawer in `Nav.tsx`.

---

## 7. Deployment and Domain

- **Vercel Configuration:** No `vercel.json` present. Vercel auto-detects Vite (`build`: `tsc -b && vite build`, output: `dist`). Adding a `vercel.json` would allow explicit security headers, caching headers for `/files/` and static assets, and canonical redirects (`eranda.tech` → `www.eranda.tech`).
- **Domain Consistency Issue:**
  - User's live domain: `https://www.eranda.tech`
  - `site.ts`, `robots.txt`, `sitemap.xml`, `projects.ts`, resume: `https://eranda.tech`
  - `src/data/socials.ts` (`portfolio`): `https://eranda.dev` (**wrong TLD!**)
- **GitHub Integration:** Remote points to `https://github.com/Eranda342/eranda-portfolio.git` (`main` branch, clean working tree).
- **Environment Variables:** None required or referenced (`import.meta.env` is not used anywhere in `src/`). `.gitignore` properly ignores `.env` and `.env.*`.
- **Deployment Risk:** `pnpm-workspace.yaml` contains unresolved template text (`'@tailwindcss/oxide': set this to true or false`, `esbuild: set this to true or false`), which can break or warn on strict pnpm installs in CI/Vercel.

---

## 8. Code Quality

- **TypeScript & Build Check:** Could **not** be run because `node_modules` is not installed locally in this workspace. Run `pnpm install` followed by `pnpm run build` (which executes `tsc -b && vite build`) once ready to make changes.
- **TypeScript Config Note:** `@types/react` (`^19.2.17`) mismatches peer `react` (`18.3.1`), which may trigger type errors once installed.
- **Bugs & Code Smells:**
  1. [src/components/ui/Button.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/ui/Button.tsx#L10-L31): Accepts `asChild` prop but ignores it — renders `<button><a ...>` in `Hero.tsx`.
  2. [src/components/sections/About.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/About.tsx#L60): Uses `dangerouslySetInnerHTML` with `.replace()` just to wrap two phrases in `<em>` tags. Replace with JSX.
  3. [src/components/sections/Contact.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Contact.tsx#L91): Hardcodes `/files/Eranda_Buddhika_Resume.pdf` instead of using `socialLinks.resume`.
  4. [src/components/sections/Work.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Work.tsx): `Expandable Projects` toggle button is unreachable with only 3 projects.
  5. [src/components/sections/Experience.tsx](file:///d:/My%20Projects/eranda-portfolio/src/components/sections/Experience.tsx): Hardcodes data inline while `src/data/experience.ts` sits unused.
  6. `src/components/sections/Contact.tsx`: `tel:` link opens with `target="_blank"` — unnecessary on phone links.
- **Duplicate / Unused Files:**
  - Duplicate `Button`: `src/components/ui/Button.tsx` (active, buggy) vs `src/app/components/ui/button.tsx` (shadcn, proper `Slot` support).
  - Duplicate `cn` utility: `src/utils/cn.ts` vs `src/components/ui/utils.ts`.
  - Unused root files: `default_shadcn_theme.css`, `lh-desktop.json`, `lh-mobile.json`.
  - Unused `src/` files: `Cursor.tsx`, `HeroScene.tsx`, `seo.ts`, `experience.ts`, `useParallax.ts`, `useScrollProgress.ts`, `globals.css` (0 bytes), 46+ unused shadcn components in `src/components/ui/`.
  - Unused `public/` files: `aurora.svg`, `halcyon.svg`, `mira.svg`, `nebula.svg`.
- **Missing Assets:** `/og.png`, `/icon-192.png`, `/icon-512.png`.
- **Security:** No hardcoded secrets, API keys, or unsafe external scripts found. External links use `rel="noreferrer"` (consider `rel="noopener noreferrer"` explicitly). Add HTTP security headers via `vercel.json` if desired.

---

## 9. Recommended Upgrade Plan

### Retain
- Dark-mode cyan glassmorphism visual identity (`#050816` / `#22D3EE` / `#38BDF8`).
- Typography pairing (`Inter` + `Instrument Serif` + `JetBrains Mono`).
- Smooth Lenis scroll + `MotionConfig reducedMotion="user"` architecture.
- Scroll-driven `EngineeringProcess` storytelling and lazy-loaded canvas backgrounds.
- Featured case-study card structure (`AgroBridge`).

### Remove
- **58+ unused npm dependencies** from `package.json` (MUI, Three.js, Recharts, React Router, 27 Radix packages, etc.).
- Unused shadcn UI files, duplicate `src/app/components/ui/button.tsx`, duplicate `src/components/ui/utils.ts`, empty `globals.css`, `default_shadcn_theme.css`.
- Unused placeholder SVGs (`aurora.svg`, `halcyon.svg`, `mira.svg`, `nebula.svg`).
- Committed Lighthouse JSON reports (`lh-desktop.json`, `lh-mobile.json`) — or move to `.gitignore`.
- Unused `figmaAssetResolver()` plugin and `"@figma/my-make-file"` package name.

### Introduce
- **Updated post-graduation Resume PDF** (graduated Dec 4, 2026; seeking graduate/entry-level software engineering roles).
- **Missing SEO/PWA assets:** `og.png` (1200×630), `icon-192.png`, `icon-512.png`.
- **Structured data (`JSON-LD` `Person` schema)** and canonical URL in `index.html`.
- **Optional `vercel.json`** for caching, security headers, and apex/www redirect.
- **Additional project(s)** (1–2 solid repos from GitHub) to strengthen the graduate portfolio and make the Work grid richer.

### Prioritized Action Plan

#### 1. Critical Issues (Do First)
- Update **all student/internship/expected-graduation text** to reflect graduation on **December 4, 2026** and graduate software engineering availability (`Hero.tsx`, `about.ts`, `Experience.tsx`, `experience.ts`, `Contact.tsx`, `Eranda_Buddhika_Resume.pdf`).
- Optimize **`src/imports/Me.png`** (4.83 MB → <100 KB WebP/AVIF) and project/process images to fix the **27.2 s mobile LCP**.
- Fix **`Button.tsx`** `asChild` prop (eliminate nested `<a>` inside `<button>`).
- Unify domain to **`https://www.eranda.tech`** (fix `eranda.dev` in `socials.ts` and `eranda.tech` inconsistencies).
- Fix **`pnpm-workspace.yaml`** placeholder values and align `react` / `@types/react` versions in `package.json`.
- Add missing **`/og.png`**, **`/icon-192.png`**, and **`/icon-512.png`**.

#### 2. Important Improvements
- Clean up `package.json` by removing the 58+ unused dependencies and unused shadcn template files.
- Wire `index.html` SEO tags consistently (`title`, `og:*`, `twitter:*`, `canonical`, `JSON-LD`) and delete/integrate unused `src/config/seo.ts` (`@yourhandle`).
- Fix `--ink-3` color contrast and mobile touch target sizes to push Accessibility toward 100.
- Move Google Fonts out of CSS `@import` into `<link>` tags with `preconnect` in `index.html`.
- Reconcile **skills vs. learning focus** and **AgroBridge live demo / resume alignment** (also decide consistent location: Colombo vs. Mawanella).
- Replace `dangerouslySetInnerHTML` in `About.tsx` with clean JSX.
- Move `Experience.tsx` data into `src/data/experience.ts` and remove duplicate `"Capabilities"` eyebrow label / indigo tint inconsistencies.

#### 3. Optional Enhancements
- Add `vercel.json` with security headers and asset caching rules.
- Add `npm`/`pnpm` scripts for `preview`, `typecheck`, and `lint`.
- Add a Resume download link to the mobile menu and Escape-key/focus-trap handling in `Nav.tsx`.
- Enrich `AgroBridge` card with `architecture` and `outcome` details (e.g., 15+ REST API endpoints, MVC design) and add `FurnitureViz` to the resume PDF.
- Add a `Projects` filter bar or case-study modal if more projects are added later.
