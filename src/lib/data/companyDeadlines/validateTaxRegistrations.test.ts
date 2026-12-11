import { describe, expect, it } from 'vitest';
import { validateTaxRegistrations } from './validateTaxRegistrations';

describe('the tax registrations an organisation sets', () => {
	it('takes the choices it knows, with a ticked box or a true', () => {
		expect(validateTaxRegistrations({ vatPeriods: 'quarters_ending_march', payePayments: 'monthly', isCisContractor: 'on' })).toEqual({
			vatPeriods: 'quarters_ending_march',
			payePayments: 'monthly',
			isCisContractor: true
		});
		expect(validateTaxRegistrations({ vatPeriods: 'none', payePayments: 'none', isCisContractor: true })).toMatchObject({ isCisContractor: true });
	});

	it('reads a box left unticked as not a contractor', () => {
		expect(validateTaxRegistrations({ vatPeriods: 'none', payePayments: 'none' })).toMatchObject({ isCisContractor: false });
	});

	it('refuses a choice it does not know, naming the field', () => {
		expect(validateTaxRegistrations({ vatPeriods: 'annual', payePayments: 'none' })).toContain('vatPeriods must be one of');
		expect(validateTaxRegistrations({ vatPeriods: 'none', payePayments: 'weekly' })).toContain('payePayments must be one of');
		expect(validateTaxRegistrations({ vatPeriods: 'none', payePayments: 'none', isCisContractor: 'maybe' })).toBe('isCisContractor must be true or false.');
	});
});
