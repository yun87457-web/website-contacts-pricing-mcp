# SiteBrief — Website Contacts, People, Socials, Pricing & `/llms.txt` Scraper & MCP Server (`v1.3.2`)

![Ours - SiteBrief v1.3.2 Blind 30-Domain Batch Benchmark vs Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/website-contacts-v132-blind30.png)

Extract MX-verified primary & secondary emails (`bestEmail`, `emails`, `otherEmails`), E.164 phones & separated fax numbers (`bestPhone`, `phones`, `phoneDetails`, `fax`), contact form detection (`contactFormKind`), key people (founders, execs, EU/German `/impressum`, opt-in domain-verified Wikidata `P856`), street-verified postal addresses, **20 social/messaging platforms**, live SaaS `/pricing` tiers & PLG flags, DNS `MX`/`SPF` email providers (with apex fallback), and `/llms.txt` or clean Markdown briefs from any domain, URL, work email, Apify `datasetId`, or CSV URL.

Zero headless browser overhead (`256 MB` RAM default, `87.4 MB` peak on 30 unseen domains). **`$0` charged when 0 emails and 0 phone numbers are found by default** (`chargeOnlyWithContacts: true`), **`$0` start fee**, **`$0.35 / 1,000` enriched websites** (`$0.25` Gold+). Runs in Apify Batch mode, persistent Standby REST API mode, or as a Streamable HTTP **MCP Server** (`POST /mcp`).

