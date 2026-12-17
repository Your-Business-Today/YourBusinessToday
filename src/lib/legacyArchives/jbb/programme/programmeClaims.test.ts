import { describe, expect, it } from 'vitest';
import { archivedRequestOf } from '../requests/archivedRequest';
import { criticalRfisOf, openCriticalRfiCountOf, programmeClaimsOf } from './programmeClaims';
import { claimPeriodOf, claimRateTextOf, ladClaimOf, poundsAndPenceOf } from './programmeLadClaims';
import { programmeViewOf, programmeViewTabsOf } from './programmeViews';

const asAt = '2026-03-10T12:00:00+00:00';
const request = (fields: Record<string, string>) => archivedRequestOf({ ProjectId: 'p', Status: '1', RaisedAt: '2026-02-01T09:00:00+00:00', ...fields }, asAt);

const requests = [
	request({ RequestId: 'n2', Kind: '3', Reference: 'NOD-2', Title: 'Late steel' }),
	request({ RequestId: 'n1', Kind: '3', Reference: 'NOD-1', Title: 'Rain' }),
	request({ RequestId: 'e1', Kind: '6', Reference: 'EOT-1', Title: 'Time for steel', RelatedNodRequestId: 'n2', EotDaysClaimed: '10', EotDaysGranted: '6' }),
	request({ RequestId: 'e2', Kind: '6', Reference: 'EOT-2', Title: 'Standalone' }),
	request({ RequestId: 'r3', Kind: '0', Reference: 'RFI-003', Title: 'Answered', CriticalPath: 'true', Status: '4' }),
	request({ RequestId: 'r2', Kind: '0', Reference: 'RFI-002', Title: 'Waiting', CriticalPath: 'true' }),
	request({ RequestId: 'r1', Kind: '0', Reference: 'RFI-001', Title: 'Not tagged' })
];

const lad = ladClaimOf({
	LadClaimId: 'l1',
	Reference: 'LAD-0001',
	Title: 'Late handover',
	PeriodFrom: '2026-02-02T00:00:00+00:00',
	PeriodTo: '2026-02-16T00:00:00+00:00',
	DaysClaimed: '14',
	RatePerWeek: '1500',
	Amount: '3000',
	Status: '1',
	RaisedAt: '2026-02-20T09:00:00+00:00'
});

describe('the programme claims', () => {
	const claims = programmeClaimsOf(requests, [lad]);

	it('lists the notices and extensions in the register order, counting every claim', () => {
		expect(claims.notices.map(({ reference }) => reference)).toEqual(['NOD-1', 'NOD-2']);
		expect(claims.extensions.map(({ fromNoticeReference }) => fromNoticeReference)).toEqual(['NOD-2', null]);
		expect(claims.extensions.map(({ daysText }) => daysText)).toEqual(['10 d claimed · 6 d granted', '']);
		expect(claims.count).toBe(5);
	});

	it('reads a LADs claim in the Claims view words', () => {
		expect(lad.statusName).toBe('Disputed');
		expect(claimPeriodOf(lad)).toBe('2 Feb 2026 – 16 Feb 2026');
		expect(claimRateTextOf(lad)).toBe(' · 14 days · £1,500.00/week');
		expect(poundsAndPenceOf(lad.amount)).toBe('£3,000.00');
		expect(claimPeriodOf({ ...lad, periodFrom: '', periodTo: '' })).toBe('Period not recorded');
	});

	it('lists the critical path RFIs open first and counts only the open ones', () => {
		const rfis = criticalRfisOf(requests);
		expect(rfis.map(({ reference }) => reference)).toEqual(['RFI-002', 'RFI-003']);
		expect(openCriticalRfiCountOf(rfis)).toBe(1);
	});

	it('links each view by its address, the programme itself when none is asked for', () => {
		expect(programmeViewOf('claims')).toBe('claims');
		expect(programmeViewOf('relevant-events')).toBe('programme');
		const tabs = programmeViewTabsOf('p', { claims: 5, openCriticalRfis: 0 });
		expect(tabs.map(({ href, count }) => [href, count])).toEqual([
			['/archive/jbb/projects/p/programme', null],
			['/archive/jbb/projects/p/programme?view=claims', 5],
			['/archive/jbb/projects/p/programme?view=critical-rfis', null]
		]);
	});
});
