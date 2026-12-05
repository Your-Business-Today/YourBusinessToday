import type { SupabaseClient } from '@supabase/supabase-js';
import { companiesLeftByDistrict, placesIn, readingOrderOf, type ReadingOrderRow } from '$lib/data/coverage/readingOrder';
import { coverageRowsOf, type CoverageRow, type SectorCoverage, type TerritoryGround } from '$lib/data/coverage/coverageRows';
import { readCoveringPace } from './readCoveringPace';
import { readingQueueOf, type QueuedDistrict } from '$lib/data/coverage/coverQueue';

type DistrictRow = { outcode: string; cover_started_at: string | null; covered_at: string | null; cover_asked_at: string | null; cover_position: number | null };
type TerritoryRow = { id: string; name: string; territory_districts: DistrictRow[] | null };

/** What the Territories page reads: the coverage table's rows, and the districts still to read in the order they are read. */
export type TerritoriesGround = { coverage: CoverageRow[]; readingOrder: ReadingOrderRow[] };

const territoryColumns = 'id, name, territory_districts(outcode, cover_started_at, covered_at, cover_asked_at, cover_position)';

/** Every territory, district and sector with what has been counted over it and where its read stands, and the reading order. */
export async function readTerritoryCoverage(supabase: SupabaseClient): Promise<TerritoriesGround> {
	const [territories, sectors, companiesPerDay] = await Promise.all([readTerritoryRows(supabase), readSectorCoverage(supabase), readCoveringPace(supabase)]);
	const queue = readingQueueOf(territories.flatMap(queuedDistrictsOf));
	const places = placesIn(queue);
	const grounds = territories.map((territory) => groundOf(territory, places));
	const readingOrder = readingOrderOf(queue, companiesLeftByDistrict(sectors), companiesPerDay, new Date());
	return { coverage: coverageRowsOf(grounds, sectors), readingOrder };
}

async function readTerritoryRows(supabase: SupabaseClient): Promise<TerritoryRow[]> {
	const { data, error } = await supabase.from('patches').select(territoryColumns).order('name');
	if (error) throw error;
	return data as unknown as TerritoryRow[];
}

function queuedDistrictsOf(territory: TerritoryRow): QueuedDistrict[] {
	const districts = territory.territory_districts ?? [];
	return districts.map((row) => ({ ...coverOf(row), outcode: row.outcode, coverPosition: row.cover_position, territoryId: territory.id, territoryName: territory.name }));
}

function groundOf(territory: TerritoryRow, places: Map<string, number>): TerritoryGround {
	const districts = territory.territory_districts ?? [];
	return { id: territory.id, name: territory.name, districts: districts.map((row) => ({ ...coverOf(row), outcode: row.outcode, place: places.get(row.outcode) ?? null })) };
}

function coverOf(row: DistrictRow) {
	return { coverStartedAt: row.cover_started_at, coveredAt: row.covered_at, coverAskedAt: row.cover_asked_at };
}

async function readSectorCoverage(supabase: SupabaseClient): Promise<SectorCoverage[]> {
	const { data, error } = await supabase.rpc('territory_coverage');
	if (error) throw error;
	return (data as Record<string, unknown>[]).map(parseSectorCoverage);
}

function parseSectorCoverage(row: Record<string, unknown>): SectorCoverage {
	return {
		outcode: row.outcode as string,
		sector: (row.sector ?? '') as string,
		companyCount: Number(row.company_count),
		accountsReadCount: Number(row.accounts_read_count),
		pickedCount: Number(row.picked_count)
	};
}
