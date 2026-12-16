import type { SupabaseClient } from '@supabase/supabase-js';
import { liveProjectStatuses } from '$lib/data/books/sharing/costShareMembersBy';
import type { PortalProviders, PortalWithProviders } from '$lib/data/trustAndSecurity/portalProviders';
import { projectTypeKeys } from '$lib/data/projectTypes/projectType';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { parsePortalProvidersRecord, portalProvidersColumns } from './portalProvidersRecord';

type RunningPortal = { projectId: string; portalName: string };

/** Every client portal that is running, by name, with its own providers as recorded; none recorded before 0481 has run. */
export async function readPortalProviders(supabase: SupabaseClient): Promise<PortalWithProviders[]> {
	const portals = await readRunningPortals(supabase);
	const recorded = await readRecordedProviders(supabase);
	const byPortal = new Map(recorded.map((providers) => [providers.projectId, providers]));
	return portals.map((portal) => ({ ...portal, providers: byPortal.get(portal.projectId) ?? null }));
}

/** The client portals that are being built or are in use, which are the ones the page names. */
export async function readRunningPortals(supabase: SupabaseClient): Promise<RunningPortal[]> {
	const { data, error } = await supabase
		.from('projects')
		.select('id, name')
		.eq('project_type', projectTypeKeys.customerPortal)
		.in('status', [...liveProjectStatuses])
		.order('name');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data ?? []).map((row) => ({ projectId: String(row.id), portalName: String(row.name) }));
}

async function readRecordedProviders(supabase: SupabaseClient): Promise<PortalProviders[]> {
	const { data, error } = await supabase.from('portal_providers').select(portalProvidersColumns);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data ?? []).map((row) => parsePortalProvidersRecord(row as Record<string, unknown>));
}
