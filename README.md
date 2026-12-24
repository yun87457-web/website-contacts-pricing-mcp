# Website Contacts, People, Socials, Pricing & `/llms.txt` Scraper & MCP Server (`v1.2.6`)

![Website Contacts & Pricing Intel v1.2.6 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/website-contacts-v126-comparison.png)

Extract MX-verified contact emails (`bestEmail`), E.164 phone numbers (`bestPhone`), key people (founders, executives, team, and EU/German `/impressum` notices + optional domain-verified Wikidata `P856`), street-verified postal addresses, **19 social/messaging platforms**, live SaaS `/pricing` tiers & PLG signals, DNS `MX`/`SPF` email provider metadata (with subdomain apex fallback), and `/llms.txt` or clean Markdown company briefs from any company domain, URL, work email, Apify `datasetId`, or CSV URL.

Built as a zero-dependency stateless Go binary with zero headless browser overhead (`256 MB` RAM default). **`$0` charged when 0 emails and 0 phone numbers are found by default** (`chargeOnlyWithContacts: true`), `$0` start fee, **`$0.50 / 1,000` enriched websites** (`$0.35` Gold+). Runs in Apify Batch mode, persistent Apify Standby REST API mode, or as a Streamable HTTP **MCP Server** (`POST /mcp`).

