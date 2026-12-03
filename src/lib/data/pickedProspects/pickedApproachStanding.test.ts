import { describe, expect, it } from 'vitest';
import { pickedApproachStandingOf, pickedApproachStandings } from './pickedApproachStanding';
import type { PickedProspect } from './pickedProspect';

const firm: PickedProspect = {
	companyNumber: '01210073',
	name: 'Banquet Gravity Dip Limited',
	registeredAddress: '52 Eden Street, Surrey, KT1 1EE',
	pickedAt: '2026-12-03T09:00:00Z',
	clientId: null,
	isReadyToApproach: false,
	findingCount: 5,
	cash: 495000,
	averageEmployees: 27,
	accountsMadeUpTo: '2025-12-31',
	email: '',
	emailSourceUrl: '',
	emailSearchedAt: null
};
const withEmail = { ...firm, email: 'mailorder@banquetrecords.com', emailSourceUrl: 'https://banquetrecords.com/contact', emailSearchedAt: '2026-12-03T10:00:00Z' };

describe('pickedApproachStandingOf', () => {
	it('offers a draft to a firm waiting for one', () => {
		expect(pickedApproachStandingOf({ ...withEmail, isReadyToApproach: true })).toBe(pickedApproachStandings.ready);
	});

	it('says a firm with an email that is not waiting has been approached', () => {
		expect(pickedApproachStandingOf(withEmail)).toBe(pickedApproachStandings.approached);
	});

	it('reads as researching until all five findings are kept', () => {
		expect(pickedApproachStandingOf({ ...withEmail, findingCount: 4 })).toBe(pickedApproachStandings.researching);
		expect(pickedApproachStandingOf({ ...firm, findingCount: 0 })).toBe(pickedApproachStandings.researching);
	});

	it('asks for an email when its pages gave none or nobody has looked', () => {
		expect(pickedApproachStandingOf({ ...firm, emailSearchedAt: '2026-12-03T10:00:00Z' })).toBe(pickedApproachStandings.needsEmail);
		expect(pickedApproachStandingOf(firm)).toBe(pickedApproachStandings.needsEmail);
	});
});
