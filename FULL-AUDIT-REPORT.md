# Pattu Pavadas — SEO Indexing and Keyword Audit

**Scope:** Full-site technical/on-page audit with focused review of the ten URLs reported in Search Console as “Discovered – currently not indexed.”  
**Evidence date:** 2026-12-13. Public URLs were fetched directly; workspace source and the production build were inspected.  
**Important:** Search Console and Keyword Planner accounts were not available. The supplied Search Console totals are treated as user-provided, not independently verified. The average position of 6 is not attributed to either brand keyword.

## A. Audit Summary

- **Overall score:** Insufficient data. Authenticated search performance, keyword metrics, and field Core Web Vitals were unavailable; a numeric score would imply false precision.
- **Business type:** South Indian girls' ethnic wear manufacturer with a Mysuru retail counter and wholesale, retail-enquiry, and export enquiries.
- **Reported GSC baseline:** 2 clicks, 39 impressions, 5.1% CTR, average position 6, 3 indexed URLs, and 10 “Discovered – currently not indexed” URLs. GSC data was not independently inspected.
- **Top verified fixes/opportunities:** Make the homepage brand-first; preserve clear, distinct retail (`/b2c`) and trade (`/b2b`) landing pages; strengthen internal links to low-linked guides.
- **Indexing conclusion:** All ten supplied URLs return HTTP 200, have self-referencing canonicals, are allowed by the live robots rules, are included in the live sitemap, and return substantial prerendered HTML. These facts do not prove Google has crawled or indexed them. A “Discovered” state alone does not justify `noindex`, canonical changes, or removing valuable URLs.

## B. Findings

| Area | Severity | Confidence | Finding | Evidence | Fix / implication |
|---|---|---|---|---|---|
| Homepage positioning | Warning | Confirmed | The live homepage title/H1 lead with manufacturer intent rather than the primary “Pattu Pavadas” brand query. | Live title before change: `Pattu Pavada Manufacturer & Wholesale \| Pattu Pavadas`; H1: `Pattu Pavada Manufacturer serving Customers Across India`. | Updated source title/H1 to brand-first while retaining manufacturer context in page copy. Deploy the build for the live site to change. |
| Ten reported URLs | Info | Confirmed | All ten return 200, have self canonicals and `index, follow`, and appear in the XML sitemap. | Direct HTTP/HTML checks and live sitemap on 2026-12-13. | Keep intended pages indexable; use GSC URL Inspection to determine Google-selected canonical and crawl result. |
| Server-rendered page content | Pass | Confirmed | The ten URLs include route-specific titles, H1s, metadata, and readable page content in fetched HTML without relying on client rendering. | Fetched HTML text lengths are listed below; deployed source uses route prerendering. | Continue verifying generated route HTML after every build/deploy. |
| B2B/B2C distinction | Pass | Confirmed | Both are useful, public landing pages with distinct title, H1, descriptions, content, and audience; neither is an internal-only page. | `/b2b`: wholesale title/H1; `/b2c`: retail/girls title/H1; each returned 200 and several thousand characters of text. | Retain both as indexable and in the sitemap; avoid duplicating their copy. |
| Keyword cannibalization | Warning, corrected | Confirmed | `/collection` and `/collections/pattu-langa` both used “pattu langa collection” as their primary target despite different catalogue scopes. | Route metadata in `src/config/seo.js`. | Changed `/collection` to target the full catalogue and `/collections/pattu-langa` to target the girls' pattu-langa category. |
| Internal discovery | Warning | Confirmed | A depth-2 crawl found 26 pages and 356 internal links, but flagged nine potential orphan/low-link pages. The supplied age guide had one incoming link in that crawl. The homepage's “Explore Our Manufacturing” CTA previously pointed to Contact. | SEO skill internal-link crawl and source inspection. | Corrected the CTA to `/manufacturing`; add contextual links between relevant guides and the size/retail pages. |
| Broken links | Pass with scope limit | Confirmed | Homepage crawl checked 21 links: 0 broken, 15 healthy, 6 redirects, 0 timeouts. Redirects were WhatsApp `wa.me` CTAs; no multi-hop chains were reported. | SEO skill broken-link crawl. This was not an exhaustive audit of every asset on every route. | Keep WhatsApp redirects intentional; periodically crawl all routes and image/resource URLs. |
| Sitemap / robots | Pass | Confirmed | Live `robots.txt` allows all paths and references the live sitemap. The sitemap lists 28 URLs, including all ten URLs at issue. | Direct fetch of `/robots.txt` and `/sitemap.xml`. An auxiliary checker also probed two nonexistent sitemap-index conventions; those 404s are not errors because the referenced `/sitemap.xml` works. | Submit the actual sitemap URL in GSC; do not generate or submit the nonexistent sitemap-index URLs. |
| Canonical / robots meta | Pass | Confirmed | Every supplied page has its own matching canonical and `index, follow`; no supplied URL was found with a `noindex`. The homepage has no `X-Robots-Tag` header. | Direct page HTML inspection. | Do not change canonicals or add `noindex` without URL Inspection evidence. |
| Mobile / CWV | Unknown | Hypothesis | Source uses a viewport meta tag and responsive layout classes, but no real-device/mobile rendering or field CWV measurement was obtained. | Static source review; PageSpeed Insights request was rate-limited by Google's API. | Re-test mobile usability and PSI/CrUX after rate limits clear; do not report CWV scores until measured. |
| Structured data | Pass with validator limitation | Confirmed | Production prerender emits JSON-LD for the organization, WebPage and applicable route schemas. The bundled validator crashes on the valid `@type` array used for ClothingStore/LocalBusiness and therefore did not validate the output. | Generated HTML inspection; validator failed with `TypeError: unhashable type: 'list'`. | Treat validator result as a tooling limitation, not a confirmed schema defect; validate JSON syntax and key schema properties independently. |
| Keyword metrics | Unknown | Confirmed | Search volumes, keyword difficulty, and live competition were unavailable without Keyword Planner/GSC/paid SEO data. | No authenticated data source was connected. | Use the CSV as an intent/mapping plan, not as measured demand or difficulty. Export exact metrics before forecasting. |
| Image/content claims | Warning | Likely | The site describes products as silk or silk-look; broad “pure silk,” “best,” and age-specific stock claims are not substantiated by the pages reviewed. | Site copy itself distinguishes silk and silk-look; no SKU-level catalogue export was supplied. | Target those claims only after checking actual item materials and inventory. Decorative `alt=""` images are marked `aria-hidden`; product image code uses product titles as alt text. |
| Host consistency | Pass | Confirmed | The apex domain permanently redirects to the `www` canonical host; the documented production redirect direction was contradictory. | `https://pattupavadas.com/` returns HTTP 308 to `https://www.pattupavadas.com/`; site config and canonicals use `www`. | Corrected the workspace go-live documentation to preserve `www` and redirect apex to `www`. |

