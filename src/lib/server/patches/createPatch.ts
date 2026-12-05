import type { SupabaseClient } from '@supabase/supabase-js';
import { cacheLocations } from '$lib/server/postcodes/postcodeLocationCache';
import { defaultRadiusMiles } from '$lib/data/mapRadii';
import { districtsTakenRefusal, readDistrictHolders, type DistrictHolder } from './districtHolders';
import { locateOutcodes } from '$lib/server/postcodes/locateOutcodes';
import { reverseLookupPostcode } from '$lib/server/postcodes/reverseLookupPostcode';
import type { Coordinates } from '$lib/data/distance';
import type { PatchSeed } from '$lib/data/patchRules';

export const patchOutcomes = {
	created: 'created',
	unknownDistricts: 'unknown_districts',
	districtsTaken: 'districts_taken',
	nameTaken: 'name_taken'
} as const;

export type CreatePatchOutcome =
	| { kind: typeof patchOutcomes.created; patchId: string }
	| { kind: typeof patchOutcomes.unknownDistricts; outcodes: string[] }
	| { kind: typeof patchOutcomes.districtsTaken; holders: DistrictHolder[] }
	| { kind: typeof patchOutcomes.nameTaken };

const uniqueViolation = '23505';
const everyTrade: string[] = [];

/** A validated seed becomes a territory over its districts in one transaction, or says why it could not. */
export async function createPatch(supabase: SupabaseClient, seed: PatchSeed, ownerAccountId: string): Promise<CreatePatchOutcome> {
	const placed = await locateOutcodes(seed.districts.map((district) => district.outcode));
	const unknownNamed = seed.districts.filter((district) => !district.isFromRange && placed.get(district.outcode) === null);
	const known = seed.districts.map((district) => district.outcode).filter((outcode) => placed.get(outcode) !== null);
	const unknown = known.length === 0 ? seed.districts : unknownNamed;
	if (unknown.length > 0) return { kind: patchOutcomes.unknownDistricts, outcodes: unknown.map((district) => district.outcode) };
	const holders = await readDistrictHolders(supabase, known);
	if (holders.length > 0) return { kind: patchOutcomes.districtsTaken, holders };
	const [firstOutcode] = known;
	const centre = await reverseLookupPostcode(placed.get(firstOutcode ?? '') as Coordinates);
	if (centre === null) return { kind: patchOutcomes.unknownDistricts, outcodes: known.slice(0, 1) };
	await cacheLocations(supabase, [centre]);
	const patchId = await insertPatchWithDistricts(supabase, { name: seed.name, centrePostcode: centre.postcode, ownerAccountId, outcodes: known });
	return patchId === null ? { kind: patchOutcomes.nameTaken } : { kind: patchOutcomes.created, patchId };
}

export function refusalFor(outcome: CreatePatchOutcome, seed: PatchSeed): string | null {
	if (outcome.kind === patchOutcomes.unknownDistricts) return `${outcome.outcodes.join(', ')}: no such postcode district. Check and save again.`;
	if (outcome.kind === patchOutcomes.districtsTaken) return districtsTakenRefusal(outcome.holders);
	if (outcome.kind === patchOutcomes.nameTaken) return `A territory called ${seed.name} already exists, or one of its districts was taken as this was saved.`;
	return null;
}

type NewTerritory = { name: string; centrePostcode: string; ownerAccountId: string; outcodes: string[] };

async function insertPatchWithDistricts(supabase: SupabaseClient, territory: NewTerritory): Promise<string | null> {
	const { data, error } = await supabase.rpc('create_patch', {
		patch_name: territory.name,
		patch_centre_postcode: territory.centrePostcode,
		patch_radius_miles: defaultRadiusMiles,
		patch_sic_codes: everyTrade,
		patch_owner: territory.ownerAccountId,
		patch_outcodes: territory.outcodes
	});
	if (error !== null && error.code === uniqueViolation) return null;
	if (error) throw error;
	return data as string;
}
