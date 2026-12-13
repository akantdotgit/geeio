# Geeio — AI Plant Care Platform

A modern, botanical-inspired marketing site and web application for **Geeio**, rebuilt from the ground up with React 19, Vite, Tailwind CSS v4, build-time SSR prerendering, and a Vercel serverless contact backend.

**Live Site:** https://geeio.vercel.app/  
**Design Reference:** https://geeio.webflow.io/

![Geeio landing page](./docs/screenshot.png)

---

## Lighthouse Benchmark (`geeio.webflow.io` vs. `geeio.vercel.app`)

| Metric | Webflow Template (Desktop / Mobile) | Geeio Build (Desktop / Mobile) |
| --- | --- | --- |
| Performance | 94 / 81 | **97 / 98** |
| Accessibility | 95 / 95 | **100 / 100** |
| Best Practices | 96 / 96 | **100 / 100** |
| SEO | 66 / 66 | **100 / 100** |

---

## What Was Hard & What I Learned

This was my first end-to-end project built alongside AI tools (Google Stitch for UI exploration and Antigravity for implementation), and the biggest lesson was that one-shot prompting produces generic "AI slop"—extra shadows, borders, mismatched assets, and brittle exports. After hitting visual drift with raw Stitch HTML, I pivoted to a strict bottom-up system anchored by a design-token spec (`AGENTS.md` + Tailwind v4 `@theme`), locked UI primitives early, and audited diffs rather than accepting first-pass code.

Surpassing the original Webflow template (especially **Mobile Performance 81 → 98**, **SEO 66 → 100**, and **Accessibility 95 → 100**) came from solving real production constraints rather than just reproducing layouts:

- **Token-first UI system & asset discipline:** Replaced exported markup and external CDN URLs with bundled local assets and a strict `@theme` palette/typography system (`Plus Jakarta Sans` + `Inter`), keeping depth purely color-blocked without layered shadows or unrequested micro-interactions, and pruning ~20 MB of redundant Webflow image/video variants.
- **React 19 SSR prerendering & Search indexing:** Upgraded from a client-side SPA to a 16-route Node prerender build (`scripts/prerender.js`, `src/entry-server.jsx`) after Google Search initially missed route metadata and fell back to generic site branding. Extracted React 19's hoisted `<head>` tags with `LEADING_HEAD_TAGS_RE`, injected `WebSite` JSON-LD directly into `<head>` without causing hydration mismatches, and kept `useScrollReveal` and touch/hover accordions (`useMediaQuery`) hydration-safe via post-mount `requestAnimationFrame` checks.
- **Serverless contact & auto-reply pipeline:** Avoided exposing EmailJS credentials in the browser by routing submissions and dual-template auto-replies through a Vercel serverless function (`api/contact.js`) with honeypot filtering (`botcheck`), strict `.gitignore` secret isolation, and decoupled validation/state (`useContactForm`, `utils/contactForm.js`).
- **CSS, SVG & layout forensics:** Fixed `overflow-x: hidden` breaking `position: sticky` on the article share sidebar by switching `html`/`body` to `overflow-x: clip`; resolved Tailwind v4's `--tw-outline-style` cascade overriding `:focus-visible` rings via an explicit `.focus-ring` utility; unified conditional accordion branches so CSS Grid row transitions animate smoothly; and kept video-over-image testimonials free of layout shift.

---

## Tech Stack

- **Frontend:** React 19.3, React Router 7, Tailwind CSS v4 (`@tailwindcss/vite`), `react-helmet-async`
- **Build & Prerendering:** Vite 8 + Node SSR prerender script (`vite build --ssr src/entry-server.jsx --outDir dist-server && node scripts/prerender.js`)
- **Backend / Hosting:** Vercel static routing (`vercel.json`) + Vercel Serverless Function (`api/contact.js`) with EmailJS REST API

---

## Project Structure

```text
├── api/
│   └── contact.js          # Serverless EmailJS endpoint (admin notification + auto-reply + honeypot)
├── public/                 # Static assets: favicon.svg, email-logo.png, robots.txt, sitemap.xml
├── scripts/
│   └── prerender.js        # Build-time static HTML generator for all 16 routes
└── src/
    ├── assets/             # Self-contained local icons, images, and testimonial video
    ├── components/
    │   ├── layout/         # Shared Navbar and Footer
    │   ├── sections/       # Page sections (Heroes, Feature bands, Pricing, Testimonials, FAQ, etc.)
    │   ├── templates/      # ArticleLayout template
    │   └── ui/             # Locked primitives (Button, Input, Accordion, Dropdown, ShareWidget, etc.)
    ├── data/               # Modular *Data.js arrays and SEO metadata (seoData.js)
    ├── hooks/              # useScrollReveal, useScrollTimeline, useContactForm, useMediaQuery
    ├── pages/              # 13 routed page components
    ├── utils/              # Contact form validation helpers
    ├── App.jsx             # Route definitions
    ├── entry-server.jsx    # SSR render + React 19 head extraction entry point
    ├── index.css           # Tailwind v4 @theme tokens, .focus-ring, marquee/gradient utilities
    └── main.jsx            # Client hydrateRoot / createRoot entry point
```

---

## Routes

Static prerendered routes generated during `npm run build`:

- `/` — Home
- `/features` — Features
- `/pricing` — Pricing
- `/about` — About Us
- `/contact` — Contact
- `/downloads` — Downloads (`/download` redirects permanently via `vercel.json` and client router)
- `/blog` — Blog index
- `/blog/:slug` — 4 editorial plant-care articles
- `/privacy`, `/terms`, `/changelog`, `/license` — Legal & release notes
- `/404` — Not Found page (`dist/404.html`)

---

## License

This project is licensed under the [MIT License](./LICENSE).

---

## Contact

Akant Insha — [LinkedIn](https://www.linkedin.com/in/akant-insha/)
