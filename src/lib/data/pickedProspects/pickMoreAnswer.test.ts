import { describe, expect, it } from 'vitest';
import { describePickMoreOnPage, type PickMoreReport, type ScreenReadForPicking } from './pickMoreAnswer';

const surbitonPart: ScreenReadForPicking = { territoryName: 'Surbiton', screenedThisTurn: 44, companiesDone: 88, companyCount: 424, isFinished: false, secondsUntilMoreCalls: 0 };
function reportOf(changes: Partial<PickMoreReport>): PickMoreReport {
	return { screenRead: null, newlyPickedCount: 0, isCompaniesHouseConfigured: true, ...changes };
}

describe('describePickMoreOnPage', () => {
	it('says how far the screen got beside the new firms', () => {
		expect(describePickMoreOnPage(reportOf({ screenRead: surbitonPart, newlyPickedCount: 1 }))).toBe('1 new firm picked. Read 44 more companies of the cash screen of Surbiton: 88 of 424 so far.');
	});

	it('says nothing more was read when no screen waits', () => {
		expect(describePickMoreOnPage(reportOf({ newlyPickedCount: 2 }))).toBe('2 new firms picked. No cash screen is waiting, so no more accounts were read: start one on a territory to find more firms.');
	});

	it('says Companies House is not configured', () => {
		expect(describePickMoreOnPage(reportOf({ isCompaniesHouseConfigured: false }))).toContain('Companies House is not configured');
	});
});
