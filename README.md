# IMG User Manual (`docs.imgpro.ai`)

Static documentation site for the IMG indicator suite (Pro, Core, and Lite v3.1; Basic v3.0; IMG Optimizer v2; Auto Anchored VWAP v2.8; and Trend Filter v2.1).

## Hosting & Routing

- **Production host:** `https://docs.imgpro.ai` — Cloudflare Pages project `imgpro-manual` (auto-deploys on push to `main`).
- **Legacy host redirects:**
  - `imgpro-manual.pages.dev/*` → `https://docs.imgpro.ai/*` (301 via Cloudflare Bulk Redirect).
  - `imgpro-manual.vercel.app/*` → `https://docs.imgpro.ai/$1` (301 via `vercel.json`).
- **Preserved legacy guide:** `/optimizer/getting-started/` and its PDF remain live for existing community links.

## Structure

- `index.html` + 10 chapter pages (`start.html`, `concepts.html`, `settings.html`, `backtester.html`, `webhooks.html`, `optimizer.html`, `aavwap.html`, `trend-filter.html`, `tiers.html`, `changelog.html`)
- `assets/` — stylesheet (`manual.css`), runtime (`manual.js`), 1:1 TradingView Settings Mirror data (`settings-data.js`), interactive SVG diagram plates (`diagrams.js`), and `favicon.svg`
- `optimizer/getting-started/` — preserved visual getting-started guide and PDF
- `404.html`, `robots.txt`, `sitemap.xml`, `_headers`, `vercel.json`
