import { describe, expect, it } from 'vitest';
import { describePickMore, describePickMoreOnPage, type PickMoreReport, type ScreenReadForPicking } from './pickMoreAnswer';
import type { PickedProspect } from './pickedProspect';

const surbitonPart: ScreenReadForPicking = { territoryName: 'Surbiton', screenedThisTurn: 44, companiesDone: 88, companyCount: 424, isFinished: false, secondsUntilMoreCalls: 0 };
const firm: PickedProspect = {
	companyNumber: '01234567',
	name: 'FIRM LTD',
	registeredAddress: '1 High Street, Surbiton',
	ground: { outcode: 'KT6', territoryName: 'Surbiton' },
	cash: 250_000,
	averageEmployees: 22,
	accountsMadeUpTo: null,
	pickedAt: '2026-12-03T09:00:00Z',
	email: '',
	emailSourceUrl: '',
	emailSearchedAt: null,
	clientId: null,
	isReadyToApproach: false,
	findingCount: 0
};

function reportOf(changes: Partial<PickMoreReport>): PickMoreReport {
	return { screenRead: null, newlyPickedCount: 0, newlyPicked: [], isCompaniesHouseConfigured: true, ...changes };
}

describe('describePickMore', () => {
	it('lists the new firms and says to carry on the screen while it waits', () => {
		const answer = describePickMore(reportOf({ screenRead: surbitonPart, newlyPickedCount: 1, newlyPicked: [firm] }));
		expect(answer).toContain('1 new firm picked. Read 44 more companies of the cash screen of Surbiton: 88 of 424 so far.');
		expect(answer).toContain('FIRM LTD (01234567)');
		expect(answer).toContain('Call pick_more_prospects again to read more of the screen and pick from it.');
		expect(answer).toContain('needingEmail true');
	});

	it('says how long Companies House makes it wait', () => {
		const answer = describePickMore(reportOf({ screenRead: { ...surbitonPart, secondsUntilMoreCalls: 120 } }));
		expect(answer).toContain('again after 120 seconds');
		expect(answer).not.toContain('needingEmail');
	});

	it('says to start a screen when none waits', () => {
		const answer = describePickMore(reportOf({}));
		expect(answer).toContain('0 new firms picked.');
		expect(answer).toContain('start_cash_screen');
	});

	it('says to start a screen once the waiting one is finished', () => {
		const answer = describePickMore(reportOf({ screenRead: { ...surbitonPart, isFinished: true, companiesDone: 424 } }));
		expect(answer).toContain('Read the last of the cash screen of Surbiton: all 424 companies are read.');
		expect(answer).toContain('start_cash_screen');
	});
});

describe('describePickMoreOnPage', () => {
	it('says nothing more was read when no screen waits', () => {
		expect(describePickMoreOnPage(reportOf({ newlyPickedCount: 2 }))).toBe('2 new firms picked. No cash screen is waiting, so no more accounts were read: start one on a territory to find more firms.');
	});

	it('says Companies House is not configured', () => {
		expect(describePickMoreOnPage(reportOf({ isCompaniesHouseConfigured: false }))).toContain('Companies House is not configured');
	});
});
