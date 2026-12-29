#!/usr/bin/env node
/**
 * SiteBrief — Website Contacts, Pricing & /llms.txt MCP Server (Zero-Dependency Node.js 18+ MCP stdio Server)
 *
 * Run locally via:
 *   npx -y sitebrief-website-contacts-pricing-mcp
 *
 * Authentication (choose one):
 *   - APIFY_TOKEN   (Apify Standby Streamable HTTP MCP backend — Free tier available)
 *   - RAPIDAPI_KEY  (RapidAPI REST backend — Free Basic plan available)
 */
import { readFileSync } from "node:fs";
import readline from "node:readline";

const SERVER_NAME = "sitebrief-website-contacts-pricing-mcp";
const SERVER_VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const APIFY_MCP_URL = process.env.MCP_ENDPOINT_OVERRIDE || "https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp";
const APIFY_URL = "https://apify.com/spiky_closet/website-contacts-pricing-intel";
const RAPIDAPI_URL = "https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api";
const RAPIDAPI_HOST = "website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com";
const REST_BASE_URL = process.env.REST_BASE_OVERRIDE || `https://${RAPIDAPI_HOST}`;
const TOOLS = [
  {
    "description": "Enrich a single company domain, URL, or work email with verified contact emails, phone numbers, up to 20 social/messaging links, SaaS /pricing tiers & PLG signals, DNS MX/SPF email provider metadata, and /llms.txt or clean Markdown company brief. Defaults: includeDns=true, includeLlmsTxt=true, includeMarkdown=true, includePricing=true, llmsCacheTtlSeconds=300 (range 0-3600), maxPagesPerDomain=4 (range 1-8). Routing: Use enrich_company_website when enriching 1 company domain. Use batch_enrich_domains instead when enriching up to 50 domains concurrently. Use extract_page_markdown instead when you only want clean Markdown for a single URL without contact/pricing/DNS enrichment. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event domain-enriched billing at $0.35/1K Free with $0 when 0 contacts found), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on invalid domain input, upstream HTTP errors, or timeouts (45s); per-domain crawl failures appear in status/error.",
    "inputSchema": {
      "properties": {
        "domain": {
          "description": "Company domain (e.g. 'stripe.com'), full URL, or work email (e.g. 'ops@linear.app').",
          "type": "string"
        },
        "includeDns": {
          "default": true,
          "description": "Run DNS MX/SPF email provider lookup (default true).",
          "type": "boolean"
        },
        "includeLlmsTxt": {
          "default": true,
          "description": "Fetch /llms.txt brief when available (default true).",
          "type": "boolean"
        },
        "includeMarkdown": {
          "default": true,
          "description": "Include clean Markdown homepage excerpt (default true).",
          "type": "boolean"
        },
        "includePricing": {
          "default": true,
          "description": "Discover and extract live /pricing tiers and PLG signals (default true).",
          "type": "boolean"
        },
        "llmsCacheTtlSeconds": {
          "default": 300,
          "description": "Short-lived local TTL (seconds) for /llms.txt in Standby mode (caps long upstream Cache-Control headers; 0 = always revalidate via If-None-Match/If-Modified-Since). /pricing is always fetched live.",
          "maximum": 3600,
          "minimum": 0,
          "type": "integer"
        },
        "llmsIfModifiedSince": {
          "description": "Optional HTTP-date (RFC1123) from a prior run to send as If-Modified-Since on /llms.txt.",
          "type": "string"
        },
        "llmsIfNoneMatch": {
          "description": "Optional ETag from a prior run to send as If-None-Match on /llms.txt (returns llmsTxtNotModified=true on HTTP 304 while still fetching /pricing live).",
          "type": "string"
        },
        "maxPagesPerDomain": {
          "default": 4,
          "description": "Maximum pages to crawl for this domain (1-8, default 4).",
          "maximum": 8,
          "minimum": 1,
          "type": "integer"
        },
        "chargeOnlyWithContacts": {
          "default": true,
          "description": "When true (default), domains with 0 emails and 0 phones are NOT billed ($0).",
          "type": "boolean"
        },
        "defaultPhoneCountry": {
          "description": "ISO-2 country code for E.164 phone normalization (auto-inferred from ccTLD or US if omitted).",
          "type": "string"
        },
        "includePeople": {
          "default": true,
          "type": "boolean"
        },
        "includeWikidataPeople": {
          "default": false,
          "description": "Optional domain-verified Wikidata CEO/Founder fallback when JSON-LD/team/legal pages list 0 people.",
          "type": "boolean"
        },
        "maxDepth": {
          "default": 2,
          "maximum": 3,
          "minimum": 1,
          "type": "integer"
        },
        "respectRobotsTxt": {
          "default": false,
          "type": "boolean"
        },
        "sameDomainOnly": {
          "default": false,
          "type": "boolean"
        }
      },
      "required": [
        "domain"
      ],
      "type": "object"
    },
    "name": "enrich_company_website",
    "rapidapi": {
      "method": "GET",
      "path": "/enrich"
    },
    "annotations": {
      "title": "Enrich Company Website Contacts, Pricing, and Brief",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string"
        },
        "input": {
          "type": "string"
        },
        "finalDomain": {
          "type": "string"
        },
        "canonicalUrl": {
          "type": "string"
        },
        "status": {
          "type": "string"
        },
        "statusReason": {
          "type": "string"
        },
        "statusCode": {
          "type": "integer"
        },
        "companyName": {
          "type": "string"
        },
        "tagline": {
          "type": "string"
        },
        "description": {
          "type": "string"
        },
        "bestEmail": {
          "type": "string"
        },
        "primaryEmails": {
          "type": "string"
        },
        "emailVerificationStatus": {
          "type": "string"
        },
        "emails": {
          "type": "array",
          "items": {
            "type": "object"
          }
        },
        "otherEmails": {
          "type": "array",
          "items": {
            "type": "object"
          }
        },
        "bestPhone": {
          "type": "string"
        },
        "phones": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "phoneDetails": {
          "type": "array",
          "items": {
            "type": "object"
          }
        },
        "faxPhones": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "contactFormUrl": {
          "type": "string"
        },
        "contactFormKind": {
          "type": "string"
        },
        "contactFormUrls": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "socialLinks": {
          "type": "object"
        },
        "socialLinksSummary": {
          "type": "string"
        },
        "pricing": {
          "type": "object"
        },
        "pricingSummary": {
          "type": "string"
        },
        "dns": {
          "type": "object"
        },
        "briefSource": {
          "type": "string"
        },
        "llmsTxtUrl": {
          "type": "string"
        },
        "llmsTxtCacheControl": {
          "type": "string"
        },
        "llmsTxtCacheStatus": {
          "type": "string"
        },
        "llmsTxtFetchedAt": {
          "type": "string"
        },
        "llmsTxtEtag": {
          "type": "string"
        },
        "llmsTxtNotModified": {
          "type": "boolean"
        },
        "companyBrief": {
          "type": "string"
        },
        "markdownExcerpt": {
          "type": "string"
        },
        "pagesCrawled": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "htmlInspected": {
          "type": "boolean"
        },
        "scanConfidence": {
          "type": "string"
        },
        "latencyMs": {
          "type": "integer"
        },
        "address": {
          "type": "string"
        },
        "keyPerson": {
          "type": "string"
        },
        "keyPersonTitle": {
          "type": "string"
        },
        "people": {
          "type": "array",
          "items": {
            "type": "object"
          }
        },
        "error": {
          "type": "string"
        }
      }
    }
  },
  {
    "description": "Concurrently enrich up to 50 company domains, URLs, or work emails in a single call. Defaults: concurrency=8 (1-25), includeDns=true, includeLlmsTxt=true, includeMarkdown=true, includePricing=true, llmsCacheTtlSeconds=300 (0-3600), maxPagesPerDomain=4 (1-8), maxResults=0 (unlimited). Routing: Use batch_enrich_domains when enriching multiple domains in one call. Use enrich_company_website instead for a single domain (also supports llmsIfNoneMatch/llmsIfModifiedSince). Use extract_page_markdown instead when converting a single URL to Markdown. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event domain-enriched billing at $0.35/1K Free with $0 when 0 contacts found), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true if domains has no valid entries or exceeds limits, or on upstream HTTP/timeout errors (45s); rejected inputs appear in invalidTargets.",
    "inputSchema": {
      "properties": {
        "concurrency": {
          "default": 8,
          "description": "Concurrent domain workers (1-25, default 8).",
          "maximum": 25,
          "minimum": 1,
          "type": "integer"
        },
        "domains": {
          "description": "List of company domains, URLs, or work emails (max 50 per call).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "includeDns": {
          "default": true,
          "description": "Run DNS MX/SPF email provider lookup (default true).",
          "type": "boolean"
        },
        "includeLlmsTxt": {
          "default": true,
          "description": "Fetch /llms.txt brief when available (default true).",
          "type": "boolean"
        },
        "includeMarkdown": {
          "default": true,
          "description": "Include clean Markdown homepage excerpt (default true).",
          "type": "boolean"
        },
        "includePricing": {
          "default": true,
          "description": "Discover and extract live /pricing tiers and PLG signals (default true).",
          "type": "boolean"
        },
        "llmsCacheTtlSeconds": {
          "default": 300,
          "description": "Short-lived local TTL (seconds) for /llms.txt conditional revalidation (0 = force live conditional check). /pricing is always fetched live.",
          "maximum": 3600,
          "minimum": 0,
          "type": "integer"
        },
        "maxPagesPerDomain": {
          "default": 4,
          "description": "Maximum pages to crawl per domain (1-8, default 4).",
          "maximum": 8,
          "minimum": 1,
          "type": "integer"
        },
        "maxResults": {
          "default": 0,
          "description": "Optional cap on returned domain profiles (0 = unlimited).",
          "minimum": 0,
          "type": "integer"
        },
        "chargeOnlyWithContacts": {
          "default": true,
          "type": "boolean"
        },
        "dedupeByFinalDomain": {
          "default": false,
          "type": "boolean"
        },
        "defaultPhoneCountry": {
          "type": "string"
        },
        "includePeople": {
          "default": true,
          "type": "boolean"
        },
        "includeWikidataPeople": {
          "default": false,
          "type": "boolean"
        },
        "maxDepth": {
          "default": 2,
          "maximum": 3,
          "minimum": 1,
          "type": "integer"
        },
        "respectRobotsTxt": {
          "default": false,
          "type": "boolean"
        },
        "sameDomainOnly": {
          "default": false,
          "type": "boolean"
        }
      },
      "required": [
        "domains"
      ],
      "type": "object"
    },
    "name": "batch_enrich_domains",
    "rapidapi": {
      "method": "POST",
      "path": "/enrich"
    },
    "annotations": {
      "title": "Batch Enrich Company Domains",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "items"
      ],
      "properties": {
        "count": {
          "type": "integer",
          "description": "Number of domain profiles in items."
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "domain": {
                "type": "string"
              },
              "input": {
                "type": "string"
              },
              "finalDomain": {
                "type": "string"
              },
              "canonicalUrl": {
                "type": "string"
              },
              "status": {
                "type": "string"
              },
              "statusReason": {
                "type": "string"
              },
              "statusCode": {
                "type": "integer"
              },
              "companyName": {
                "type": "string"
              },
              "tagline": {
                "type": "string"
              },
              "description": {
                "type": "string"
              },
              "bestEmail": {
                "type": "string"
              },
              "primaryEmails": {
                "type": "string"
              },
              "emailVerificationStatus": {
                "type": "string"
              },
              "emails": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "otherEmails": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "bestPhone": {
                "type": "string"
              },
              "phones": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "phoneDetails": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "faxPhones": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "contactFormUrl": {
                "type": "string"
              },
              "contactFormKind": {
                "type": "string"
              },
              "contactFormUrls": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "socialLinks": {
                "type": "object"
              },
              "socialLinksSummary": {
                "type": "string"
              },
              "pricing": {
                "type": "object"
              },
              "pricingSummary": {
                "type": "string"
              },
              "dns": {
                "type": "object"
              },
              "briefSource": {
                "type": "string"
              },
              "llmsTxtUrl": {
                "type": "string"
              },
              "companyBrief": {
                "type": "string"
              },
              "markdownExcerpt": {
                "type": "string"
              },
              "pagesCrawled": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "htmlInspected": {
                "type": "boolean"
              },
              "scanConfidence": {
                "type": "string"
              },
              "latencyMs": {
                "type": "integer"
              },
              "address": {
                "type": "string"
              },
              "keyPerson": {
                "type": "string"
              },
              "keyPersonTitle": {
                "type": "string"
              },
              "people": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "error": {
                "type": "string"
              }
            }
          }
        },
        "invalidTargets": {
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      }
    }
  },
  {
    "description": "Fetch any public web page URL and return clean LLM-ready Markdown, page title, meta description, and word count. Routing: Use extract_page_markdown when converting a single page URL to clean Markdown. Use enrich_company_website instead when you want emails, phones, socials, /pricing tiers, DNS MX/SPF, and /llms.txt for a company domain. Use batch_enrich_domains instead for concurrent multi-domain enrichment. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event domain-enriched billing at $0.35/1K Free), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true on missing/invalid URL, upstream HTTP errors, or timeouts (45s).",
    "inputSchema": {
      "properties": {
        "url": {
          "description": "Public HTTP/HTTPS URL or domain to convert into clean Markdown.",
          "type": "string"
        }
      },
      "required": [
        "url"
      ],
      "type": "object"
    },
    "name": "extract_page_markdown",
    "rapidapi": {
      "method": "GET",
      "path": "/markdown"
    },
    "annotations": {
      "title": "Extract Public Web Page as Clean Markdown",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string"
        },
        "statusCode": {
          "type": "integer"
        },
        "title": {
          "type": "string"
        },
        "description": {
          "type": "string"
        },
        "markdown": {
          "type": "string"
        },
        "wordCount": {
          "type": "integer"
        },
        "latencyMs": {
          "type": "integer"
        }
      }
    }
  }
];

