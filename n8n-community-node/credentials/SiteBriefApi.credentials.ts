import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

const RAPIDAPI_HOST = 'website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com';

export class SiteBriefApi implements ICredentialType {
	name = 'siteBriefApi';

	displayName = 'Website Contacts & Pricing (SiteBrief) API';

	icon: Icon = { light: 'file:sitebrief.svg', dark: 'file:sitebrief.dark.svg' };

	documentationUrl =
		'https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api';

	properties: INodeProperties[] = [
		{
			displayName: 'RapidAPI Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your RapidAPI key subscribed to Website Contacts & Pricing (SiteBrief). The free plan includes monthly trial calls.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-rapidapi-key': '={{$credentials.apiKey}}',
				'x-rapidapi-host': RAPIDAPI_HOST,
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: `https://${RAPIDAPI_HOST}`,
			url: '/enrich',
			method: 'GET',
			qs: {
				domain: 'stripe.com',
				includePricing: false,
				includeLlmsTxt: false,
				includeMarkdown: false,
				includePeople: false,
			},
		},
	};
}
