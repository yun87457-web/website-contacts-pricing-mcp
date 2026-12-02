"use strict";

class SiteBrief {
  constructor() {
    this.description = {
      "displayName": "SiteBrief",
      "name": "siteBrief",
      "icon": "file:sitebrief.svg",
      "group": [
            "transform"
      ],
      "version": 1,
      "subtitle": "={{$parameter[\"operation\"]}}",
      "description": "Extract website emails, phones, socials, SaaS /pricing tiers, DNS MX/SPF & /llms.txt briefs",
      "defaults": {
            "name": "SiteBrief"
      },
      "inputs": [
            "main"
      ],
      "outputs": [
            "main"
      ],
      "credentials": [
            {
                  "name": "siteBriefApi",
                  "required": true
            }
      ],
      "requestDefaults": {
            "baseURL": "https://website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com",
            "headers": {
                  "x-rapidapi-host": "website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com",
                  "Content-Type": "application/json"
            }
      },
      "properties": [
            {
                  "displayName": "Operation",
                  "name": "operation",
                  "type": "options",
                  "noDataExpression": true,
                  "options": [
                        {
                              "name": "Enrich Domains",
                              "value": "enrich",
                              "action": "Enrich domains",
                              "description": "Batch enrich B2B company domains via POST /enrich"
                        }
                  ],
                  "default": "enrich"
            },
            {
                  "displayName": "Domains (Comma-Separated)",
                  "name": "domains",
                  "type": "string",
                  "default": "stripe.com, linear.app",
                  "required": true,
                  "description": "Comma-separated domains or work emails to enrich in one batch",
                  "displayOptions": {
                        "show": {
                              "operation": [
                                    "enrich"
                              ]
                        }
                  },
                  "routing": {
                        "request": {
                              "method": "POST",
                              "url": "/enrich"
                        },
                        "send": {
                              "type": "body",
                              "property": "domains",
                              "value": "={{ $value.split(',').map(s => s.trim()).filter(Boolean) }}"
                        }
                  }
            }
      ]
};
  }
}

module.exports = { SiteBrief };
