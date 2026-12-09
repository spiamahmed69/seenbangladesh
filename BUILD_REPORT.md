# SeenBangladesh — BUILD REPORT

- **Workspace:** `~/workspace/seenbangladesh`
- **Stack:** React 19 + Vite + Tailwind v4, react-router-dom. Bengali-first (Hind Siliguri + Inter), BN/EN toggle for nav + hero + tool headings (BN default). No emoji — inline SVG icons only.
- **Design:** Inspired by the DESIGN/STRUCTURE of unseenbangladesh.com only (floating pill header, deep teal + leaf green + coral, pale mint background, lavender quiz band, numbered tool cards, hero + suggester). All text, guides, stories and quiz questions are original SeenBangladesh writing. No copied text, logo, branding, images or claimed stats.
- **Canonical base:** https://seenbangladesh.vercel.app

## Build result

- `npm run build` — **PASS**
- Sitemap generated: **104 URLs**
- Prerender: **104/104 routes** (missing route = failed build)
- `dist/` contains **104 static HTML files** (one per route)

## Routes (104)

- Core (25): `/`, `/map`, `/world`, `/photomap`, `/passport`, `/explore`, `/guide`, `/plan`, `/train`, `/tourist-map`, `/famous`, `/quiz`, `/guess`, `/puzzle`, `/farthest`, `/leaderboard`, `/store`, `/map-bundles`, `/bangladesh-maps`, `/blog`, `/about`, `/privacy`, `/terms`, `/refund`, `/contact`
- District guides (64): `/guide/<slug>` for all 64 districts, generated from ONE data file (`src/data/districts.js`). Division counts verified: Dhaka 13, Chattogram 11, Khulna 10, Rajshahi 8, Barishal 6, Sylhet 4, Rangpur 8, Mymensingh 4 = 64.
- Famous places (12): `/place/coxs-bazar-beach`, `sajek-valley`, `sundarbans`, `sreemangal`, `jaflong`, `ratargul`, `kuakata`, `bandarban-nilgiri`, `paharpur`, `sixty-dome-mosque`, `lalon-mazar`, `nikli-haor`
- Blog (3): `/blog/sreemangal-guide`, `/blog/saint-martin-pass-guide`, `/blog/migratory-birds-guide`

Single source of truth: `src/data/site.js` (ROUTES) drives the router, `public/sitemap.xml` and the prerender list.

## Homepage sections present (in order)

1. Hero (tea-garden photo, "বাংলাদেশকে আবার নতুন করে চিনুন") + translucent "ভ্রমণ সহায়ক" card — SIMPLE keyword suggester, labelled plainly as a simple helper, NOT real AI.
2. Stats row — ONLY counts actually built: ৬৪ জেলার গাইড, ১২ জনপ্রিয় জায়গা, ২৬ ট্রেন, ৮ বিভাগ. No copied claims (no ৪৮৬ places, no ১৫ লাখ+ maps, no ৫,০০০+ downloads, no media coverage).
3. "ভ্রমণের সবকিছু, এক জায়গায়" — numbered tool cards ০১–০৭, each with a working live preview (map progress widget, 3 sample districts, 3 trains, category chips, 3 foods, 4 quiz modes).
4. "ম্যাপে বাংলাদেশকে জানুন" band — division-wise district counts as an SVG/CSS bar chart (own data, no copied infographic).
5. Android app section — HONEST: "শীঘ্রই আসছে", no download numbers, no Play badge.
6. ভ্রমণ ডায়েরি — 3 original guides.
7. Footer — brand block, link columns (ম্যাপ / ভ্রমণ / কুইজ ও আরও), legal row, "© SeenBangladesh ২০২৬". No media logo strip, no "Made by" credit.

## Tools (client-side, honest labels)

- Travel Map: click districts to mark visited, ০/৬৪ progress, localStorage persist, reset. World Map: ~40-country checklist, progress vs the 40 listed (194 total labelled as checklist context). Photo Map: photo checklist (no uploads). Passport: visited districts + countries + best quiz score, printable.
- Trip Planner: district / days 1–5 / people / transport → day-wise plan + budget range labelled আনুমানিক বাজেট.
- Train: 26 well-known intercity trains, route + approximate departure + off-day — EVERY row under a "নমুনা সময়সূচী — সরকারি সময়সূচী নয়, রেলওয়ে থেকে যাচাই করুন" banner. Search by train/station.
- Quiz: 4 working modes — general quiz (10 original questions), guess-the-place (6), map puzzle (district → division), farthest-district game (approximate distances labelled আনুমানিক). Leaderboard: local only, plainly "এই ডিভাইসে".
- Famous foods: 24 items, searchable, save-to-list with toast (localStorage).
- Store: 6 demo products, prices labelled নমুনা মূল্য, in-memory cart only, no checkout/order. Map bundles: print-friendly pages via window.print, no fake file downloads.
- Saint Martin blog: pass info labelled আনুমানিক/সরকারি ঘোষণা যাচাই করুন, no invented official fees.

## Honesty rules applied

- No fake reviews, ratings, views, downloads, media mentions or invented stats anywhere.
- No invented exact train fares, hotel phone numbers, or official fees — ranges + "যাচাই করে নিন" / আনুমানিক labels.
- No fake AI claims, no fake app. Contact form labelled demo (nothing sent/stored — no backend).
- All machine-readable dates use ASCII digits (BudgetPlan NaN lesson). No Bengali digits in any date field — verified by grep: no `NaN` in any prerendered HTML.

## Verified

- Raw HTML without JS contains real content: home (hero, stats, tools, map band, app, blog) + deep routes `/guide/coxs-bazar`, `/guide/sylhet`, `/train` (সুবর্ণ এক্সপ্রেস + নমুনা label), `/map`, `/quiz`, `/store` — checked with grep on `dist/`.
- Local `vite preview` serve: home 200, `/guide/coxs-bazar` 200, `/train` 200, `/quiz` 200, `/map` 200, `/sitemap.xml` 200, `/robots.txt` 200.
- All 9 breakpoints (320 base, 375, 425, 576, 768, 992, 1024, 1280, 1440, 1920) have media queries in the built CSS; `body { overflow-x: clip; }` guard present.
- `public/robots.txt` + `public/sitemap.xml` (104 URLs) present in `dist/`. `vercel.json` SPA fallback included.
- District count verified 64/64 from the data file and from `dist/guide/` (64 district folders + index).

## NOT verified (say plainly)

- **Mobile/tablet widths were NOT visually verified** — the cloud browser cannot resize its viewport and no local browser can start on this VM (per the multi-device inspection skill). Only static checks (breakpoint media queries in built CSS, build + prerender passing, pages returning 200) were done. The user should check 320/375/430/768/1024 widths on a real phone/tablet after deploy.
- **NOT deployed to Vercel and NOT pushed to GitHub** — per instructions, the parent deploys. `dist/` is ready. The site has NOT been seen live on seenbangladesh.vercel.app yet.
- Unsplash image URLs were chosen from known-stable photo IDs; if any single image fails at runtime it should be swapped for a gradient placeholder.
- Google Search Console verification/sitemap submission not done — needs the user's account.
