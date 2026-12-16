import type { SupabaseClient } from '@supabase/supabase-js';
import { addTodo } from '$lib/server/todos/saveTodo';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

type LapsedProviders = { projectId: string; portalName: string; recordedBy: string | null };

/** Puts a to-do on whoever recorded each portal's providers that lapsed before today, once, and answers the portals it flagged. */
export async function flagLapsedPortalProviders(supabase: SupabaseClient, today: string): Promise<LapsedProviders[]> {
	const lapsed = await findUnflaggedLapsedProviders(supabase, today);
	for (const providers of lapsed) await flagOne(supabase, providers, today);
	return lapsed;
}

async function findUnflaggedLapsedProviders(supabase: SupabaseClient, today: string): Promise<LapsedProviders[]> {
	const { data, error } = await supabase
		.from('portal_providers')
		.select('project_id, recorded_by, project:projects(name)')
		.lt('lapses_on', today)
		.is('lapse_flagged_on', null);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data ?? []).map((row) => lapsedProvidersOf(row as Record<string, unknown>));
}

function lapsedProvidersOf(row: Record<string, unknown>): LapsedProviders {
	const project = (row.project ?? {}) as { name?: unknown };
	return {
		projectId: String(row.project_id),
		portalName: String(project.name ?? 'A client portal'),
		recordedBy: row.recorded_by === null ? null : String(row.recorded_by)
	};
}

async function flagOne(supabase: SupabaseClient, providers: LapsedProviders, today: string): Promise<void> {
	if (providers.recordedBy !== null)
		await addTodo(supabase, placeFor(providers.recordedBy), todoFor(providers, today), providers.recordedBy);
	const { error } = await supabase
		.from('portal_providers')
		.update({ lapse_flagged_on: today })
		.eq('project_id', providers.projectId);
	if (error) throw error;
}

function placeFor(accountId: string) {
	return { ownerAccountId: accountId, projectId: null, taskId: null };
}

function todoFor(providers: LapsedProviders, today: string) {
	return {
		title: `Check ${providers.portalName}’s providers on the trust and security page`,
		notes: `${providers.portalName}’s providers lapsed and came off /security. Read what the portal connects to through its own connector and record them again on /admin/trust-facts or with record_portal_providers.`,
		dueDate: today
	};
}