## C. URL-by-URL Indexing Review

For each supplied URL, live response was HTTP 200, canonical was the same URL, robots meta was `index, follow` (plus Google preview directives), robots.txt allowed the path, and the URL appeared in the live sitemap. “HTML text” is an approximate count including navigation/footer and is evidence of prerendering, not a content-quality score. Titles and headings below are what the live site returned before this workspace change is deployed.

| URL | Live title / H1 | HTML text | Internal-link crawl |
|---|---|---:|---|
| `/b2b` | “Pattu Pavada Wholesale \| Ethnic Collections” / “Wholesale Pattu Pavada for Boutiques” | 7,241 chars | Not flagged as a 0–1-link page |
| `/b2c` | “Pattu Pavada for Girls \| Pattu Pavadas” / “Pattu Pavada for Girls” | 7,488 chars | Not flagged |
| `/blog` | “Pattu Pavada Guides: Style, Fit & Care” / “Pattu Pavada Guides for Families and Boutiques” | 6,816 chars | Not flagged |
| `/blog/care-for-silk-pavada` | “How to Care for a Silk Pattu Pavada” / same | 12,794 chars | Not flagged |
| `/blog/pattu-pavada-by-age` | “How to Choose a Pattu Pavada by Age” / same | 12,719 chars | **One incoming link; strengthen contextual links** |
| `/blog/pattu-pavada-price-guide` | “Pattu Pavada Price Guide: What Affects Cost?” / same | 12,697 chars | Not flagged |
| `/blog/pattu-pavada-size-chart-girls` | “Pattu Pavada Size Chart: A Fit Guide for Girls” / same | 13,206 chars | Not flagged |
| `/collection` | “Pattu Langa & Pavada Collection \| Pattu Pavadas” / “Pattu Langa & Pattu Pavada Collection” | 5,374 chars | Not flagged |
| `/contact` | “Pattu Pavada Orders & Contact \| Pattu Pavadas” / “Pattu Pavada Manufacturer Serving India” | 4,489 chars | Not flagged |
| `/manufacturing` | “Pattu Pavada Manufacturing & Supply \| Pattu Pavadas” / “Pattu Pavada Manufacturing for India” | 4,883 chars | Not flagged |

### Per-URL technical checks

