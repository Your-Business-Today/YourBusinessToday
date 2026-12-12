import { describe, expect, it } from 'vitest';
import { extractText, getDocumentProxy } from 'unpdf';
import type { LeadQuote } from '$lib/data/leadQuoteRules';
import { drawQuotePdf } from './drawQuotePdf';

const seller = { name: 'Harbour Lane Consulting Ltd', address: '4 Quay Street', email: '', facts: [{ label: 'VAT number', value: 'GB123456789' }] };
const price = { quantity: 2, unitPrice: 300, discountPercent: 10, incomeAccountId: null, costCentreId: null };
const quote: LeadQuote = {
	id: 'quote-2', version: 2, title: 'Portal set-up and support', preparedOn: '2026-12-01', validUntil: null, filedAt: '2026-12-01T10:00:00Z',
	introduction: 'Set up, then kept running.', terms: 'Thirty days to pay.',
	lines: [{ name: 'Support', delivers: 'Help by email', timing: '', feeBasis: 'monthly', feeAmount: 540, feeNote: '', price, vatRate: 'standard', vatPercent: 20 }]
};

describe('a quote drawn as a PDF', () => {
	it("is in the seller's name, with its lines, their VAT, its totals and its terms", async () => {
		const bytes = await drawQuotePdf({ seller, companyName: 'Elm Row Property Care', quote, versions: [] }, quote);
		const { text } = await extractText(await getDocumentProxy(bytes), { mergePages: true });
		for (const shown of ['Harbour Lane Consulting Ltd', 'GB123456789', 'Elm Row Property Care', 'Version 2', '£540.00 a month', 'VAT at 20%', '£648.00 in all', 'Thirty days to pay.'])
			expect(text).toContain(shown);
	});
});
