import type { SupabaseClient } from '@supabase/supabase-js';
import { attachmentsBucket } from '$lib/server/projects/attachmentStorage';
import { capturesTable } from '$lib/server/captures/captureRecord';
import { connectionsTable } from './saveConnections';
import { credentialsTable, positionsTable } from './saveProfileFacts';
import type { NeverApproachReason } from '$lib/data/neverApproachRules';

/** What deleting a person's network took away, counted. */
export type ForgottenCounts = { captures: number; positions: number; credentials: number; connections: number };

/**
 * Delete everything the prospect network holds about a person — their screenshots, positions,
 * credentials, connections at either end and profile fields — clear their next step, and keep
 * only the mark that they must never be approached.
 */
export async function forgetPersonNetwork(supabase: SupabaseClient, personId: string, reason: NeverApproachReason): Promise<ForgottenCounts> {
	const connections = await deleteWhere(supabase, connectionsTable, `from_person_id.eq.${personId},to_person_id.eq.${personId}`);
	const positions = await deleteWhere(supabase, positionsTable, `person_id.eq.${personId}`);
	const credentials = await deleteWhere(supabase, credentialsTable, `person_id.eq.${personId}`);
	await markNeverApproach(supabase, personId, reason);
	const captures = await deleteCaptures(supabase, personId);
	return { captures, positions, credentials, connections };
}

/** The screenshots kept on the person, their files first, while the rows still say the files are captures. */
async function deleteCaptures(supabase: SupabaseClient, personId: string): Promise<number> {
	const { data, error } = await supabase.from(capturesTable).select('storage_path').eq('person_id', personId);
	if (error) throw error;
	const paths = data.map((row: Record<string, unknown>) => row.storage_path as string);
	if (paths.length === 0) return 0;
	const { error: removing } = await supabase.storage.from(attachmentsBucket).remove(paths);
	if (removing) throw removing;
	const { error: deleting } = await supabase.from(capturesTable).delete().eq('person_id', personId);
	if (deleting) throw deleting;
	return paths.length;
}

async function deleteWhere(supabase: SupabaseClient, table: string, filter: string): Promise<number> {
	const { data, error } = await supabase.from(table).delete().or(filter).select('id');
	if (error) throw error;
	return data.length;
}

async function markNeverApproach(supabase: SupabaseClient, personId: string, reason: NeverApproachReason): Promise<void> {
	const { error } = await supabase
		.from('people')
		.update({
			headline: null,
			location: null,
			about: null,
			profile_capture_id: null,
			next_action: '',
			next_action_due: null,
			never_approach_since: new Date().toISOString(),
			never_approach_reason: reason
		})
		.eq('id', personId);
	if (error) throw error;
}