1. **HTTP status:** 200 on all ten URLs; final response URL matched the requested `www` URL.
2. **robots.txt:** `User-agent: *` / `Allow: /`; no reported path restrictions.
3. **Meta robots:** all ten are indexable; no `noindex` found.
4. **Canonical:** self-referencing and consistent with the production `www` host.
5. **Sitemap:** all ten are listed in the live XML sitemap (28 total URLs).
6. **Internal links:** the site crawl found every URL; only the age article was flagged with one inbound link. Nine pages across the crawl were flagged as potential low-link pages.
7. **Server-side HTML:** route-specific content and metadata are present in fetched HTML; no client-only empty-shell issue was observed.
8. **Duplicate/thin content:** B2B and B2C have distinct audiences and page content. Blog guides have distinct titles and substantial prerendered copy; automated duplicate-content scoring was not performed.
9. **Links/resources:** no broken links among 21 links scanned from the homepage. This does not certify every resource on all 28 pages.
10. **404/resources:** a nonexistent live route returns HTTP 404. The public favicon and Open Graph image return HTTP 200.
11. **Mobile:** responsive source patterns and viewport tag are present; rendered mobile behavior and Core Web Vitals remain unverified due unavailable browser/device and PageSpeed rate limit.

### Why GSC can still report “Discovered – currently not indexed”

Public HTTP 200, sitemap membership, canonical tags, and prerendered content are necessary discovery/indexing signals but do not compel Google to crawl or index a URL. The exact reason for each GSC status requires URL Inspection evidence: last crawl, crawl allowed, fetch result, Google-selected canonical, and rendered page. The current public evidence does not justify blocking these routes or changing canonical tags.

## D. Keyword Research and Page Mapping

The complete 45-keyword list is in [keyword-to-url-map.csv](./keyword-to-url-map.csv). It maps intent, page target, commercial intent, opportunity, and claim caveats.

**Metric limitation:** `search_volume` and `keyword_difficulty` are marked `Unavailable`; `competition` is `Not measured`. No numerical estimates or actual Google positions have been invented. The prioritization is a qualitative intent/relevance hypothesis, not a forecast:

- **Brand/navigational:** homepage targets “Pattu Pavadas” and the spelling variant “Pattupavadas”; do not infer position from GSC's site-wide average.
- **Retail/commercial:** `/b2c` serves girls' retail enquiries; category routes serve collection intent. The current purchase path is enquiry/WhatsApp-led, not a web checkout.
- **Informational:** existing age, size, price, care, birthday, and wedding guides target distinct informational needs.
- **Wholesale/manufacturing:** `/b2b` targets wholesale and bulk sourcing; `/manufacturing` targets the manufacturing process and capability.
- **Local:** focus on the verified Mysuru address via `/locations/mysuru`; do not manufacture city pages for places without genuine service/location relevance.
- **Conditional/deferred:** pure-silk terms, age-specific inventory, “designer,” and “best” require SKU evidence or objective substantiation before use.

For meaningful volumes and difficulty, use Keyword Planner with the actual target geography and a GSC performance export by query/page/date/device/country. Refresh the spreadsheet's metric columns from those sources before prioritizing based on demand.

## E. Homepage Metadata: Before and After

| Element | Live before workspace change | Updated source/build (not yet deployed) |
|---|---|---|
| Title | `Pattu Pavada Manufacturer & Wholesale \| Pattu Pavadas` | `Pattu Pavadas \| Traditional Girls' Ethnic Wear` |
| Meta description | `Pattu pavada manufacturer supplying pattu langa and girls' festive wear across India. Explore retail, wholesale and bulk orders from Ethnic Collections.` | `Discover traditional Pattu Pavadas for girls from Ethnic Collections. Explore pattu pavada and pattu langa styles, size guides, retail availability and delivery across India.` |
| H1 | `Pattu Pavada Manufacturer serving Customers Across India` | `Pattu Pavadas` followed by `Traditional Ethnic Wear for Girls` on the next line |
| Primary route keyword | `pattu pavada manufacturer India` | `pattu pavadas` |
| Canonical | `https://www.pattupavadas.com/` | Unchanged |
| Robots / OG / JSON-LD | Indexable, route-specific metadata and schema | Preserved by existing SEO component and prerender |

The updated source and generated `dist/` output are local only. Public search metadata will not change until the site is deployed and recrawled.

## F. Content Optimization Review

- **Existing inventory:** the requested guides already exist; the site has a blog archive and distinct article pages for age, size, price, silk care, and occasion searches. No duplicate article/page was created.
- **Intent:** age and size guides emphasize measurements instead of treating age labels as universal; the price guide explains cost factors; the care article appropriately recommends checking actual care/material labels.
- **On-page:** article pages include one visible H1, section headings, visible FAQs, route metadata, internal links to retail/wholesale routes, and brand attribution/date text.
- **Authority opportunity:** attribution is to the brand, not a verified individual specialist. Add an actual named author/reviewer and authentic experience only if the business can substantiate it. Verify the current publication/update dates rather than using build dates as a proxy.
- **Images:** AVIF/WebP assets and dimensions/lazy loading are used in many components. Keep descriptive alt text on meaningful product images; blank alt is appropriate for elements explicitly marked decorative/hidden.
- **Additional editorial topics:** not required as new routes yet. If Search Console shows demand, prioritize an original measurement guide, a product-selection guide based on the real catalogue, and silk-care guidance reviewed against fabric care labels. Add original product photos where available.

