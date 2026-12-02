# n8n-nodes-sitebrief-enrichment

Official n8n community node for **SiteBrief** — Website Contacts, Socials, SaaS `/pricing`, DNS `MX`/`SPF` & `/llms.txt` Enrichment API.

## Installation

In n8n, open **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-sitebrief-enrichment
```

## Credentials

1. Subscribe to the free Basic plan on RapidAPI (`website-contacts-socials-pricing-llm-brief-api`, 500 req/mo).
2. In n8n, create a **SiteBrief RapidAPI** credential and paste your `x-rapidapi-key`.

## Operations

- **Enrich Domains (`POST /enrich`)**: Batch extract verified role emails, phone numbers, social profiles, SaaS pricing tiers, DNS mail provider, and `/llms.txt` Markdown briefs.

## Links

- GitHub & Ready-to-Import n8n Template: https://github.com/yun87457-web/website-contacts-pricing-mcp
