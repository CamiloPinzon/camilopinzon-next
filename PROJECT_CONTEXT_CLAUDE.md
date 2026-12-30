# Camilo Pinzon Project Context

Overview of camilopinzon.dev for AI assistants taking over development: stack, architecture, design rules, current state and what comes next. Last updated: 2026-12-27.

---

## 1. Project Overview & Tech Stack

camilopinzon.dev is the sales site of a small web studio with two service lines (since 2026-12-27). Presence and visibility, the main line: Arranque, Sitio corporativo, Auditoría SEO y GEO and Ajustes SEO y GEO, for businesses that need to be found and contacted but don't sell online. Online sales: Tienda lista para vender and Automatización de WhatsApp, for businesses that already sell through WhatsApp and Instagram. Two monthly plans (Plan Cuidado, Plan Visibilidad) cover both. Every page exists in Spanish and English, and the main call to action opens WhatsApp.

- **Framework:** Next.js 16.5.2 (App Router, Turbopack). Read `node_modules/next/dist/docs/` before writing Next.js code (see `AGENTS.md`).
- **Library:** React 19.2
- **Language:** TypeScript (strict, zero `any`)
- **Styling:** Sass modules and CSS custom properties in `app/globals.css`. No Tailwind.
- **Fonts:** Inter (body) and Space Grotesk (headings) through `next/font/google` in `app/layout.tsx`.
- **Database & Auth:** Firebase (`firebase` on the client, `firebase-admin` on the server). Blog posts, news and portfolio projects live in Firestore and are edited in the `/admin` CMS.
- **Rate limiting:** Upstash Redis (`@upstash/ratelimit`)
- **Email:** Resend (contact form, newsletter)
- **Media:** Cloudinary
- **Validation:** Zod 4
- **Security:** Google reCAPTCHA v3 on public forms
- **Analytics:** `@vercel/analytics`, `@vercel/speed-insights`
- **Tests:** Vitest (`npm test`)
- **Hosting:** Vercel. A push to `main` deploys production in under a minute.

---

## 2. Architecture & Folder Structure

- **`/app`**
  - `/[lang]/(public)/`: public pages. Home, `servicios/[paquete]` (one page per package), `agencias` (white-label offer), `referidos` (referral terms), `blog` and `blog/[slug]`, `privacy`, `experience` (noindex).
  - `/admin/`: private CMS.
  - `/actions/`: Server Actions (contact, newsletter, LinkedIn).
  - `/api/`: Route Handlers (`/api/auth` session cookies, `/api/unsubscribe`).
  - `sitemap.ts`, `robots.ts`.
- **`/components`**: one folder per domain (`main-hero`, `services`, `how-we-work`, `contact`, `package-page`, `agency-page`, `referral-page`, `portfolio`, `blog-highlights`, `theme`, `whatsapp-float`, ...).
- **`/lib`**
  - `constants.ts`: `SITE_URL` (always `https://www.camilopinzon.dev`; use it for absolute URLs) and the brands marquee.
  - `i18n/translations.ts`: UI copy in es and en.
  - `packages/`, `agencies/`, `referrals/`, `legal/`: page content in es and en.
  - `whatsapp.ts`: WhatsApp links with prefilled messages.
  - `theme/calculate-progress.ts`: light, dark and dynamic theme progress.
  - `firebase/`, `cms/`, `emails/`, `validation/`, `seo/`, `hooks/`.
- **`/scripts`**: `publish-post.mts` (blog), `publish-instagram.mts`, `create-test-accounts.mts`.
- **`/content/blog/<slug>/`**: drafts and assets per post. The `instagram/` folders are never committed.

---

## 3. Security & Authentication

- **CMS:** Firebase Session Cookies (HTTP-only) created through `/api/auth`, checked in Server Actions and private routes.
- **Public forms:** reCAPTCHA v3 plus Upstash rate limiting.
- **Personal data:** the privacy policy follows Colombia's Ley 1581 of 2012 (`lib/legal/privacy-content.ts`). The contact form asks for consent.

---

## 4. Design System (Augen Pro)

Light, high-contrast, minimalist look in the style of Apple or Linear, with light, dark and dynamic (time-based) themes.

