import { describe, expect, it } from 'vitest';
import { isTradeNotApproached, softwareHouseTrades, tradesNotApproached } from './tradesNotApproached';

const dentalPractice = '86230';
const lettingAgent = '68100';
const securityHardware = '80200';
const itConsultancy = '62020';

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

	it('take in a software house, a firm whose every code is software', () => {
		expect(isTradeNotApproached([softwareHouseTrades.businessSoftwareDevelopment])).toBe(true);
		expect(isTradeNotApproached([softwareHouseTrades.businessSoftwareDevelopment, softwareHouseTrades.otherSoftwarePublishing])).toBe(true);
	});

	it('leave a firm whose software sits beside another trade, and IT consultancies, to be picked', () => {
		expect(isTradeNotApproached([securityHardware, softwareHouseTrades.businessSoftwareDevelopment])).toBe(false);
		expect(isTradeNotApproached([itConsultancy])).toBe(false);
	});
});
