# SES (Slimz E-Solutions) — Consolidated Remediation Backlog

Baseline Commit: `f5e94f5` · Remediation Branch: `fix/production-readiness` · Updated: December 21, 2026  
**Effort Legend:** `XS` (<30 min) · `S` (0.5–2 hrs) · `M` (2–6 hrs) · `L` (>6 hrs)

---

## P1 — High Priority

| ID | Category | Finding | Status | Notes |
|---|---|---|---|---|
| **SEC-01** | Security | 19 dev-toolchain `npm audit` vulnerabilities | **RESOLVED** | Compatible `npm audit fix` (no `--force`); `0` vulns remaining |
| **SEC-02** *(PERF-01, ARCH-03)* | Security / Perf / Deploy | Missing `vercel.json` security & caching headers | **RESOLVED (Repo)** | Added 10-rule `slimzz-ses-site/vercel.json`; verified under simulated CSP |
| **A11Y-01** | Accessibility | Demo icon buttons `<24×24px` (WCAG 2.2 SC 2.5.8) | **RESOLVED** | CSS-only `32×32px` hit targets; verified in Chromium (`Close` + `Move` buttons) |
| **A11Y-02** | Accessibility | Mobile header DOM vs. visual focus order (WCAG 2.4.3) | **RESOLVED** | Moved `.nav-toggle` after `.button.outline`, removed `order: 1`; Tab order verified |
| **SEO-01** | SEO | Missing `robots.txt` and `sitemap.xml` | **RESOLVED** | Added `public/robots.txt` & `public/sitemap.xml` |
| **SEO-02** | SEO | Missing OG / Twitter Card meta & 1200×630 share image | **RESOLVED** | Created branded `public/og-image.png` (`68.3 KiB`) + full OG/Twitter tags |
| **SEO-03** | SEO | Missing `<link rel="canonical">` | **RESOLVED** | Added canonical URLs via `VITE_SITE_URL` (`vite.config.ts`) |
| **ARCH-01** | Deploy | No CI workflow or branch protection on `main` | **PARTIAL** | `.github/workflows/ci.yml` created & validated; owner must enable branch protection after merge |
| **ARCH-02** | Deploy | Duplicate Vercel production projects deploying `main` | **INVESTIGATED (Owner Action)** | Recommended primary: `slimz-e-solutions`; cleanup steps in [`CI_AND_VERCEL_NOTES.md`](CI_AND_VERCEL_NOTES.md) |
| **BIZ-01** *(SEC-05)* | Business | Consumer `@outlook.com` email (`slimzztv@outlook.com`) | **OPEN (Owner)** | Deferred per Phase 1 constraint (do not change business contact info) |
| **BIZ-02** *(SEC-04)* | Business / Privacy | Missing Privacy Policy & Terms of Service | **OPEN (Owner)** | Deferred per Phase 1 constraint (do not publish unapproved legal policies) |
| **BIZ-03** | Business | `mailto:`-only conversion flow; no form/booking/SLA | **OPEN (Owner)** | Deferred to business/conversion phase |

---

## P2 — Medium Priority

