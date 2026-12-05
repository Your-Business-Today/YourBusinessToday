import { askOfDistrict, askOfTerritory, describeDistrictCover, type CoverAsk } from './coverAsk';
import { pipelineHref, pipelineStages } from '$lib/data/pipeline/pipelineStages';
import { compareDistricts } from '$lib/data/postcodeDistricts';
import { describeStanding, standingOfDistrict, standingOfTerritory, type DistrictCover } from './coverageStanding';
import { sumCoverage, type CoverageCounts } from './coverageCounts';

/** A territory as the coverage table reads it: its name and the districts it holds, each with where its read stands. */
export type TerritoryGround = { id: string; name: string; districts: DistrictGround[] };
/** A district's read and the place it holds in the reading order; no place once it is covered. */
export type DistrictGround = DistrictCover & { outcode: string; place: number | null };

/** The count of one sector of one district, as the database counts it. */
export type SectorCoverage = CoverageCounts & { outcode: string; sector: string };

export const coverageLevels = { territory: 'territory', district: 'district', sector: 'sector' } as const;
export type CoverageLevel = (typeof coverageLevels)[keyof typeof coverageLevels];

/** One row of the coverage table: a territory, a district or a sector, with the rows that must be open for it to show. */
export type CoverageRow = CoverageCounts & {
	key: string;
	level: CoverageLevel;
	label: string;
	detail: string;
	lastCovered: string;
	ancestorKeys: string[];
	isOpenable: boolean;
	ask: CoverAsk | null;
	pickedHref: string | null;
};

const noPostcodeSector = 'No postcode';

/** Where the firms picked from some districts are shown: the Pipeline narrowed to them, opened where a picked firm starts; nowhere when none was picked. */
function pickedHrefOf(counts: CoverageCounts, districts: string[]): string | null {
	return counts.pickedCount === 0 ? null : pipelineHref(pipelineStages.researching, null, districts);
}

/** Every row of the table in the order it reads: each territory, then its districts, each followed by its sectors. */
export function coverageRowsOf(territories: TerritoryGround[], sectors: SectorCoverage[]): CoverageRow[] {
	return territories.flatMap((territory) => rowsOfTerritory(territory, sectors));
}

function rowsOfTerritory(territory: TerritoryGround, sectors: SectorCoverage[]): CoverageRow[] {
	const districts = [...territory.districts].sort((first, second) => compareDistricts(first.outcode, second.outcode));
	const districtRows = districts.map((district) => rowsOfDistrict(district, territory.id, sectors));
	const standing = standingOfTerritory(districts.map(standingOfDistrict));
	const counts = sumCoverage(districtRows.flatMap(([districtRow]) => (districtRow === undefined ? [] : [districtRow])));
	const detail = districts.map((district) => district.outcode).join(', ');
	const head = { key: territory.id, level: coverageLevels.territory, label: territory.name, detail, ancestorKeys: [] };
	const ask = askOfTerritory(territory.id, districts);
	const pickedHref = pickedHrefOf(counts, districts.map((district) => district.outcode));
	return [{ ...counts, ...head, lastCovered: describeStanding(standing), isOpenable: districts.length > 0, ask, pickedHref }, ...districtRows.flat()];
}

function rowsOfDistrict(district: DistrictGround, territoryId: string, sectors: SectorCoverage[]): CoverageRow[] {
	const { outcode } = district;
	const own = sectors.filter((sector) => sector.outcode === outcode).sort((first, second) => first.sector.localeCompare(second.sector));
	const ancestorKeys = [territoryId, outcode];
	const lastCovered = describeDistrictCover(district, district.place);
	const sectorRows = own.map((sector) => rowOfSector(sector, ancestorKeys, lastCovered));
	const head = { key: outcode, level: coverageLevels.district, label: outcode, detail: '', ancestorKeys: [territoryId] };
	const counts = sumCoverage(own);
	const row = { ...counts, ...head, lastCovered, isOpenable: own.length > 0, ask: askOfDistrict(territoryId, district), pickedHref: pickedHrefOf(counts, [outcode]) };
	return [row, ...sectorRows];
}

/** A sector is read with its district, so it stands where its district stands. */
function rowOfSector(sector: SectorCoverage, ancestorKeys: string[], districtStanding: string): CoverageRow {
	const label = sector.sector === '' ? noPostcodeSector : sector.sector;
	const { companyCount, accountsReadCount, pickedCount } = sector;
	const head = { key: `${sector.outcode}:${sector.sector}`, level: coverageLevels.sector, label, detail: '', ancestorKeys };
	return { companyCount, accountsReadCount, pickedCount, ...head, lastCovered: districtStanding, isOpenable: false, ask: null, pickedHref: null };
}

/** The rows that show: a territory always, a district once its territory is open, a sector once its district is too. */
export function shownCoverageRows(rows: CoverageRow[], openKeys: string[]): CoverageRow[] {
	return rows.filter((row) => row.ancestorKeys.every((key) => openKeys.includes(key)));
}

export function toggledKeys(openKeys: string[], key: string): string[] {
	return openKeys.includes(key) ? openKeys.filter((openKey) => openKey !== key) : [...openKeys, key];
}
