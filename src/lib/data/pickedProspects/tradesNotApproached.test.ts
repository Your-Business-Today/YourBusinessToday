import { describe, expect, it } from 'vitest';
import { isTradeNotApproached, tradesNotApproached } from './tradesNotApproached';

const dentalPractice = '86230';
const lettingAgent = '68100';

describe('the trades YBT never picks', () => {
	it('take in care homes, hospitals and GP surgeries', () => {
		expect(isTradeNotApproached([tradesNotApproached.residentialCareForTheElderlyAndDisabled])).toBe(true);
		expect(isTradeNotApproached([tradesNotApproached.hospitals])).toBe(true);
		expect(isTradeNotApproached([tradesNotApproached.generalPractice])).toBe(true);
	});

	it('take in a firm when any one of its codes is such a trade', () => {
		expect(isTradeNotApproached([lettingAgent, tradesNotApproached.otherResidentialCare])).toBe(true);
	});

	it('leave dental practices and other trades to be picked', () => {
		expect(isTradeNotApproached([dentalPractice])).toBe(false);
		expect(isTradeNotApproached([lettingAgent])).toBe(false);
		expect(isTradeNotApproached([])).toBe(false);
	});
});
