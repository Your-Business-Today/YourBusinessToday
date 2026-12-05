import type { SupabaseClient } from '@supabase/supabase-js';
import { coverageRowsOf, type CoverageRow, type DistrictGround, type SectorCoverage, type TerritoryGround } from '$lib/data/coverage/coverageRows';

type DistrictRow = { outcode: string; cover_started_at: string | null; covered_at: string | null; cover_asked_at: string | null };
type TerritoryRow = { id: string; name: string; territory_districts: DistrictRow[] | null };

const territoryColumns = 'id, name, territory_districts(outcode, cover_started_at, covered_at, cover_asked_at)';

/** Every territory, district and sector with what has been counted over it and where its read stands. */
export async function readTerritoryCoverage(supabase: SupabaseClient): Promise<CoverageRow[]> {
	const [territories, sectors] = await Promise.all([readTerritoryGrounds(supabase), readSectorCoverage(supabase)]);
	return coverageRowsOf(territories, sectors);
}

async function readTerritoryGrounds(supabase: SupabaseClient): Promise<TerritoryGround[]> {
	const { data, error } = await supabase.from('patches').select(territoryColumns).order('name');
	if (error) throw error;
	const rows = data as unknown as TerritoryRow[];
	return rows.map((row) => ({ id: row.id, name: row.name, districts: (row.territory_districts ?? []).map(parseDistrictGround) }));
}

function parseDistrictGround(row: DistrictRow): DistrictGround {
	return { outcode: row.outcode, coverStartedAt: row.cover_started_at, coveredAt: row.covered_at, coverAskedAt: row.cover_asked_at };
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
