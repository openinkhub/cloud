# Openink Hub: customer site and panel (Next.js)

Public home page and, next, the customer panel for https://portal.openinkhub.cloud. Data comes from the AI-SEO Engine (`ENGINE_URL`), server-side only.

## Run
```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Environment (set in Hostinger, never committed)
See `.env.example`: `NEXT_PUBLIC_SITE_URL`, `ENGINE_URL`, and `ENGINE_API_KEY` (server-only; same value as the Engine's `WP_ENGINE_API_KEY`, used for Layer results and invoices).

## SEO / AEO / GEO on the home page
- One H1, answer-first "What is Openink Hub?" block, definitions of SEO / AEO / GEO, FAQ.
- JSON-LD: Organization, WebSite, WebPage, SoftwareApplication, FAQPage (FAQ text comes from `lib/site.ts`, shared with the visible FAQ).
- `robots.txt` allows search and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, ...), `sitemap.xml`, `public/llms.txt`.
- Static pages, no client JavaScript on the home page, canonical URL, Open Graph / Twitter cards.

## Next
Customer login and `/panel` against the Engine `/api/v1/portal/*` API.
