import { describe, expect, it } from 'vitest';
import { readServiceCost } from './serviceCostInput';
import { serviceCostRefusals } from './serviceCostRules';

const payer = '00000000-0000-0000-0000-0000000000a2';
const given = { service: 'twilio', payerOrganisationId: payer, billedOn: '2026-11-03', amount: '40.10', source: 'typed', billReference: 'TW-1' };

describe('a service bill as it is given', () => {
	it('is kept exactly as given when every value fits its column', () => {
		expect(readServiceCost(given)).toEqual({ ...given, service: 'twilio', amount: 40.1 });
	});

	it.each([
		['a service not on the register', { service: 'netflix' }, serviceCostRefusals.serviceNotKnown],
		['a source no reading comes from', { source: 'guessed' }, serviceCostRefusals.sourceNotKnown],
		['an amount of nothing', { amount: '0' }, serviceCostRefusals.amountNothing],
		['a reference longer than its column', { billReference: 'R'.repeat(101) }, serviceCostRefusals.referenceTooLong]
	])('refuses %s, naming the field', (_, change, refusal) => {
		expect(readServiceCost({ ...given, ...change })).toBe(refusal);
	});

	it('refuses an amount with more pence than the column holds, never rounding it', () => {
		expect(readServiceCost({ ...given, amount: '40.105' })).toContain('amount is an amount in pounds');
	});

	it('refuses a payer that is not an id and a date that is not one', () => {
		expect(readServiceCost({ ...given, payerOrganisationId: 'Jewel' })).toContain('payerOrganisationId');
		expect(readServiceCost({ ...given, billedOn: '3 Nov' })).toContain('billedOn');
	});
});
