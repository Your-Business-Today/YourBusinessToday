import { feeBases, leadQuoteLimits as limits } from '$lib/data/leadQuoteRules';
import { everyLineVatRate } from '$lib/data/vat/lineVatRates';
import { objectSchema, textField } from '../actionTypes';

const lineSchema = objectSchema(
	{
		name: textField(`The stage or service, such as "Build stage 1: Calling list", at most ${limits.longestLineName} characters`),
		delivers: textField(`What they get from it, at most ${limits.longestDelivers} characters`),
		timing: textField(`When, such as "Live 2 to 4 weeks after the order", at most ${limits.longestTiming} characters`),
		feeBasis: { type: 'string', enum: [...feeBases], description: 'fixed (once), monthly, quarterly, yearly, or daily (a day rate)' },
		quantity: { type: 'number', description: `How many, more than 0 and at most ${limits.largestQuantity}, such as 3; give it with unitPrice to price the line` },
		unitPrice: { type: 'number', description: 'The price of one in pounds before VAT, such as 650' },
		discountPercent: { type: 'number', description: `A discount off the line, 0 to ${limits.largestDiscountPercent}; leave it out for none` },
		incomeAccountId: textField('The income account an invoice raised from the line posts to, as read_chart_of_accounts gives its id'),
		costCentreId: textField('The cost centre, as list_cost_centres gives its id; leave it out for none'),
		vatRate: { type: 'string', enum: [...everyLineVatRate], description: "The VAT rate; leave it out for the organisation's default" },
		feeAmount: { type: 'number', description: 'For a line without a quantity and unitPrice: the fee in pounds, such as 2500; leave it out when it is not priced yet' },
		feeNote: textField(`A note on the fee, such as "Priced before it starts"; needed when there is no amount; at most ${limits.longestFeeNote} characters`)
	},
	['name', 'feeBasis']
);

export const leadQuoteFields = {
	clientId: textField('The company on the register, as list_quotes gives its id'),
	title: textField(`The quote's title, at most ${limits.longestTitle} characters`),
	preparedOn: textField('The day it was prepared, as YYYY-MM-DD'),
	validUntil: textField('The last day it stands, as YYYY-MM-DD; leave it out when it has none'),
	introduction: textField(`A short introduction, at most ${limits.longestIntroduction} characters`),
	terms: textField(`The terms, at most ${limits.longestTerms} characters`),
	lines: { type: 'array', items: lineSchema, description: `The stages and services in order, 1 to ${limits.mostLines}` }
};

export const leadQuoteVersionField = { type: 'integer', description: 'A version number to read; leave it out for the latest' };

export const quoteOrganisationField = textField('The organisation whose register holds the company, as list_organisations gives its id');
