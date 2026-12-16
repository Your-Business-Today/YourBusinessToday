import { describe, expect, it } from 'vitest';
import { archivedFirmOf, contactLineOf } from './archivedFirm';
import { directoryCountOf, directoryFiltersOf, directoryFirmsOf, firmsMatching } from './directoryFilters';
import { firmStandingsOf } from './firmStandings';
import { standingTabsOf } from './directoryChips';

const asAtDay = '2026-12-10';
const firm = (id: string, name: string, more: Record<string, string> = {}, trades: string[] = []) =>
	archivedFirmOf({ SubcontractorId: id, CompanyName: name, Category: '0', IsProspect: 'false', ...more }, trades);
const document = (firmId: string, expiresAt: string, more: Record<string, string> = {}) => ({
	ComplianceDocumentId: `${firmId}-${expiresAt}`,
	SubcontractorId: firmId,
	Kind: 'Public Liability Insurance',
	ExpiresAt: expiresAt,
	SupersededAt: '',
	...more
});

const firms = [
	firm('ash', 'Ash Roofing', { Town: 'Lewes', County: 'East Sussex' }, ['Roofing']),
	firm('oak', 'Oak Groundworks', { Category: '3' }),
	firm('elm', 'Elm Glazing'),
	firm('fir', 'Fir Prospects', { IsProspect: 'true' })
];
const standings = firmStandingsOf(
	[
		document('ash', '2026-12-20', { PublicLiabilityCover: '2500000' }),
		document('oak', '2026-11-30'),
		document('oak', '2028-01-01'),
		document('elm', '2025-01-01', { SupersededAt: '2026-01-05' })
	],
	asAtDay
);

describe('the directory of firms', () => {
	it('leaves out the tender-only prospects and reads A–Z', () => {
		expect(directoryFirmsOf(firms).map(({ name }) => name)).toEqual(['Ash Roofing', 'Elm Glazing', 'Oak Groundworks']);
	});

	it("reads each firm's standing as the worst of its current documents, Missing with none", () => {
		expect(['ash', 'oak', 'elm'].map(standings.standingOf)).toEqual(['expiringSoon', 'expired', 'missing']);
		expect(standings.isBelowPublicLiability('ash')).toBe(true);
	});

	it.each([
		['search=lewes', ['Ash Roofing']],
		['search=ROOF', ['Ash Roofing']],
		['type=3', ['Oak Groundworks']],
		['compliance=missing', ['Elm Glazing']],
		['compliance=belowCover', ['Ash Roofing']]
	])('narrows to %s', (query, names) => {
		const filters = directoryFiltersOf(new URL(`https://archive.example/directory?${query}`));
		expect(firmsMatching(directoryFirmsOf(firms), filters, standings).map(({ name }) => name)).toEqual(names);
	});

	it('counts what is shown against the whole directory only while narrowed', () => {
		const narrowed = directoryFiltersOf(new URL('https://archive.example/directory?type=3'));
		const whole = directoryFiltersOf(new URL('https://archive.example/directory'));
		expect(directoryCountOf(1, 3, narrowed)).toBe('1 of 3 companies');
		expect(directoryCountOf(3, 3, whole)).toBe('3 companies');
	});

	it('counts each compliance chip over the directory', () => {
		const tabs = standingTabsOf(new URL('https://archive.example/directory?search=a'), directoryFirmsOf(firms), standings);
		expect(tabs.map(({ label, count }) => [label, count])).toEqual([
			['All', null],
			['Expired', 1],
			['Expiring soon', 1],
			['Current', 0],
			['Missing', 1],
			['Below £5m PL', 1]
		]);
		expect(tabs[1].href).toBe('/directory?search=a&compliance=expired');
	});

	it('joins the header line from trades, contact and email, leaving out what is blank', () => {
		const [ash] = firms;
		expect(contactLineOf({ ...ash, contactName: 'Sam', contactEmail: '' })).toBe('Roofing · Sam');
	});
});