## G. Technical SEO Review

- **Prerendering/build:** the production build generated 28 route pages, route metadata, `dist/sitemap.xml`, `dist/robots.txt`, and `dist/404.html`.
- **Sitemap/robots:** valid production sitemap path is `/sitemap.xml`; all ten URLs are included. Live robots allows crawling and references that sitemap.
- **AI crawler policy:** known AI crawlers are not individually listed in robots.txt; they inherit the global allow rule. This is a content-policy choice, not a Google indexing block.
- **Internal links:** corrected the homepage manufacturing CTA destination to match its anchor text. More guide-to-guide links remain an opportunity.
- **Keyword separation:** differentiated the broad `/collection` catalogue metadata from the dedicated `/collections/pattu-langa` page; existing route paths and visible page content were retained.
- **404/host:** apex returns a permanent 308 to `www`; an unknown route returns HTTP 404. The public favicon and OG image return HTTP 200.
- **Canonical/host:** page canonicals consistently use `https://www.pattupavadas.com`; apex resolves to `www`. SEO documentation was corrected to match.
- **Indexability:** no `noindex` applied to any supplied route. Generated unknown-path fallback is intended to be `noindex`.
- **Open Graph/Twitter:** route-specific title, description, URL and social image tags are emitted by prerender; homepage title follows the updated metadata in `dist/`.
- **Structured data:** JSON-LD is present and parses as JSON in all ten tested prerendered route files. The bundled validator is incompatible with the site's array-valued `@type` and threw a Python `TypeError`; no conclusion that the schema itself is invalid is drawn from that tool failure.
- **Images/links:** no broken homepage links found in the 21-link sample; six WhatsApp links redirect as expected. Run a full route/resource crawl after deployment.
- **Mobile/CWV:** mobile viewport and responsive classes are present. PSI API rate-limit prevented measurement; LCP, INP and CLS are unknown, not pass/fail.
- **Build warning:** Vite reports a 574.83 kB minified main JavaScript chunk (gzip 172.45 kB). This is an optimization signal, not proof of poor Core Web Vitals. Revisit only with PageSpeed/CrUX and route-level performance evidence.

## H. Brand Authority / Off-page

- A public Instagram business profile is linked from the site. Keep profile name, site URL, phone, and location consistent.
- The site publishes a Mysuru retail-counter address. Verify whether a Google Business Profile exists and whether the business meets Google's current eligibility; maintain accurate opening hours and categories.
- Ask real customers for honest reviews after a genuine purchase/service interaction. Do not offer review rewards, fabricate testimonials, or buy links.
- Pursue relevant local textile/fashion directories and editorial coverage only when the listing is accurate and useful. No backlink profile or third-party directory coverage was independently measured.

## I. GSC Verification Checklist

1. In the correct verified property, inspect each of the ten URLs and save Google-selected canonical, crawl date, fetch status, and indexing reason.
2. Run **Test Live URL** on homepage, `/b2c`, `/b2b`, `/collection`, `/manufacturing`, and the four supplied articles.
3. Confirm the deployed title/H1, rendered page text, canonical, robots meta, and required resources in the rendered test.
4. Submit `https://www.pattupavadas.com/sitemap.xml`; confirm Google can fetch it and see the expected URL count.
5. Request indexing for the homepage and materially improved/high-value routes. A request is not a guarantee of crawling or indexing.
6. Export Performance data by query/page, date, country, device, clicks, impressions, CTR, and position. Track the brand queries separately from the aggregate average.
7. Review coverage weekly for crawl errors, Google-selected canonicals, soft 404s, and duplicate/low-value page feedback.
8. Record ranking checks with consistent India location, language, device, and search engine in [ranking-tracker.csv](./ranking-tracker.csv).

## J. Environment Limitations and Unknowns

- No authenticated GSC, Keyword Planner, or paid keyword-data source was connected.
- PageSpeed Insights was rate-limited; no Core Web Vitals readings were available.
- The bundled structured-data validator cannot handle the existing array-valued `@type`; JSON-LD should be checked with a compatible validator.
- No browser-based mobile viewport or real-device test was run.
- No catalogue/SKU export or verified materials/prices/stock was supplied; related commercial claims remain conditional.
- GSC per-URL crawl details and Google-selected canonicals remain unknown.
