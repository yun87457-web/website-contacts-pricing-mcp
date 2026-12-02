"use strict";

class SiteBriefApi {
  constructor() {
    this.name = "siteBriefApi";
    this.displayName = "SiteBrief RapidAPI";
    this.documentationUrl = "https://github.com/yun87457-web/website-contacts-pricing-mcp";
    this.properties = [
      {
        displayName: "RapidAPI Key",
        name: "apiKey",
        type: "string",
        typeOptions: { password: true },
        default: "",
        required: true,
      },
    ];
    this.authenticate = {
      type: "generic",
      properties: {
        headers: {
          "x-rapidapi-key": "={$credentials.apiKey}",
        },
      },
    };
  }
}

module.exports = { SiteBriefApi };
