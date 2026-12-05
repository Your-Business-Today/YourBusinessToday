import { describe, expect, it } from 'vitest';
import { validateInvoiceShares } from './invoicePaymentsMatchRules';

const first = '00000000-0000-4000-8000-0000000d0001';
const second = '00000000-0000-4000-8000-0000000d0002';

describe("each invoice's share of a line that paid several", () => {
	it('is taken as given when the shares add up to the line to the penny', () => {
		expect(validateInvoiceShares([{ invoiceId: first, amount: 150 }, { invoiceId: second, amount: 1500 }], 1650)).toEqual([
			{ invoiceId: first, amount: 150 },
			{ invoiceId: second, amount: 1500 }
		]);
	});

	it('is refused for one invoice, which invoicePayment matches', () => {
		expect(validateInvoiceShares([{ invoiceId: first, amount: 1650 }], 1650)).toMatch(/for one invoice give invoicePayment/);
	});

	it('is refused when an invoice is named twice', () => {
		expect(validateInvoiceShares([{ invoiceId: first, amount: 150 }, { invoiceId: first, amount: 1500 }], 1650)).toMatch(/named once/);
	});

	it('is refused, never rounded, when a share has more than pence', () => {
		expect(validateInvoiceShares([{ invoiceId: first, amount: 150.005 }, { invoiceId: second, amount: 1500 }], 1650)).toMatch(/amount/);
	});
});