| ID | Category | Finding | Status | Effort |
|---|---|---|---|---|
| **FUNC-01** | Functional | `vite.config.ts` missing `appType: 'mpa'` + `public/404.html` | **PARTIAL** | `appType: 'mpa'` added & verified (`404` returned); branded `404.html` still optional (XS) |
| **PERF-02** *(PERF-08)* | Performance | `wolf.webp` preload hint gap & `wolf.png` size | **PARTIAL** | Added `type="image/webp" fetchpriority="high"` to preload; `wolf.png` optimization remains (S) |
| **SEO-04** | SEO | Pure CSR empty HTML shells | **OPEN** | Add build-time SSG prerendering for `/` and `/demos/` (M) |
| **SEC-03** | Security | Unsandboxed demo `<iframe>` (`Demos.tsx:91-102`) | **OPEN** | Add `sandbox` + origin-checked `postMessage` (M) |
| **A11Y-03** | Accessibility | Non-text contrast `<3:1` (WCAG 1.4.11) | **OPEN** | Darken demo focus/input borders; lighten dark outline button borders (XS) |
| **A11Y-04** *(SEO-07)* | A11Y / SEO | `/demos/` `<h1>` nested inside breadcrumb `<nav>` | **OPEN** | Promote primary heading to `<h1>` outside `<nav>` (XS) |
| **A11Y-05** | Accessibility | Demo missing `<h1>`, labeled `<nav>`, `scope="col"` | **OPEN** | Add semantics inside demo snapshot (XS) |
| **FUNC-02** | Functional | Zero automated E2E smoke tests | **OPEN** | CI has `npm test --if-present` hook ready; add Playwright smoke suite (S) |
| **FUNC-03** | Functional | Demo `<iframe>` lacks loading/error UI | **OPEN** | Add loading state + `"Open in new tab"` fallback (S) |
| **UX-02** | UX | Lightbox lacks backdrop-click dismiss & prev/next | **OPEN** | Add backdrop click close & prev/next controls (S) |
| **UX-03** *(FUNC-05)* | UX / Functional | Demo reset uses native `window.confirm()` | **OPEN** | Replace with inline confirm + `role="status"` announcement (S) |
| **UX-04** | UX | Mobile demo toolbar hides `"Sample data only"` | **OPEN** | Keep compact `"Sample data"` label visible (XS) |
| **PERF-03** *(FUNC-04)* | Perf / Functional | Missing `width`/`height` on demo screenshot/lightbox `<img>` | **OPEN** | Add dimensions + `decoding="async"` (XS) |
| **PERF-04** | Performance | Shared JS/CSS bundle between `/` and `/demos/` | **OPEN** | Split entries or lazy-load `DemoPage` (S–M) |
| **PERF-05** *(ARCH-07, SEC-07)* | Perf / Arch | ~1.75 MB unused legacy/template assets (`favicon.svg`, `icons.svg` served live) | **OPEN** | Prune unused assets after owner confirmation (XS) |
| **SEO-05** | SEO | Missing JSON-LD structured data | **OPEN** | Add `ProfessionalService`/`WebSite`/`BreadcrumbList` (S) |
| **SEO-06** | SEO | Demo HTML lacks `noindex` & `<head>`/`<body>` | **OPEN** | Add `noindex, follow` (XS) |
| **BIZ-04** | Business | Thin credibility proof (no metrics/certs/LinkedIn) | **OPEN** | Owner-supplied real proof only (S–M) |
| **BIZ-05** | Business | Decorative `"92%"` / `"100%"` in About graphic | **OPEN** | Caption or pair with founder photo (S) |
| **BIZ-06** | Business | Hero primary CTA favors `/demos/` over consultation | **OPEN** | Add dual CTAs & outcome-focused line (XS) |
| **BIZ-07** | Business | No SES Suite roadmap/status or waitlist path | **OPEN** | Clarify custom build today vs. future SES Suite (XS–S) |
| **ARCH-04** | Arch / Deploy | No git release tags / `package.json` `0.0.0` / rollback docs | **OPEN** | Tag `v1.0.0`, document rollback (XS) |
| **ARCH-05** | Arch / Deploy | No error tracking, uptime monitoring, or analytics | **OPEN** | Enable Vercel Web Analytics / Speed Insights + uptime check (S) |
| **ARCH-06** | Arch / Deploy | Unpinned Node.js version (`engines` / `.nvmrc`) | **OPEN** | Add `"engines": { "node": ">=22" }` & `.nvmrc` (XS) |

---

## P3 — Low Priority / Polish (All Open)

| ID | Category | Finding | Effort |
|---|---|---|---|
| **BIZ-08** | Business | Engagement tier deliverables/timelines + compact FAQ | S |
| **UX-05** | UX | Bump secondary mobile touch targets to `44×44px` | XS |
| **UX-06** | UX | Prevent `.email span` clipboard toast wrapping | XS |
| **UX-07** | UX | Add `"Open in new tab"` link & pricing-card email cue | XS |
| **A11Y-06** | A11Y | Add `aria-label={"Edit " + h.name}` on demo row buttons | XS |
| **FUNC-06** | Functional | Clean up `window.setTimeout` in `ContactCTA.tsx:14` | XS |
| **SEC-06** | Security | `maxLength` & recovery UI for demo `localStorage` | S |
| **PERF-06** | Performance | Minify 10.9 KB inline CSS in demo HTML | XS |
| **PERF-07** | Performance | Responsive `srcset` for `microsoft-365.webp` | S |
| **SEO-08** | SEO | 180×180 `apple-touch-icon.png` + `manifest.webmanifest` | XS |
| **SEO-09** | SEO | Explicit `<meta name="robots" content="index, follow">` | XS |
| **ARCH-08 / BIZ-09** | Docs | Update stale root & app READMEs | XS |
| **ARCH-09** | Repo | Add root `.gitignore`; normalize `Images/` → `images/` | XS |
| **ARCH-10** | Code | Remove unused CSS var `--panel` (`src/index.css:11`) | XS |
| **ARCH-11** | Deps | Routine minor/patch npm updates (TypeScript 7 separate) | S |