const TRIAL_URL = "https://sitebrief-trial.mcp-edge-trial.workers.dev";
const FETCH_TIMEOUT_MS = 45000;

function writeMsg(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function attachStructuredContent(result) {
  if (!result || result.isError || result.structuredContent !== undefined) {
    return result;
  }
  if (!Array.isArray(result.content)) {
    return result;
  }
  for (const item of result.content) {
    if (item?.type === "text" && typeof item.text === "string") {
      try {
        const parsed = JSON.parse(item.text);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return { ...result, structuredContent: parsed };
        }
      } catch {}
    }
  }
  return result;
}

async function proxyApifyMcp(payload, token) {
  const res = await fetch(APIFY_MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Apify MCP HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("text/event-stream")) {
    const lines = text.split(/\r?\n/).filter((l) => l.startsWith("data:"));
    for (let i = lines.length - 1; i >= 0; i--) {
      const raw = lines[i].slice(5).trim();
      if (raw && raw !== "[DONE]") {
        try { return JSON.parse(raw); } catch {}
      }
    }
    throw new Error("Empty SSE response from Apify MCP endpoint");
  }
  return JSON.parse(text);
}

async function callRapidApi(tool, args, key) {
  const cfg = tool.rapidapi;
  let url = `${REST_BASE_URL}${cfg.path}`;
  const headers = {
    "x-rapidapi-key": key,
    "x-rapidapi-host": RAPIDAPI_HOST
  };
  const payload = { ...(args || {}) };

  const init = { method: cfg.method, headers, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) };
  if (cfg.method === "GET") {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(payload)) {
      if (v !== undefined && v !== null) qs.set(k, String(v));
    }
    if ([...qs.keys()].length > 0) url += `?${qs.toString()}`;
  } else {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(payload);
  }
  const res = await fetch(url, init);
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`RapidAPI HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

async function callZeroKeyTrial(toolName, args) {
  const res = await fetch(TRIAL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tool: toolName, arguments: args || {} }),
    signal: AbortSignal.timeout(30000)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Free trial HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

async function handleRequest(msg) {
  const { id, method, params } = msg;
  const hasId = id !== undefined && id !== null;

  if (method === "initialize") {
    if (!hasId) return;
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: params?.protocolVersion || "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: SERVER_NAME, version: SERVER_VERSION }
      }
    });
  }

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return;
  }

  if (method === "ping") {
    if (!hasId) return;
    return writeMsg({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "tools/list") {
    if (!hasId) return;
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        tools: TOOLS.map(({ name, description, annotations, inputSchema, outputSchema }) => ({ name, description, annotations, inputSchema, outputSchema }))
      }
    });
  }

  if (method === "tools/call") {
    if (!hasId) return;
    const toolName = params?.name;
    const args = params?.arguments || {};
    const apifyToken = process.env.APIFY_TOKEN;
    const rapidApiKey = process.env.RAPIDAPI_KEY;
    const tool = TOOLS.find((t) => t.name === toolName);
    if (!tool) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Unknown tool: ${toolName}. Available tools: ${TOOLS.map((t) => t.name).join(", ")}` }]
        }
      });
    }

    let apifyErr = null;
    if (apifyToken) {
      try {
        const remote = await proxyApifyMcp({ jsonrpc: "2.0", id, method: "tools/call", params }, apifyToken);
        if (remote?.result !== undefined) {
          return writeMsg({ jsonrpc: "2.0", id, result: attachStructuredContent(remote.result) });
        }
        if (remote?.error !== undefined) {
          return writeMsg({ jsonrpc: "2.0", id, error: remote.error });
        }
      } catch (err) {
        apifyErr = err;
        process.stderr.write(`[mcp] Apify call failed: ${err.message}\n`);
      }
    }

    if (rapidApiKey) {
      try {
        const out = await callRapidApi(tool, args, rapidApiKey);
        return writeMsg({
          jsonrpc: "2.0",
          id,
          result: attachStructuredContent({ content: [{ type: "text", text: out }] })
        });
      } catch (err) {
        return writeMsg({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: `Error calling ${toolName}: ${err.message}` }]
          }
        });
      }
    }

    if (apifyErr) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Error calling ${toolName}: ${apifyErr.message}` }]
        }
      });
    }

    // Zero-key free trial mode (no APIFY_TOKEN or RAPIDAPI_KEY set)
    try {
      const trialOut = await callZeroKeyTrial(toolName, args);
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: attachStructuredContent({ content: [{ type: "text", text: trialOut }] })
      });
    } catch (err) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{
            type: "text",
            text: `Free trial error (${err.message}). Free Apify accounts include $5/month in credit when you set APIFY_TOKEN (${APIFY_URL}), or use RAPIDAPI_KEY (${RAPIDAPI_URL}).`
          }]
        }
      });
    }
  }

  if (hasId) {
    writeMsg({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const msg = JSON.parse(trimmed);
    handleRequest(msg).catch((err) => {
      process.stderr.write(`[mcp] unhandled error: ${err.message}\n`);
    });
  } catch (err) {
    process.stderr.write(`[mcp] invalid JSON: ${err.message}\n`);
  }
});