> **Video Walkthroughs:** [Website Contacts, Pricing & /llms.txt](https://youtu.be/kJ6jlNMGiyM) · [SaaS Pricing Scraper](https://youtu.be/Jnjxg7j7uDM) · [llms.txt Checker](https://youtu.be/n2Jmb17Y-TA)

---

## Verified Benchmark (`cmp20` + 67-Domain Broad Batch, Dec 24, 2026)

| Metric | **Ours (`v1.2.6`)** | `akhil_rajesh` | `automation-lab` | `vdrmota` | `datagleaner` | `solidscrape` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Price / 1K sites (Free)** | **`$0.50`** (`$0.35 Gold+`) | `$1.00` (`$0.70 Gold+`) | `$0.90 + $1.80` verify | `$2.00 / page` | `$5.00` (`$3.50 Gold+`) | `$1.25` (`+$1/p >10`) |
| **Actor start fee** | **`$0`** | `$0.00005` | `$0.03325` | `$0.004` (`4GB`) | `$0` | `$0.00005` |
| **`$0` on 0 contacts** | **Yes** | Yes | No | No | Yes | No |
| **Default RAM** | **`256 MB`** (`68–106 MB` peak) | `1024 MB` (`200.5 MB`) | `256 MB` (`89.5 MB`) | `4096 MB` | `1024 MB` | `1024 MB` |
| **20-domain speed (`cmp20`)** | **`2.65–3.28s`** | `44.47s` | `38.60s` | — | — | — |
| **Emails found (`cmp20`)** | **`18 / 20`** (`bestEmail`) | `15 / 20` | `11 / 20` | — | — | — |
| **Phones found (`cmp20`)** | **`8 / 20`** (E.164) | `8 / 20` | `2 / 20` | — | — | — |
| **Key people (`cmp20`)** | **`9 / 20`** | `9 / 20` | `0 / 20` | — | — | — |
| **Postal address (`cmp20`)** | **`10 / 20`** | `7 / 20` | `0 / 20` | — | — | — |
| **Social links (`cmp20`)** | **`85`** (19 platforms) | `68` | `60` | — | — | — |
| **`/pricing` & `/llms.txt`** | **`12/20 · 14/20`** | `0/20 · 0/20` | `0/20 · 0/20` | — | — | — |
| **Native AI agent MCP** | **Yes (`POST /mcp`, 3 tools)** | No | No | No | No | No |

*Pricing, RAM, and MCP flags verified from live Apify Store API (Dec 24, 2026). Cells marked `—` are not benchmarked on that Actor. Broad 67-domain batch (SaaS, DTC Shopify, clinics, law firms, agencies, DE/FR/JP/KR sites, subdomains, redirects, WAF, empty, dead) completed in **6.59s** at **105.5 MB peak RAM** (`0` restarts) with **45/67 billed** (`$0` on 9 empty & 13 WAF/error sites).*

---

## Core Capabilities

### Smart Link-Discovery Crawler & Email Extractor
- Discovers high-value subpages directly from homepage HTML (`contact`, `contact-us`, `kontakt`, `impressum`, `imprint`, `legal`, `about`, `team`, `leadership`, `founders`, `privacy`, `terms`, `help`, `stores`, Shopify `/pages/*`, plus 1-hop `/contact/support` fallback when 0 emails are found) up to `maxPagesPerDomain` (`1–12`, default `6`).
- Decodes Cloudflare `data-cfemail` XOR protection, HTML numeric/hex entities (`&#64;`, `&#x40;`, `%40`), split inline tags (`<span>hello</span>@<span>acme.com</span>`), JS string concatenation (`'ops' + '@' + 'acme.com'`), and `[at]`/`(at)` obfuscation.
- Filters asset filenames (`.png`, `.avif`, `.svg`, etc.), international placeholder domains (`example.com`, `ejemplo.com`, `beispiel.com`), DB credential strings, and glued inline HTML prefixes/TLDs.
- Ranks canonical role inboxes (`sales@`, `founder@`, `hello@`, `info@`, `contact@`, `support@`) ahead of compliance/legal/copyright aliases (`privacy@`, `copyright@`, `dsa-authorities@`) to populate `bestEmail`.

### E.164 Phones, Postal Addresses & Key People
- **E.164 Phones (`bestPhone`, `phones`)**: Auto-infers country code from ccTLD (or `defaultPhoneCountry`), strips redundant trunk `0`s (`+44`, `+49`, `+33`, etc.), deduplicates equivalent formats (`+17373734411` and `737-373-4411` merge into one), and filters EU/US dates, decimal/count ranges, test cards (`4242 4242 4242`), and business registration numbers.
- **Postal Addresses (`address`)**: Extracts street-verified addresses from JSON-LD `PostalAddress`, `<address>` elements, and `/impressum` or footer lines (rejecting city-only stubs).
- **Key People (`people`, `keyPerson`, `keyPersonTitle`)**: 4-layer extraction — JSON-LD `Person`/`founder`/`employee`, team/about/leadership pages (filtering external VCs, advisors, and former-company bios), German/EU `/impressum` legal headings (`Geschäftsführung`, `Vorstand`, `Inhaber`, `Managing Director`), and opt-in domain-verified Wikidata `P169`/`P112` (`includeWikidataPeople: true`, strictly verified against `P856` official website domain).

### 19 Social & Messaging Platforms
Extracts canonical profile links (preferring LinkedIn `/company/` over `/in/` and filtering share/status/help/settings/download/XML-namespace noise) across:
`linkedin`, `x`, `github`, `youtube`, `instagram`, `facebook`, `tiktok`, `threads`, `bluesky`, `snapchat`, `whatsapp`, `telegram`, `discord`, `slack`, `medium`, `substack`, `crunchbase`, `producthunt`, `g2`.

### Live SaaS `/pricing`, `/llms.txt` & DNS MX/SPF
- **SaaS Pricing Page Parser**: Always fetches `/pricing` (or linked `/plans`) live (`Cache-Control: no-cache`). Filters payout/volume/revenue thresholds (`$2,500`, `$15,000`, `€100,000+`), preserves compact units (`$2.5k`), ranks recurring cadence prices first in `pricingSummary`, and extracts PLG booleans (`hasFreeTier`, `hasFreeTrial`, `hasEnterpriseTier`, `hasUsageBased`, `hasSelfServeSignup`).
- **`/llms.txt` & Clean Markdown Brief**: Conditional `ETag` / `If-Modified-Since` (`HTTP 304`) revalidation via `llmsCacheTtlSeconds` (default `300s`), falling back to clean linear-time HTML-to-Markdown (`briefSource: "html"`).
- **DNS MX/SPF + Apex Fallback**: Resolves `MX`/`SPF` with automatic root-domain fallback for subdomains (e.g. `blog.cloudflare.com` → `mxDomain: "cloudflare.com"`), identifying `Google Workspace`, `Microsoft 365`, `Proton`, `Zoho`, `Fastmail`, `Custom`, and disposable domains — even on WAF-blocked (`403`/`429`) sites.

### Pipeline Chaining, Deduplication & Optional JS Hook
- Drop-in input compatibility: `domains`, `domain`, `urls`, `startUrls` (`requestListSources`), `bulkDomains`, **`datasetId` + `datasetUrlField`**, and SSRF-guarded **`csvUrl` + `csvColumn`**.
- **`skipSeenDomains` + `seenDomainsStoreName`**: Cross-run Apify Key-Value Store deduplication.
- **`dedupeByFinalDomain`**: Deterministic earliest-input survivor with `mergedInputs` audit trail (spills to temp disk above 500 targets to keep `256 MB` RAM flat).
- **Optional Actor-to-Actor JS Render Hook**: `renderJavaScript: true` + `jsRenderActorId` invokes your chosen headless renderer only on detected empty SPA shells (`needsJavaScript: true`).

---

## Pricing (Pay-Per-Event, `$0` Start Fee, `$0` on 0 Contacts)

- **Event**: `domain-enriched`
- **Rate**: **`$0.0005`** per website with at least one email or phone (**`$0.50` / 1,000**, **`$0.35` Gold+**)
- **`$0` on 0 contacts (default `chargeOnlyWithContacts: true`)**: Websites returning 0 emails and 0 phone numbers, WAF blocks (`403`/`429`), errors, and empty inputs (`{"domains": []}`) incur **`$0`**.
- **Apify Free tier (`$5/mo` credit)**: Up to **10,000 enriched websites/month free**.

---

## Key Input Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `domains` / `urls` / `startUrls` / `bulkDomains` | various | `["stripe.com","linear.app","vercel.com"]` | Domains, full URLs, work emails, or `requestListSources`. |
| `datasetId` / `datasetUrlField` | `string` | `""` | Chain directly from another Apify dataset. |
| `csvUrl` / `csvColumn` | `string` | `""` | Import targets from a public CSV URL (SSRF-guarded). |
| `skipSeenDomains` / `seenDomainsStoreName` | `bool` / `string` | `false` | Cross-run KV Store deduplication. |
| `chargeOnlyWithContacts` | `boolean` | `true` | Charge `$0` when 0 emails and 0 phones are found. |
| `dedupeByFinalDomain` | `boolean` | `false` | Merge redirect duplicates into earliest survivor with `mergedInputs`. |
| `includePeople` | `boolean` | `true` | Extract founders/execs/team/`/impressum` legal names. |
| `includeWikidataPeople` | `boolean` | `false` | Opt-in domain-verified Wikidata `P856` CEO/Founder fallback. |
| `defaultPhoneCountry` | `string` | auto / `"US"` | ISO-2 code for E.164 normalization. |
| `includePricing` | `boolean` | `true` | Live `/pricing` parser (volume limits filtered). |
| `includeLlmsTxt` / `includeMarkdown` / `includeDns` | `boolean` | `true` | `/llms.txt`, Markdown brief, and DNS `MX`/`SPF` with apex fallback. |
| `maxPagesPerDomain` | `integer` | `6` | Smart link-discovery crawl budget (`1–12`). |
| `concurrency` | `integer` | `8` | Parallel workers (`1–25`, globally bounded outbound HTTP). |
| `renderJavaScript` / `jsRenderActorId` | `bool` / `string` | `false` / `""` | Optional Actor-to-Actor JS rendering hook for SPA shells. |

---

## Standby REST API & MCP Server (`POST /mcp`)

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/` | `GET` | Service metadata (`version: "1.2.0"`) |
| `/healthz` | `GET` | Health check (`{"ok":true}`) |
| `/enrich?domain=stripe.com` | `GET` | Enrich one domain, URL, or work email |
| `/enrich` | `POST` | Batch-enrich up to 50 domains synchronously |
| `/markdown?url=https://stripe.com/pricing` | `GET` | Convert any public URL to clean Markdown |
| `/mcp` | `POST` | Streamable HTTP MCP JSON-RPC 2.0 (`3` tools) |

```json
{
  "mcpServers": {
    "website-contacts-pricing-intel": {
      "type": "streamable-http",
      "url": "https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer <APIFY_TOKEN>"
      }
    }
  }
}
```

### Exposed MCP Tools

| Tool | Required Arguments | Description |
| :--- | :--- | :--- |
| `enrich_company_website` | `domain` | Enrich one domain with `bestEmail`, `bestPhone`, `address`, `people`, 19 socials, `/pricing`, DNS `MX`/`SPF`, and `/llms.txt` or Markdown brief (`$0` on 0 contacts). |
| `batch_enrich_domains` | `domains` | Concurrently enrich up to 50 domains with optional `dedupeByFinalDomain`. |
| `extract_page_markdown` | `url` | Fetch any public URL as clean LLM-ready Markdown. |

---

## Related Actors

- **[Google Ads Transparency Scraper & MCP](https://apify.com/spiky_closet/google-ads-transparency-scraper)** — Active Google Search, YouTube & Display ads, EU/EEA DSA reach, and ad-spend screening.
- **[Website Tech Stack, GTM Ad Pixels & DNS SaaS Detector](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector)** — 270+ HTTP/DNS rules, GTM & first-party sGTM unpacking, consent-gating signals.
- **[Unified 13-ATS Jobs, Salary & Hiring Intelligence](https://apify.com/spiky_closet/ats-jobs-hiring-intel)** — 13 ATS platforms with salary normalization, JD tech signals, and freshness scoring.
- **[SEC EDGAR Startup Funding (Form D), Insider Buys (Form 4) & 8-K](https://apify.com/spiky_closet/sec-funding-insider-mcp)** — Official SEC filings with SPV filtering and VWAP cluster buys.
