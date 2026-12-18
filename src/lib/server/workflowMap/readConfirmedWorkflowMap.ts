import { readConfirmedMapVersions, type ConfirmedMapVersion } from './readConfirmedMapVersions';
import { versionColumns, type MapVersionAnswer } from './mapVersionColumns';
import { readMapContents } from './readMapContents';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { WorkflowMapVersion } from '$lib/data/workflowMap/workflowMap';

/** The version a client confirmed last, whole, with its id so a goal raised from it can keep it. */
export type ConfirmedWorkflowMapReading = { confirmed: ConfirmedMapVersion; map: WorkflowMapVersion };

/**
 * An organisation's confirmed workflow map: the version, Before or After, its client confirmed last; none before
 * they confirm one. The map's tables are the server's alone: call this with the service key once the caller is let in.
 */
export async function readConfirmedWorkflowMap(
	supabase: SupabaseClient,
	organisationId: string
): Promise<ConfirmedWorkflowMapReading | null> {
	const [confirmed] = await readConfirmedMapVersions(supabase, organisationId);
	if (confirmed === undefined) return null;
	const version = supabase.from('workflow_map_versions').select(versionColumns).eq('id', confirmed.id).single();
	const { data, error } = (await version) as MapVersionAnswer;
	if (error) throw error;
	if (data === null) return null;
	const map = await readMapContents(supabase, data);
	return { confirmed, map };
}
