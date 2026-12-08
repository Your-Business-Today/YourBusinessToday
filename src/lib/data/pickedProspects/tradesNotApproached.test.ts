import { describe, expect, it } from 'vitest';
import { isInATradeNotApproached, tradesNotApproached } from './tradesNotApproached';

const dentalPractice = '86230';
const lettingAgent = '68100';

describe('the trades YBT never picks', () => {
	it('take in care homes, hospitals and GP surgeries', () => {
		expect(isInATradeNotApproached([tradesNotApproached.residentialCareForTheElderlyAndDisabled])).toBe(true);
		expect(isInATradeNotApproached([tradesNotApproached.hospitals])).toBe(true);
		expect(isInATradeNotApproached([tradesNotApproached.generalPractice])).toBe(true);
	});

	it('take in a firm when any one of its codes is such a trade', () => {
		expect(isInATradeNotApproached([lettingAgent, tradesNotApproached.otherResidentialCare])).toBe(true);
	});

	it('leave dental practices and other trades to be picked', () => {
		expect(isInATradeNotApproached([dentalPractice])).toBe(false);
		expect(isInATradeNotApproached([lettingAgent])).toBe(false);
		expect(isInATradeNotApproached([])).toBe(false);
	});
});
