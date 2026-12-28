# n8n-nodes-sitebrief-enrichment

n8n community node for enriching B2B company domains with verified emails, phone numbers, social links, live SaaS pricing tiers, DNS records, leadership contacts, `/llms.txt` briefs, and clean URL-to-Markdown conversion via RapidAPI.

## Installation

Install `n8n-nodes-sitebrief-enrichment` in n8n under **Settings → Community Nodes → Install**.

For self-hosted npm installations:

```bash
npm install n8n-nodes-sitebrief-enrichment
```

## Credentials

1. Subscribe to [Website Contacts & Pricing (SiteBrief) on RapidAPI](https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api) (the free plan includes monthly trial calls).
2. Copy your RapidAPI key.
3. In n8n, create a new **Website Contacts & Pricing (SiteBrief) API** credential (`siteBriefApi`), paste your **RapidAPI Key**, and click **Save**.
4. Saving verifies the connection with a live `GET /enrich?domain=stripe.com&includePricing=false&includeLlmsTxt=false&includeMarkdown=false&includePeople=false` check.

The credential automatically attaches `x-rapidapi-key` and `x-rapidapi-host: website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com` headers.

## Operations

| Operation | Endpoint | Description | Required Parameters |
| :--- | :--- | :--- | :--- |
| **Enrich Domains** (`enrich`) | `POST /enrich` | Batch extract contacts, socials, pricing tiers, DNS, people, and `/llms.txt` for **up to 10 domains** per call. | **Domains** (default `stripe.com, linear.app`) |
| **Convert URL to Markdown** (`markdown`) | `GET /markdown` | Fetch a public HTTP or HTTPS web page and return clean LLM-ready Markdown. | **URL** (default `https://stripe.com/pricing`) |

## Limits

- **10-domain limit (`Enrich Domains`)**: The **Domains** parameter accepts comma-separated company domains or work emails, **up to 10 per call** (trimmed and split automatically). If you have more than 10 domains, split them into batches of 10 using n8n's **Loop Over Items** node before calling this node.
- **Page budget (`Max Pages Per Domain`)**: Configurable between `1` and `12` internal pages inspected per domain (default `6`).

## Additional Fields (`Enrich Domains`)

| Field | Default | Values / Range | Description |
| :--- | :--- | :--- | :--- |
| **Dedupe by Final Domain** (`dedupeByFinalDomain`) | `false` | Boolean | Deduplicate domains that redirect to the same canonical host. |
| **Default Phone Country** (`defaultPhoneCountry`) | `""` | ISO-2 code | Optional ISO-2 default country code for phone parsing (for example, `US`). Omitted when blank. |
| **Include /llms.txt** (`includeLlmsTxt`) | `true` | Boolean | Fetch `/llms.txt` if published on the domain. |
| **Include DNS** (`includeDns`) | `true` | Boolean | Inspect DNS MX, SPF, and TXT records. |
| **Include Markdown** (`includeMarkdown`) | `true` | Boolean | Return a clean Markdown summary brief. |
| **Include People** (`includePeople`) | `true` | Boolean | Extract key leadership and team members. |
| **Include Pricing** (`includePricing`) | `true` | Boolean | Extract live SaaS pricing tiers from pricing pages. |
| **Max Pages Per Domain** (`maxPagesPerDomain`) | `6` | `1`–`12` | Maximum internal pages to inspect per domain. |

`Convert URL to Markdown` has no Additional Fields; it only takes **URL**.

## Worked Examples

### Example 1: Enrich Domains (`stripe.com`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Operation** | `Enrich Domains` |
| **Domains** | `stripe.com` |
| **Additional Fields** | Defaults (`Include Pricing`, `Include /llms.txt`, `Include Markdown`, `Include DNS`, `Include People` = `true`; `Max Pages Per Domain` = `6`) |

Abbreviated JSON output (trimmed from a live `POST /enrich` response):

```json
{
  "count": 1,
  "items": [
    {
      "domain": "stripe.com",
      "input": "stripe.com",
      "finalDomain": "stripe.com",
      "canonicalUrl": "https://stripe.com/",
      "status": "found",
      "companyName": "Stripe",
      "bestEmail": "sales@stripe.com",
      "primaryEmails": "sales@stripe.com, notices@stripe.com, priority-support-in@stripe.com",
      "emailVerificationStatus": "valid_mx",
      "contactFormUrl": "https://stripe.com/contact/sales",
      "contactFormKind": "sales",
      "bestPhone": "+18889262289",
      "phones": ["+18889262289"],
      "keyPerson": "John Collison",
      "keyPersonTitle": "Founder",
      "socialLinksSummary": "linkedin, x, github, youtube, instagram, facebook, crunchbase",
      "dns": {
        "hasMx": true,
        "mxHosts": ["aspmx.l.google.com", "alt1.aspmx.l.google.com"],
        "hasSpf": true,
        "emailProvider": "Google Workspace",
        "isDisposable": false
      },
      "briefSource": "llms.txt",
      "llmsTxtUrl": "https://stripe.com/llms.txt",
      "pagesCrawled": [
        "https://stripe.com/",
        "https://stripe.com/contact/sales",
        "https://stripe.com/legal/ssa",
        "https://stripe.com/llms.txt"
      ],
      "htmlInspected": true,
      "scanConfidence": "full"
    }
  ]
}
```

Use n8n's **Split Out** node on `items` to process one enriched domain per workflow item.

### Example 2: Convert URL to Markdown (`https://example.com`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Operation** | `Convert URL to Markdown` |
| **URL** | `https://example.com` |

Sample JSON output (from a live `GET /markdown?url=https://example.com` response):

```json
{
  "url": "https://example.com",
  "statusCode": 200,
  "title": "Example Domain",
  "markdown": "This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.",
  "wordCount": 25,
  "latencyMs": 26
}
```

## Error Handling

- `401` / `403`: Checks that your RapidAPI key is valid and actively subscribed to Website Contacts & Pricing (SiteBrief).
- `429`: Indicates RapidAPI rate limit or monthly quota exhaustion.
- Enable **Continue On Fail** in node settings to emit `{ "error": "..." }` instead of stopping the workflow.

## AI Agent Support

`usableAsTool: true` is enabled so n8n AI Agent nodes can enrich prospect domains and convert public web pages to Markdown natively.

## Compatibility

- n8n Nodes API Version: `1` (`strict: true`)
- Node Name: `siteBrief` (`Website Contacts & Pricing (SiteBrief)`)
- Credential Name: `siteBriefApi` (`Website Contacts & Pricing (SiteBrief) API`)
- Source Repository: [yun87457-web/website-contacts-pricing-mcp](https://github.com/yun87457-web/website-contacts-pricing-mcp)

## License

MIT
