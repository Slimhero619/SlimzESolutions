# SES (Slimz E-Solutions) — Public Commercial Launch Checklist

Updated after **Phase 1 technical remediation** on branch `fix/production-readiness`.

---

## 1. Deployment & Infrastructure
- [x] Add `.github/workflows/ci.yml` running `npm ci`, `npm run lint`, type check, `npm run build`, conditional tests, and `vercel.json` JSON validation (`ARCH-01`)
- [x] Add `slimzz-ses-site/vercel.json` with hardened HTTP security headers & cache-control rules (`SEC-02`, `PERF-01`, `ARCH-03`)
- [x] Verify `/demos/asset-manager/` iframe works under simulated CSP headers (`0` console errors)
- [x] Investigate duplicate Vercel projects and document primary recommendation (`slimz-e-solutions`) in [`CI_AND_VERCEL_NOTES.md`](CI_AND_VERCEL_NOTES.md) (`ARCH-02`)
- [ ] **Owner:** Merge `fix/production-readiness` into `main` via PR and confirm CI check `Build, Lint & Type Check` passes
- [ ] **Owner:** Enable GitHub branch protection on `main` requiring `Build, Lint & Type Check` (`ARCH-01`)
- [ ] **Owner:** Disconnect/delete duplicate Vercel project `slimz-e-solutions-as3t` and stale GitHub environments (`ARCH-02`)
- [ ] **Owner:** Verify live Vercel headers after deploy (`X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: SAMEORIGIN`, `CSP`)
- [ ] **Owner:** Configure custom production domain + DNS + HTTPS redirect (`VITE_SITE_URL` + `public/robots.txt` + `public/sitemap.xml`)
- [ ] Tag release commit on `main` (`v1.0.0`) and document Vercel rollback steps (`ARCH-04`)
- [ ] Enable basic uptime monitoring + privacy-friendly analytics/Speed Insights (`ARCH-05`)

## 2. Security & Privacy
- [x] Run compatible `npm audit fix` (no `--force`); confirm **`0` vulnerabilities** (`SEC-01`)
- [x] Confirm `0` secrets, API keys, or `.env` files in repo
- [ ] **Owner:** Publish approved `/privacy/` and `/terms/` pages linked in `Footer.tsx`, covering inquiry handling and client-side `localStorage` demo data (`BIZ-02`, `SEC-04`)
- [ ] Plan/apply `sandbox` hardening for demo `<iframe>` (`SEC-03`)

## 3. Business & Conversion Readiness (Owner Action Required)
- [ ] Replace `slimzztv@outlook.com` in `src/data/siteContent.ts` with custom domain business email (`BIZ-01`)
- [ ] Configure SPF, DKIM, and DMARC DNS records for the business email domain
- [ ] Add calendar booking link (e.g., Microsoft Bookings) or serverless contact form alongside `mailto:` (`BIZ-03`)
- [ ] Add clear expected response time (e.g., "We reply within 1 business day")
- [ ] Clarify Hero primary CTA (`Request a Consultation` + secondary `View Interactive Demos`) (`BIZ-06`)
- [ ] Add clear SES Suite roadmap/status note on `/demos/` (custom build today, standalone SES Suite planned) (`BIZ-07`)
- [ ] Verify no fabricated metrics, placeholder copy, or unverified certification claims exist (review `microsoft-365.webp` graphic — `BIZ-05`)
- [ ] Test end-to-end inquiry flow with a safe internal test message

## 4. Accessibility (WCAG 2.2 AA) & UX
- [x] Increase Asset Manager demo icon button targets to `32×32px` (`A11Y-01`, verified in Chromium)
- [x] Fix mobile header JSX DOM order to match visual order (`A11Y-02`, verified Tab order in Chromium)
- [ ] Raise non-text border/focus contrast to `>=3:1` in demo & outline buttons (`A11Y-03`)
- [ ] Move `/demos/` `<h1>` out of breadcrumb `<nav>` (`A11Y-04`)
- [ ] Add `<h1>`, `<nav aria-label>`, and `scope="col"` in demo HTML (`A11Y-05`)

## 5. SEO & Performance
- [x] Add `public/robots.txt` and `public/sitemap.xml` (`SEO-01`)
- [x] Add branded 1200×630 `public/og-image.png` + `og:*` and `twitter:card` meta tags on `/` and `/demos/` (`SEO-02`)
- [x] Add `<link rel="canonical">` driven by configurable `VITE_SITE_URL` (`SEO-03`)
- [x] Add `type="image/webp" fetchpriority="high"` on hero preload (`PERF-02` partial)
- [x] Add `appType: 'mpa'` in `vite.config.ts` (`FUNC-01` partial — unknown routes return `404` locally)
- [ ] Add `noindex, follow` on `public/demos/asset-manager/index.html` (`SEO-06`)
- [ ] Remove unused Vite template files (`public/favicon.svg`, `public/icons.svg`) (`PERF-05`)
- [ ] **Owner:** Run live Lighthouse audit (mobile & desktop) on final production URL and record LCP/INP/CLS/SEO/A11Y scores
- [ ] **Owner:** Submit sitemap in Google Search Console & Bing Webmaster Tools

## 6. Post-Launch Verification
- [ ] Smoke test `/`, `/demos/`, `/demos/asset-manager/`, `/privacy/`, and `/terms/` on desktop Chrome, Safari, Firefox, and real mobile devices (iOS + Android)
- [ ] Verify `0` console errors and `0` failed network requests on live production domain
- [ ] Verify social share preview cards in LinkedIn Post Inspector & X/Teams preview
- [ ] Sign off final GO decision by SES owner
