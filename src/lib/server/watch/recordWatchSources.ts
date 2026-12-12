import type { SupabaseClient } from '@supabase/supabase-js';
import { cashScreenTurnSource, cashScreenTurnSourcePrefix } from './cashScreenTurnSource';
import { getCashScreen } from '$lib/server/cashScreens/cashScreenWriter';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { getPatch } from '$lib/server/patches/getPatch';
import { isUuid } from '$lib/data/isUuid';
import { organisationExportSource, organisationExportSourcePrefix, splitOrganisationExportKey } from '$lib/server/organisationExport/organisationExportSource';
import { patchCompaniesSource, patchCompaniesSourcePrefix } from './patchCompaniesSource';
import { patchPlacesSource, patchPlacesSourcePrefix } from './patchPlacesSource';
import type { WatchSource } from './watchSource';

/** A watcher for one record, named by a prefix and the record's key; the key is looked up, so only a record that exists is run. */
type RecordSourceMaker = { prefix: string; sourceFor: (supabase: SupabaseClient, recordKey: string) => Promise<WatchSource | null> };

const recordSourceMakers: RecordSourceMaker[] = [
	{ prefix: patchCompaniesSourcePrefix, sourceFor: async (supabase, patchId) => withFound(await getPatch(supabase, patchId), patchCompaniesSource) },
	{ prefix: patchPlacesSourcePrefix, sourceFor: async (supabase, patchId) => withFound(await getPatch(supabase, patchId), patchPlacesSource) },
	{ prefix: cashScreenTurnSourcePrefix, sourceFor: async (supabase, screenId) => withFound(await getCashScreen(supabase, screenId), cashScreenTurnSource) },
	{ prefix: organisationExportSourcePrefix, sourceFor: organisationExportFor }
];

async function organisationExportFor(supabase: SupabaseClient, key: string): Promise<WatchSource | null> {
	const { organisationId, exportedBy } = splitOrganisationExportKey(key);
	if (!isUuid(organisationId) || !isUuid(exportedBy)) return null;
	const organisation = await getOrganisation(supabase, organisationId);
	return withFound(organisation, (found) => organisationExportSource(found, exportedBy));
}

function withFound<Found>(found: Found | null, sourceFor: (found: Found) => WatchSource): WatchSource | null {
	return found === null ? null : sourceFor(found);
}

/** The watcher a person's button or Claude started for one record, such as one territory's pull, or null when no such record exists. */
export async function resolveRecordWatchSource(supabase: SupabaseClient, name: string): Promise<WatchSource | null> {
	const maker = recordSourceMakers.find(({ prefix }) => name.startsWith(prefix));
	if (maker === undefined) return null;
	const { prefix, sourceFor } = maker;
	return sourceFor(supabase, name.slice(prefix.length));
}
