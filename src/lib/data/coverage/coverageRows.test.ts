import { describe, expect, it } from 'vitest';
import { accountsReadPercent } from './coverageCounts';
import { coverageRowsOf, shownCoverageRows, toggledKeys, type SectorCoverage, type TerritoryGround } from './coverageRows';

const kingston: TerritoryGround = {
	id: 'kingston-id',
	name: 'Kingston',
	districts: [
		{ outcode: 'KT10', coverStartedAt: null, coveredAt: null, coverAskedAt: null, place: null },
		{ outcode: 'KT2', coverStartedAt: '2026-12-03T11:37:12Z', coveredAt: null, coverAskedAt: null, place: null }
	]
};

const sectors: SectorCoverage[] = [
	{ outcode: 'KT2', sector: 'KT2 6', companyCount: 30, accountsReadCount: 12, pickedCount: 2 },
	{ outcode: 'KT2', sector: 'KT2 5', companyCount: 10, accountsReadCount: 8, pickedCount: 1 },
	{ outcode: 'KT10', sector: '', companyCount: 4, accountsReadCount: 0, pickedCount: 0 }
];

const rows = coverageRowsOf([kingston], sectors);

describe('coverageRowsOf', () => {
	it('lists a territory, then each district in district order with its sectors beneath it', () => {
		expect(rows.map((row) => row.label)).toEqual(['Kingston', 'KT2', 'KT2 5', 'KT2 6', 'KT10', 'No postcode']);
	});

	it('adds the sectors up into their district and the districts into their territory', () => {
		const [territory, district] = rows;
		expect(district).toMatchObject({ companyCount: 40, accountsReadCount: 20, pickedCount: 3 });
		expect(territory).toMatchObject({ companyCount: 44, accountsReadCount: 20, pickedCount: 3, detail: 'KT2, KT10' });
		expect(accountsReadPercent(district!)).toBe(50);
	});

	it('says where each stands: a territory is under way once any district has begun', () => {
		expect(rows.map((row) => row.lastCovered)).toEqual(['In progress', 'In progress', 'In progress', 'In progress', 'Not started', 'Not started']);
	});

	it('opens the firms picked from a district or a territory on the Pipeline, and nothing where none was picked', () => {
		const [territory, district, sector, , emptyDistrict] = rows;
		expect(territory.pickedHref).toBe('/clients/pipeline?stage=researching&from=KT2,KT10');
		expect(district.pickedHref).toBe('/clients/pipeline?stage=researching&from=KT2');
		expect(sector.pickedHref).toBeNull();
		expect(emptyDistrict.pickedHref).toBeNull();
	});

	it('says the day a territory was covered once every district is', () => {
		const covered = { ...kingston, districts: kingston.districts.map((district) => ({ ...district, coveredAt: '2026-12-14T03:00:00Z' })) };
		expect(coverageRowsOf([covered], sectors)[0]?.lastCovered).toBe('Covered 14 Dec 2026');
	});
});

describe('shownCoverageRows', () => {
	it('shows a district once its territory is open and a sector once its district is too', () => {
		expect(shownCoverageRows(rows, []).map((row) => row.label)).toEqual(['Kingston']);
		expect(shownCoverageRows(rows, ['kingston-id']).map((row) => row.label)).toEqual(['Kingston', 'KT2', 'KT10']);
		expect(shownCoverageRows(rows, ['KT2']).map((row) => row.label)).toEqual(['Kingston']);
		expect(shownCoverageRows(rows, toggledKeys(['kingston-id'], 'KT2')).map((row) => row.label)).toEqual(['Kingston', 'KT2', 'KT2 5', 'KT2 6', 'KT10']);
	});

	it('closes a row that is pressed again', () => {
		expect(toggledKeys(['kingston-id', 'KT2'], 'KT2')).toEqual(['kingston-id']);
	});
});
