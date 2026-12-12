import { describe, expect, it } from 'vitest';
import { notVatRegistered } from '$lib/data/vat/vatSetup';
import { validateLeadQuoteLine } from './validateLeadQuoteLine';
import { quoteLinePriceRefusals } from './validateQuoteLinePrice';

const registered = { isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'standard' as const };
const incomeAccountId = '22222222-2222-4222-8222-222222222222';
const support = { name: 'Support', feeBasis: 'quarterly', quantity: 3, unitPrice: 650, discountPercent: 10, incomeAccountId };

describe('a priced quote line', () => {
	it('works its fee out from the quantity, the unit price and the discount, and takes the VAT default', () => {
		expect(validateLeadQuoteLine(support, 1, registered)).toEqual({
			name: 'Support', delivers: '', timing: '', feeBasis: 'quarterly', feeAmount: 1755, feeNote: '',
			price: { quantity: 3, unitPrice: 650, discountPercent: 10, incomeAccountId, costCentreId: null },
			vatRate: 'standard', vatPercent: 20
		});
	});

	it('refuses a quantity of nothing, a price in part pence, a discount over the whole, and an id that is not one', () => {
		expect(validateLeadQuoteLine({ ...support, quantity: 0 }, 2, registered)).toBe(`Line 2: ${quoteLinePriceRefusals.quantity}`);
		expect(validateLeadQuoteLine({ ...support, unitPrice: 1.234 }, 2, registered)).toBe(`Line 2: ${quoteLinePriceRefusals.unitPrice}`);
		expect(validateLeadQuoteLine({ ...support, discountPercent: 101 }, 2, registered)).toBe(`Line 2: ${quoteLinePriceRefusals.discountPercent}`);
		expect(validateLeadQuoteLine({ ...support, incomeAccountId: 'sales' }, 2, registered)).toContain('incomeAccountId');
	});

	it('charges no VAT for an organisation not registered, and refuses a rate given for one', () => {
		expect(validateLeadQuoteLine(support, 1, notVatRegistered)).toMatchObject({ vatRate: 'none', vatPercent: 0 });
		expect(validateLeadQuoteLine({ ...support, vatRate: 'standard' }, 1, notVatRegistered)).toContain('not VAT registered');
	});
});