> **Quick Links:** [Apify Store](https://apify.com/spiky_closet/website-contacts-pricing-intel) · [RapidAPI REST](https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api) · [Live Tester](https://yun87457-web.github.io/website-contacts-pricing-mcp/) · [n8n Template](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/website-contacts-pricing-intel/n8n-template.json) · [GitHub Showcase](https://github.com/yun87457-web/website-contacts-pricing-mcp) · [Video Demo](https://youtu.be/kJ6jlNMGiyM) · [SaaS Pricing Video](https://youtu.be/Jnjxg7j7uDM) · [llms.txt Video](https://youtu.be/n2Jmb17Y-TA)
>
> **中文快速简介：** 免无头浏览器的高速网站联系方式、关键联系人、20 个社媒账号、SaaS `/pricing` 定价页与 `/llms.txt` 抓取器及 MCP 服务器（256 MB 内存，`$0` 启动费，默认未找到邮箱或电话 `$0` 计费）。`$0.35/千站`（免费 `$5/月` 额度可抓取多达 14,200+ 个网站）。

---

## Copy-Paste AI Coding Prompts (Claude Code, Cursor, Codex, ChatGPT, Lovable)

Use these prompts directly in your AI coding agent to wire **SiteBrief** into your app or workflow in one shot.

### Prompt 1 — Connect SiteBrief as an MCP Server

```text
Integrate the SiteBrief Website Contacts & Pricing Intel MCP server (https://apify.com/spiky_closet/website-contacts-pricing-intel) into this project.
Use Streamable HTTP endpoint https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp with header "Authorization: Bearer ${APIFY_TOKEN}" (or stdio fallback: npx -y sitebrief-website-contacts-pricing-mcp).
Wire its 3 tools: enrich_company_website, batch_enrich_domains, and extract_page_markdown.
Read APIFY_TOKEN from environment variables, never hardcode secrets, and handle status/statusReason cleanly.
```

### Prompt 2 — Integrate SiteBrief REST / Apify Batch API

```text
Add B2B website enrichment using SiteBrief (https://apify.com/spiky_closet/website-contacts-pricing-intel).
For single-domain realtime lookup, call GET https://spiky-closet--website-contacts-pricing-intel.apify.actor/enrich?domain=<domain> with Bearer ${APIFY_TOKEN} (or RapidAPI GET https://website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com/enrich?domain=<domain> with x-rapidapi-key).
For batch jobs, run Apify actor spiky_closet/website-contacts-pricing-intel with chargeOnlyWithContacts: true, includePricing: true, includeLlmsTxt: true, includeDns: true, includePeople: true, maxPagesPerDomain: 6, maxDepth: 2, and optional watchName + outputOnlyChanges: true for repeat monitoring.
Store bestEmail, emails, otherEmails, bestPhone, phones, fax, contactFormKind, address, people, socialLinks, pricing, mailProvider, llmsTxtUrl, and status/statusReason. Treat $0 rows with 0 contacts or blocked status gracefully without crashing downstream pipelines.
```

---

## Verified Blind 30-Domain Batch Benchmark (Dec 24, 2026)

All 6 actors ran in identical cold-start Apify Batch mode on the same **30 unseen domains** (healthcare, law, services, DTC, EU/APJ, SaaS, OSS, and dead domains; Competitor B capped at `maxRequestsPerStartUrl=6`).

| Metric | **Ours - SiteBrief (`v1.3.2`)** | Competitor A | Competitor B | Competitor C | Competitor D | Competitor E |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Batch wall time** | **`15.5s`** (`15.2s` run) | `58.2s` (`3.7×`) | `62.1s` (`4.0×`) | `85.5s` (`5.5×`) | `195.7s` (`12.6×`) | `103.8s` (`6.7×`) |
| **Peak RAM** | **`87.4 MB`** | `302.3 MB` | `456.6 MB` | `119.8 MB` | `243.5 MB` | `396.8 MB` |
| **Compute Units** | **`0.00106 CU`** | `0.01569 CU` (`15×`) | `0.06750 CU` (`64×`) | `0.00571 CU` (`5.4×`) | `0.05371 CU` (`51×`) | `0.02795 CU` (`26×`) |
| **Actual cost (30 sites)** | **`$0.0084*`** | `$0.02005` | `$0.26600` | `$0.05575` | `$0.07000` | `$0.02255` |
| **Cost / clean contacted** | **`$0.00035`** | `$0.00091` | `$0.01400` (`40×`) | `$0.00328` | `$0.00412` | `$0.00141` |
| **Clean email or phone** | **`24 / 30`** | `22 / 30` | `19 / 30` | `17 / 30` (`18` raw) | `17 / 30` | `16 / 30` (`17` raw) |
| **Emails (domains)** | **`19 / 30`** (`+5 otherEmails`) | `19 / 30` (incl. demo) | `18 / 30` (incl. demo) | `14 / 30` (`15` raw) | `14 / 30` (incl. demo) | `15 / 30` (`16` raw) |
| **Demo & placeholder filter** | **`Clean (0)`** | Leaked (`holded`) | Leaked (`holded`) | Leaked (`holded`) | Leaked (`holded`) | Leaked (both) |
| **Social profiles** | **`124`** (`20` platforms) | `108` | `104` | `117` | `91` | `90` |
| **`/pricing` · `/llms.txt` · MCP** | **`8 · 12 · Yes`** (`3` tools) | `0 · 0 · No` | `0 · 0 · No` | `0 · 0 · No` | `0 · 0 · No` | `0 · 0 · No` |
| **Start fee · `$0` on 0 hits** | **`$0 · Yes`** (`$0.35/1K`) | `$0.00005 · Yes` | `$0.004 · No` | `$0.03325 · No` | `$0 · Yes` (`$5/1K`) | `$0.00005 · No` |

*\*Ours - SiteBrief owner self-run incurred `$0.00037` infra (`$0` charged events); customer Free-tier list cost = `24` contacted × `$0.00035` = `$0.0084`. Competitor costs show actual `usageTotalUsd` from Apify run stats. Selected benchmark categories shown above; demo/placeholder filter checks `expenses@democlient.holded.com` and `ejemplo@tudominio.com`. Competitor C raw count included French SIREN `819 489 626` on `qonto.com`.*

---

## Core Capabilities (`v1.3.2`)

### Multilingual Link-Graph BFS Crawler & Sibling Subdomains
- Scores discovered anchor text and URL tokens across **EN / DE / FR / ES / IT / NL / JP / KR** (`contact`, `kontakt`, `impressum`, `mentions-legales`, `sobre-nosotros`, `privacy`, `press`, `about`, `team`, `leadership`, Shopify `/pages/*`) up to `maxPagesPerDomain` (`1–20`, default `6`) and `maxDepth` (`1–3`, default `2`).
- Automatically explores apex-matching sibling subdomains (`help.*`, `support.*`, `privacy.*`, `legal.*`, `press.*`, `media.*`, `news.*`, `newsroom.*`, `careers.*`, `jobs.*`, `contact.*`, `about.*`, `trust.*`, `security.*`) unless `sameDomainOnly: true`.
- **Adaptive Wave 2 + `/sitemap.xml` Fallback (`fullCrawlFallback: true`)**: When Wave 1 finds 0 emails, automatically probes `/sitemap.xml` and the next highest-scored internal links within `maxSecondsPerDomain` (`3–60s`, default `20s`).
- Supports `includeUrlPatterns` / `excludeUrlPatterns` wildcard filtering, optional `respectRobotsTxt` compliance (`pagesSkippedByRobots`), and optional `retryBlockedWithProxy` (only retries `403`/`429`/`503` via your `proxyConfiguration`, keeping healthy HTTP `200` sites on `$0` direct HTTP).

### Clean Email, Phone, Fax & Contact Form Hygiene
- **Primary vs Secondary Email Split (`emails` / `otherEmails`)**: Separates on-domain corporate emails from sister-brand or third-party mailboxes (preserving SMB free-mail contacts only when 0 on-domain emails exist). Decodes Cloudflare `data-cfemail`, HTML entities, split tags, JS string concatenation, and `[at]` obfuscation while filtering demo (`democlient.*`), international placeholder (`ejemplo@tudominio.com`, `exemple@votredomaine.com`), asset filenames, and DB credentials.
- **E.164 Phones, Fax Split & Form Classification**: Auto-infers country code from ccTLD and `<html lang="...">`, enforces NANP validation, separates fax lines into `fax`, returns structured `phoneDetails`, extracts embedded hydration JSON `tel:` links, rejects sequences/Fibonacci/test-card noise, and tags `contactFormKind` (`hubspot`, `typeform`, `intercom`, `zendesk`, `standard`, etc.).
- **Key People & Street Addresses**: Extracts founders, executives, team members, and EU/German `/impressum` legal headings (plus opt-in domain-verified Wikidata `P856` via `includeWikidataPeople: true`). Street-verifies postal addresses from JSON-LD `PostalAddress`, `<address>`, and `/impressum` blocks (including Estonian `tn <num>` while filtering US city-only stubs like `Gallatin, TN 37066`).

### 20 Social & Messaging Platforms
Extracts canonical profile links (blocking external Medium/Substack article URLs, share/status/help/settings/download/XML-namespace noise) across:
`linkedin`, `x`, `github`, `youtube`, `instagram`, `facebook`, `tiktok`, `threads`, `bluesky`, `snapchat`, `whatsapp`, `telegram`, `discord`, `slack`, `medium`, `substack`, `crunchbase`, `producthunt`, `g2`, `pinterest`.

### Live SaaS `/pricing`, `/llms.txt`, DNS MX/SPF & Watch Mode
- **Live `/pricing` Parser**: Fetches `/pricing` (or linked `/plans`) live (`Cache-Control: no-cache`), filters volume/payout thresholds, ranks recurring cadence prices first, and extracts PLG flags (`hasFreeTier`, `hasFreeTrial`, `hasEnterpriseTier`, `hasUsageBased`, `hasSelfServeSignup`).
- **`/llms.txt` & Clean Markdown Brief**: Conditional `ETag` / `If-Modified-Since` (`HTTP 304`) caching with linear-time HTML-to-Markdown fallback.
- **DNS `MX`/`SPF` with Apex Fallback**: Identifies `Google Workspace`, `Microsoft 365`, `Proton`, `Zoho`, `Fastmail`, `Custom`, and disposable domains with subdomain apex fallback.
- **Change-Monitoring Watch Mode (`watchName` / `outputOnlyChanges`)**: Persists named snapshots in Apify Key-Value Store and flags `changed` / `changeSummary` when emails, phones, pricing, people, address, or status change across repeat runs.
- **Pipeline Chaining & Dedup**: Supports `domains`, `domain`, `urls`, `startUrls`, `bulkDomains`, `datasetId` + `datasetUrlField`, SSRF-guarded `csvUrl` + `csvColumn`, `skipSeenDomains`, `dedupeByFinalDomain`, and optional `renderJavaScript` + `jsRenderActorId` SPA hook.

---

## Pricing (Pay-Per-Event, `$0` Start Fee, `$0` on 0 Contacts)

- **Event**: `domain-enriched`
- **Rate**: **`$0.00035`** per website with at least one email or phone (**`$0.35` / 1,000**, **`$0.25` Gold+**)
- **`$0` on 0 contacts (default `chargeOnlyWithContacts: true`)**: Websites returning 0 emails and 0 phone numbers, blocked responses, errors, and empty inputs incur **`$0`**.
- **Apify Free tier (`$5/mo` credit)**: Up to **14,200+ enriched websites/month free**.

---

## Input & Output Examples

### Sample Input (Prefilled — Just Click Start)

```json
{
  "domains": ["stripe.com", "linear.app", "vercel.com"],
  "chargeOnlyWithContacts": true,
  "includePeople": true,
  "includePricing": true,
  "includeLlmsTxt": true,
  "includeDns": true,
  "maxPagesPerDomain": 6,
  "maxDepth": 2
}
```

### Sample Output JSON

```json
{
  "domain": "linear.app",
  "finalDomain": "linear.app",
  "status": "ok",
  "bestEmail": "security@linear.app",
  "emails": ["security@linear.app"],
  "otherEmails": [],
  "bestPhone": "",
  "phones": [],
  "fax": [],
  "contactFormKind": "standard",
  "people": [{"name": "Karri Saarinen", "role": "Co-founder & CEO", "source": "about"}],
  "socialLinks": {
    "x": "https://x.com/linear",
    "github": "https://github.com/linear",
    "linkedin": "https://www.linkedin.com/company/linearapp"
  },
  "mailProvider": "Google Workspace",
  "pricing": {
    "pricingUrl": "https://linear.app/pricing",
    "hasFreeTier": true,
    "hasEnterpriseTier": true,
    "tiers": [{"name": "Basic", "price": "$8"}, {"name": "Business", "price": "$14"}]
  },
  "llmsTxtUrl": "https://linear.app/llms.txt"
}
```

---

## Key Input Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `domains` / `urls` / `startUrls` / `bulkDomains` | various | sample 3 | Domains, full URLs, work emails, or `requestListSources`. |
| `datasetId` / `csvUrl` | `string` | `""` | Chain from another Apify dataset or public CSV URL. |
| `skipSeenDomains` / `dedupeByFinalDomain` | `boolean` | `false` | Cross-run KV dedupe and redirect-survivor merging. |
| `chargeOnlyWithContacts` | `boolean` | `true` | Charge `$0` when 0 emails and 0 phones are found. |
| `maxPagesPerDomain` | `integer` | `6` | Wave 1 BFS page budget (`1–20`). |
| `maxDepth` / `maxSecondsPerDomain` | `integer` | `2` / `20` | Link-graph depth (`1–3`) and per-domain time budget (`3–60s`). |
| `sameDomainOnly` / `fullCrawlFallback` | `boolean` | `false` / `true` | Toggle sibling subdomains and adaptive Wave 2 + `/sitemap.xml`. |
| `includeUrlPatterns` / `excludeUrlPatterns` | `array` | `[]` | Substring/wildcard (`*`) subpage URL allow/block lists. |
| `respectRobotsTxt` / `retryBlockedWithProxy` | `boolean` | `false` / `false` | Optional `/robots.txt` mode and proxy retry on `403`/`429`/`503`. |
| `watchName` / `outputOnlyChanges` | `string` / `bool` | `""` / `false` | Diff repeat runs against a named KV Store snapshot. |
| `includePeople` / `includeWikidataPeople` | `boolean` | `true` / `false` | Founders/execs/`/impressum` + opt-in Wikidata `P856` lookup. |
| `includePricing` / `includeLlmsTxt` / `includeDns` | `boolean` | `true` | Live `/pricing`, `/llms.txt` brief, and DNS `MX`/`SPF`. |
| `concurrency` | `integer` | `8` | Parallel workers (`1–25`). |

---

## Standby REST API & MCP Server (`POST /mcp`)

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/` | `GET` | Service metadata (`version: "1.3.0"`) |
| `/healthz` | `GET` | Health check (`{"ok":true}`) |
| `/enrich?domain=stripe.com` | `GET` | Enrich one domain, URL, or work email |
| `/enrich` | `POST` | Batch-enrich up to 50 domains synchronously |
| `/markdown?url=https://stripe.com/pricing` | `GET` | Convert any public URL to clean Markdown |
| `/mcp` | `POST` | Streamable HTTP MCP JSON-RPC 2.0 (`3` tools) |

```json
{
  "mcpServers": {
    "sitebrief": {
      "type": "streamable-http",
      "url": "https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer <APIFY_TOKEN>"
      }
    }
  }
}
```

Or run locally via `stdio`:

```json
{
  "mcpServers": {
    "sitebrief": {
      "command": "npx",
      "args": ["-y", "sitebrief-website-contacts-pricing-mcp"]
    }
  }
}
```

### Exposed MCP Tools

| Tool | Required Arguments | Description |
| :--- | :--- | :--- |
| `enrich_company_website` | `domain` | Enrich one domain with `bestEmail`, `otherEmails`, `bestPhone`, `fax`, `contactFormKind`, `address`, `people`, 20 socials, `/pricing`, DNS `MX`/`SPF`, and `/llms.txt` or Markdown brief (`$0` on 0 contacts). |
| `batch_enrich_domains` | `domains` | Concurrently enrich up to 50 domains with optional `dedupeByFinalDomain`. |
| `extract_page_markdown` | `url` | Fetch any public URL as clean LLM-ready Markdown. |

---

## Frequently Asked Questions

**Do I pay when a website has 0 emails and 0 phone numbers?**
No. `chargeOnlyWithContacts: true` is enabled by default, so websites returning 0 emails and 0 phone numbers (or blocked/unreachable hosts) incur **`$0`**.

**Does SiteBrief require proxies or a headless browser?**
No. It runs in pure Go (`256 MB` default RAM, `87.4 MB` peak on 30 domains) with zero browser boot cost. For WAF-protected sites (`403`/`429`/`503`), enable `retryBlockedWithProxy: true` to route only blocked domains through proxy while keeping healthy `200` sites on `$0` direct HTTP.

**Can I pass messy CSV columns, URLs, or work emails directly?**
Yes. `domains`, `urls`, `startUrls`, `bulkDomains`, `datasetId`, and `csvUrl` all normalize bare domains, full URLs, and work emails automatically, and `dedupeByFinalDomain: true` merges redirect duplicates cleanly.

---

## Related Actors

- **[Google Ads Transparency Scraper & MCP](https://apify.com/spiky_closet/google-ads-transparency-scraper)** — Active Google Search, YouTube & Display ads, EU/EEA DSA reach, and ad-spend screening.
- **[Website Tech Stack, GTM Ad Pixels & DNS SaaS Detector](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector)** — 292 unique HTTP & DNS technologies (226 HTTP + 88 TXT/SPF + 10 MX), GTM & consent-gating signals.
- **[Unified 17-ATS Jobs, Salary & Hiring Intelligence](https://apify.com/spiky_closet/ats-jobs-hiring-intel)** — 17 proxy-free ATS platforms plus 699K+ global jobs with salary normalization, JD tech signals, and freshness scoring.
- **[SEC EDGAR Startup Funding (Form D), Insider Buys (Form 4) & 8-K](https://apify.com/spiky_closet/sec-funding-insider-mcp)** — Official SEC filings with SPV filtering and VWAP cluster buys.

---

## Run Locally via `npm` / `npx` (`stdio`)

```bash
export APIFY_TOKEN="your_apify_token"   # optional — works keyless in limited trial mode
npx -y sitebrief-website-contacts-pricing-mcp
```

Official MCP Registry: `io.github.yun87457-web/website-contacts-pricing-intel-mcp`
