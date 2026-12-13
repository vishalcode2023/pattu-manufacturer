# Pattu Pavadas — Prioritized SEO Action Plan

## Completed in this workspace

1. Changed homepage SEO title, description, primary keyword, and visible H1 to lead with the “Pattu Pavadas” brand while preserving supported manufacturer context elsewhere on the homepage.
2. Corrected the homepage “Explore Our Manufacturing” CTA to link to the manufacturing route rather than the contact form.
3. Differentiated broad catalogue intent on `/collection` from girls' pattu-langa intent on `/collections/pattu-langa` without removing routes.
4. Kept existing `/b2b` and `/b2c` routes indexable; both are useful, distinct public landing pages, not duplicate/internal pages.
5. Corrected `SEO.md` so its apex-to-`www` redirect instruction matches the canonical URL actually configured and served.
6. Created the keyword map and rank tracker. Volume, keyword difficulty, and competition are explicitly marked unavailable/not measured rather than guessed.
7. Ran `npm run build` successfully. The build prerendered 28 routes, a sitemap, robots file, and 404 page. `npm run lint` passed.

The public website is not updated by these workspace changes until a production deployment is made.

## Execution order

### P0 — Deploy and establish the correct baseline (Days 0–3)

- Deploy the verified build and confirm the canonical host remains `https://www.pattupavadas.com`; apex should redirect to `www`.
- Submit the deployed `https://www.pattupavadas.com/sitemap.xml` in Google Search Console.
- Inspect the ten reported URLs individually. Record Google-selected canonical, last crawl, crawl allowed, fetch result, and rendered HTML. Do not blanket-apply `noindex`.
- Test Live URL for the homepage, retail/wholesale pages, main collection, manufacturing page, and priority articles.
- Measure the actual brand queries separately; the supplied site-average position of 6 is not the brand position.

### P1 — Improve internal discovery and content quality (Days 4–10)

- Add contextual links from relevant guides to the size guide, retail collection, price guide, and related articles. Start with `/blog/pattu-pavada-by-age`, which had one incoming link in the depth-2 crawl.
- Keep B2B copy focused on wholesale/supplier intent and B2C copy on family retail; avoid copying blocks between them.
- Verify factual details shown in public pages: material by SKU, price, MOQ, stock, dispatch windows, delivery/returns, and age-size availability.
- Ensure indexable pages in the sitemap are also linked from useful navigation/body content; the sitemap alone is not an internal-link strategy.

### P2 — Measure and optimize by evidence (Days 11–20)

- Export GSC query/page data for the latest 28 and 90 days; prioritize queries with relevant impressions and weak CTR or positions near page one.
- Import actual Keyword Planner volumes and competition into [keyword-to-url-map.csv](./keyword-to-url-map.csv); remove or deprioritize irrelevant queries.
- Re-test mobile PSI/CrUX after rate limits clear. Investigate the 574.83 kB minified JS chunk only if lab/field data shows a user-facing performance issue.
- Use original product/manufacturing photos where available, descriptive alt text for meaningful images, and verified product details.

### P3 — Authority and local trust (Days 21–30)

- Check whether an eligible Google Business Profile exists for the actual Mysuru retail counter; keep name, address, phone, categories, and verified hours accurate.
- Keep Instagram and website business details consistent; publish genuine product/process updates.
- Ask real customers for honest, policy-compliant reviews after a real interaction.
- Seek relevant textile/fashion directory listings and editorial mentions; reject paid/spam link schemes.

## 30-day measurement cadence

| When | Measure / action | Success evidence |
|---|---|---|
| Day 0 | Capture GSC query/page baseline and URL Inspection for all ten URLs | Timestamped export and per-URL crawl/canonical fields |
| Days 1–3 | Deploy, submit sitemap, test live rendered HTML | New metadata visible on production; sitemap fetch succeeds |
| Days 7, 14, 21 | Review indexing status and GSC query impressions/clicks | Changes recorded by exact URL/query; no promised index date |
| Day 14 | Compare brand terms and target-page clicks/CTR/position | Like-for-like country/device/date comparison |
| Day 30 | Update keyword map, tracker and next-month priorities | Data-backed decisions; rankings remain “to measure” until observed |

## Google Search Console checklist

- [ ] Confirm correct domain property and sitemap submission.
- [ ] Inspect each of the ten named URLs; save Google-selected canonical, crawl date and reason.
- [ ] Run Test Live URL and inspect rendered page content/resources for priority routes.
- [ ] Confirm new homepage title/H1 only after deployment.
- [ ] Request indexing for eligible, materially improved pages; do not treat a request as a guarantee.
- [ ] Review the pages and queries reports weekly and record country/device/date filters.
- [ ] Investigate indexing changes or errors without changing canonicals/noindex blindly.

## Ranking tracker controls

Use the settings in [ranking-tracker.csv](./ranking-tracker.csv) consistently: Google, India, English, mobile; use Mysuru, Karnataka for the manufacturer/local query. Record a dated baseline before setting progress expectations. The #1 / Top 5 / Top 10 values are goals, not ranking predictions or guarantees.
