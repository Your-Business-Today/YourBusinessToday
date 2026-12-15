import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { SupabaseClient } from '@supabase/supabase-js';

const firstViewsTable = 'ai_first_map_first_views';

/** An organisation's own contact opening the page that shows its AI-first map. */
export type AiFirstMapViewing = { organisationId: string; accountId: string };

/**
 * Keeps the day an organisation's contact first saw its AI-first map. Only the first viewing is kept: a later one
 * changes nothing. Nothing is kept until migration 0480 has run.
 */
export async function recordAiFirstMapSeen(service: SupabaseClient, viewing: AiFirstMapViewing): Promise<void> {
	const row = { organisation_id: viewing.organisationId, seen_by: viewing.accountId };
	const { error } = await service.from(firstViewsTable).upsert(row, { onConflict: 'organisation_id', ignoreDuplicates: true });
	if (isSchemaNotYetMigrated(error)) return;
	if (error) throw error;
}

/** When the organisation's contact first saw its AI-first map, or null when none has. */
export async function readAiFirstMapSighting(service: SupabaseClient, organisationId: string): Promise<string | null> {
	const { data, error } = await service.from(firstViewsTable).select('first_seen_at').eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	if (data === null) return null;
	return data.first_seen_at as string;
}