### Key tokens (always use the CSS variables, never hardcoded hex)
- **Backgrounds:** `var(--color-ghost-white)` (`#f2f2f4`) for main surfaces, `var(--color-canvas)` (`#fdfdfd`) for cards.
- **Text:** `var(--color-midnight-ink)` (`#0f1012`) primary, `var(--color-slate-comment)` secondary. The secondary gray is `#606060` in light and `#9b9c9d` in dark, so it reaches 4.5:1 on every surface, tints and glows included.
- **Accent:** `var(--color-future-blue)` (`#0071e3`), the only chromatic UI color, for fills, borders and focus rings. It is not readable as text: use `var(--color-accent-text)` for links and `var(--color-on-accent)` for text over the blue.
- Every color token is a `color-mix()` between its light and dark value driven by `--theme-progress` (0 light, 1 dark). Never set it in between: text and background cross and the contrast drops to 1:1.

### Typography & spacing
- Tight tracking (`-0.02em`), generous negative space, spacing scale `--space-xs` to `--space-2xl`.
- Radii: `--radius-md` 10px, `--radius-lg` 26px, `--radius-full` 54px.

Design and UI changes go through the `ui-ux-pro-max` skill and these tokens. Check every visual change at 320 and 375 px.

---

## 5. Current State (December 2026)

1. **Sales site:** home in the order hero, packages and prices (grouped by line: `t.services.groups`, each item has a `line`), how we work, contact form, then tools, news and blog. Eight package pages with problem, scope, price, deadline, guarantee and FAQ, each with Service, BreadcrumbList and FAQPage JSON-LD (`lib/seo/package-json-ld.ts`; prices in `lib/packages/package-prices.ts`). Agencies and referral pages. WhatsApp button on every page.
2. **Blog:** bilingual posts published from `content/blog/` with `npm run blog:publish`, each closing with the related package. LinkedIn posts are written by hand (the automation never worked).
3. **SEO and GEO:** canonical, hreflang and Open Graph on every public page (package pages set their own Open Graph URL). `robots.ts` allows the AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User) and blocks training crawlers (GPTBot, CCBot, Bytespider). `/es/blog` and `/en/blog` have their own title and description. Sitemap URLs use `SITE_URL`, and `lastmod` appears only where there is a real date. Canonical and hreflang (with `x-default` to Spanish) come from `lib/seo/alternates.ts`. `/` redirects by `Accept-Language`, Spanish by default (`lib/i18n/locales.ts`). There are two root layouts (`app/[lang]` and `app/admin`) over `components/site-shell`, so `<html lang>` matches the route; unknown `[lang]` values return 404.
4. **Theme system:** `ThemeProvider` (light, dark, dynamic), `ThemeSelector`, inline `theme-script.tsx` to avoid a flash. Dynamic mode is light 06:45–19:45 and dark the rest of the day, with a clean switch. `lib/theme/__tests__/contrast.test.ts` checks every minute of the day against the real tokens. The admin panel is always light.
5. **Quality:** `npx tsc --noEmit`, `npm run lint`, `npm test` (77 tests) and `npm run build` pass on `main`.

Copy that visitors read is written with the `copy-camilopinzon` skill and then passed through `humanizer` (see `CLAUDE.md`).

---

## 6. Next Priorities

The work plan for the site is `.wbs/plan.md` (not versioned). Check `/wbs-status` before choosing what to do.

Open items from the 2026-12-23 review:
1. **Primary domain (owner, in Vercel):** `www.camilopinzon.dev` is the only public host (decided 2026-12-30) and the code already uses it. Done 2026-12-30: the apex → `www` redirect in Vercel is 308 (permanent).
2. **Portfolio link (owner, in the CMS):** the Azahar project description links to a product page that returns 404.

CMS improvements still pending:
1. **Server Components in the CMS:** `app/admin/(dashboard)/collections/[collectionId]/page.tsx` and `[docId]/page.tsx` still fetch data with `useEffect`.
2. **Async notifications:** newsletter and LinkedIn triggers should not block the CMS save.
3. **Toasts:** replace the native `alert()` calls in the CMS.

---

## 7. Strict AI Guidelines & Constraints

1. **Ask before acting:** propose changes and wait for an explicit go-ahead. Never commit, push, merge or deploy unless the owner asks for that specific action.
2. **Mobile-first & a11y:** start from mobile; ARIA labels, alt text, keyboard focus and 4.5:1 contrast are mandatory.
3. **Zero `any`:** type every interface.
4. **Verify:** run `npx tsc --noEmit`, lint and tests after changes, and check visual changes in the browser.
5. **No `useEffect` for data fetching:** prefer Server Components and Server Actions.
6. **Private business data never goes in this repo:** the business plan lives outside version control.
