import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { readArchivedVariationRecord } from './archivedVariationRecordReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchVariation = 'The export kept no variation at this address.';

/** One variation as its page reads it, at either of the portal's addresses for it. */
export async function loadVariationRecord(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, variationOrderId: string) {
	if (archive === null) error(notFound, noSuchVariation);
	const record = await readArchivedVariationRecord(supabase, archive, projectId, variationOrderId);
	if (record === null) error(notFound, noSuchVariation);
	return { record };
}

/** The variation as its page reads it. */
export type VariationRecordPage = Awaited<ReturnType<typeof loadVariationRecord>>;
