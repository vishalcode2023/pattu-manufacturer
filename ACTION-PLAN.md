# SEO Action Plan

**Updated:** 2026-12-16
**Baseline supplied:** 3 clicks, 57 impressions, 5.3% CTR and average position 6. Reporting period and per-query/page metrics were not provided.

## Implemented in this workspace

1. Repositioned `/locations/mysuru` around the existing Mysuru retail offer: pattu pavada and girls' traditional wear.
2. Added the configured store address and click-to-call phone to the location page, with a transparent prompt to confirm unlisted hours and current stock.
3. Removed unverified coordinates from LocalBusiness JSON-LD; retained the existing configured address/phone and breadcrumb behavior.
4. Corrected the B2C introduction and removed eager downloading of all hero slides.
5. Kept the existing collection pages and did not add ladies' or baby-clothing pages without catalogue evidence.
6. Verified the production build, lint, all 28 prerendered routes, sitemap entries, route metadata, single-H1 count and JSON-LD JSON syntax.

## Priority 0 — Deploy and confirm technical signals

- Deploy the successful production build to the existing `www` canonical host.
- Check that the live location page shows the updated title, content, address and `tel:` link and that its rendered JSON-LD contains no guessed coordinates.
- Submit `https://www.pattupavadas.com/sitemap.xml` in Google Search Console.
- Use URL Inspection on the homepage, `/b2c`, `/collections/pattu-pavada` and `/locations/mysuru`. Confirm fetch status, crawl permission, rendered page, canonical selection and indexing state.
- Request indexing for materially updated pages if appropriate; do not treat a request as guaranteed inclusion.

## Priority 1 — Improve local trust and conversion

- Owner: reconfirm the business name, address, primary phone and map pin in the site configuration and the existing contact-page map.
- Owner: provide verified weekly opening hours if they should appear on the website and Google Business Profile. Until then, the location page correctly tells visitors to call.
- Verify/claim the eligible Google Business Profile, use accurate categories and link it to the relevant Mysuru website page. Keep NAP details consistent; avoid duplicate profiles or fabricated reviews.
- Track local queries separately by landing page, country/device and date. The supplied average position of 6 is an aggregate, not a specific local query or map-pack position.
- Do not create “ladies dresses” or “baby clothing” pages unless real, distinct inventory and useful unique content are confirmed.

## Priority 2 — Measure and optimize

- Re-run mobile PageSpeed Insights/CrUX once the API is available; test the home, B2C and Mysuru pages on a real phone.
- Check LCP, INP and CLS from field/lab data before making further performance changes. The current main JS bundle is 575.50 kB minified (172.57 kB gzip); split it only if performance evidence warrants the change.
- Run a full production crawl for 404s, redirect chains, missing images and internal links after deployment.
- Review Search Console query and page reports weekly. Compare clicks, impressions and CTR over consistent date ranges; use URL Inspection for per-page indexing issues.

## Product and structured data guardrails

- Existing BreadcrumbList output is retained; the owner reports 9 valid items and 0 invalid items in GSC.
- Validate deployed LocalBusiness/ClothingStore JSON-LD after deployment with Google's Rich Results Test and Schema.org Validator.
- Add Product/Offer schema only for genuine, publicly visible product details with accurate descriptions, images, price and availability. Do not mark generic collection cards as purchasable products.
- Add opening-hours schema only after the actual hours are confirmed.

## Google Search Console sitemap steps

1. Open the verified `pattupavadas.com` property.
2. Select **Sitemaps** in the left navigation.
3. Enter `sitemap.xml` and select **Submit**.
4. Confirm the status is successful and review the discovered URL count.
5. Inspect key URLs individually and monitor indexing and performance reports; submission does not guarantee indexing.
