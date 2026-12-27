import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

const RAPIDAPI_HOST = 'website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com';
const BASE_URL = `https://${RAPIDAPI_HOST}`;

function parseList(value: unknown): string[] {
	if (typeof value !== 'string') return [];
	return value
		.split(',')
		.map((item) => item.trim())
		.filter((item) => item.length > 0);
}

function formatErrorMessage(error: unknown): string {
	const err = error as { httpCode?: number | string; message?: string };
	const code = Number(err?.httpCode);
	if (code === 401 || code === 403) {
		return 'Authentication failed. Check your RapidAPI key and active subscription to Website Contacts & Pricing (SiteBrief).';
	}
	if (code === 429) {
		return 'Rate limit or monthly quota reached on RapidAPI. Wait briefly or upgrade your plan.';
	}
	return err?.message || 'Website Contacts & Pricing (SiteBrief) request failed';
}

export class SiteBrief implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Website Contacts & Pricing (SiteBrief)',
		name: 'siteBrief',
		icon: { light: 'file:sitebrief.svg', dark: 'file:sitebrief.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Extract website emails, phones, socials, live SaaS pricing, /llms.txt briefs, and clean URL Markdown',
		defaults: {
			name: 'Website Contacts & Pricing (SiteBrief)',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'siteBriefApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Convert URL to Markdown',
						value: 'markdown',
						action: 'Convert public url to markdown',
						description: 'Fetch a public web page and return clean LLM-ready Markdown',
					},
					{
						name: 'Enrich Domains',
						value: 'enrich',
						action: 'Enrich company domains',
						description:
							'Batch extract contacts, socials, pricing tiers, DNS, and /llms.txt for up to 10 domains',
					},
				],
				default: 'enrich',
			},
			{
				displayName: 'Domains',
				name: 'domains',
				type: 'string',
				default: 'stripe.com, linear.app',
				required: true,
				description: 'Comma-separated company domains or work emails (up to 10)',
				displayOptions: {
					show: {
						operation: ['enrich'],
					},
				},
			},
			{
				displayName: 'URL',
				name: 'url',
				type: 'string',
				default: 'https://stripe.com/pricing',
				required: true,
				description: 'Public HTTP or HTTPS URL to convert into Markdown',
				displayOptions: {
					show: {
						operation: ['markdown'],
					},
				},
			},
			{
				displayName: 'Additional Fields',
				name: 'enrichOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['enrich'],
					},
				},
				options: [
					{
						displayName: 'Dedupe by Final Domain',
						name: 'dedupeByFinalDomain',
						type: 'boolean',
						default: false,
						description: 'Whether to deduplicate domains that redirect to the same canonical host',
					},
					{
						displayName: 'Default Phone Country',
						name: 'defaultPhoneCountry',
						type: 'string',
						default: '',
						description: 'Optional ISO-2 default country code for phone parsing (for example, US)',
					},
					{
						displayName: 'Include /llms.txt',
						name: 'includeLlmsTxt',
						type: 'boolean',
						default: true,
						description: 'Whether to fetch /llms.txt if published on the domain',
					},
					{
						displayName: 'Include DNS',
						name: 'includeDns',
						type: 'boolean',
						default: true,
						description: 'Whether to inspect DNS MX, SPF, and TXT records',
					},
					{
						displayName: 'Include Markdown',
						name: 'includeMarkdown',
						type: 'boolean',
						default: true,
						description: 'Whether to return a clean Markdown summary brief',
					},
					{
						displayName: 'Include People',
						name: 'includePeople',
						type: 'boolean',
						default: true,
						description: 'Whether to extract key leadership and team members',
					},
					{
						displayName: 'Include Pricing',
						name: 'includePricing',
						type: 'boolean',
						default: true,
						description: 'Whether to extract live SaaS pricing tiers from pricing pages',
					},
					{
						displayName: 'Max Pages Per Domain',
						name: 'maxPagesPerDomain',
						type: 'number',
						default: 6,
						typeOptions: { minValue: 1, maxValue: 12 },
						description: 'Maximum internal pages to inspect per domain',
					},
				],
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const operation = this.getNodeParameter('operation', i) as string;
				let requestOptions: IHttpRequestOptions;

				if (operation === 'markdown') {
					const url = (this.getNodeParameter('url', i) as string).trim();
					requestOptions = {
						method: 'GET',
						url: `${BASE_URL}/markdown`,
						qs: { url },
						headers: { 'x-rapidapi-host': RAPIDAPI_HOST },
						json: true,
					};
				} else if (operation === 'enrich') {
					const opts = this.getNodeParameter('enrichOptions', i, {}) as IDataObject;
					const body: IDataObject = {
						domains: parseList(this.getNodeParameter('domains', i) as string),
						includePricing: opts.includePricing ?? true,
						includeLlmsTxt: opts.includeLlmsTxt ?? true,
						includeMarkdown: opts.includeMarkdown ?? true,
						includeDns: opts.includeDns ?? true,
						includePeople: opts.includePeople ?? true,
						maxPagesPerDomain: Number(opts.maxPagesPerDomain ?? 6),
						dedupeByFinalDomain: opts.dedupeByFinalDomain ?? false,
					};
					const defaultPhoneCountry =
						typeof opts.defaultPhoneCountry === 'string' ? opts.defaultPhoneCountry.trim() : '';
					if (defaultPhoneCountry.length > 0) {
						body.defaultPhoneCountry = defaultPhoneCountry;
					}
					requestOptions = {
						method: 'POST',
						url: `${BASE_URL}/enrich`,
						body,
						headers: {
							'x-rapidapi-host': RAPIDAPI_HOST,
							'Content-Type': 'application/json',
						},
						json: true,
					};
				} else {
					throw new NodeOperationError(this.getNode(), `Unsupported operation: ${operation}`, {
						itemIndex: i,
					});
				}

				const response = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'siteBriefApi',
					requestOptions,
				)) as IDataObject | IDataObject[];

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(response),
					{ itemData: { item: i } },
				);
				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: formatErrorMessage(error) },
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), formatErrorMessage(error), {
					itemIndex: i,
				});
			}
		}

		return [returnData];
	}
}
