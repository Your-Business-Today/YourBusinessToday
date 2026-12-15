import type { SupabaseClient } from '@supabase/supabase-js';
import { auditTrailFiltersOf, auditTrailPageOf, eventTypeOptionsOf } from '$lib/legacyArchives/jbb/communications/auditTrail';
import { auditTrailPathways, pathwayTabsOf } from '$lib/legacyArchives/jbb/communications/pathways';
import { readProjectsListedIn } from '../projects/archivedProjectsReader';
import { readAuditEventsIn } from './auditEventsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The system audit trail: every recorded event, newest first, narrowed by the pathway, kind of event and project the address asks for. */
export async function loadAuditTrail(supabase: SupabaseClient, archive: LegacyArchive | null, url: URL) {
	const filters = auditTrailFiltersOf(url);
	const pathways = pathwayTabsOf(url, auditTrailPathways);
	if (archive === null) return { filters, pathways, trail: null, eventTypes: [], projects: [] };
	const [events, projects] = await Promise.all([readAuditEventsIn(supabase, archive), readProjectsListedIn(supabase, archive)]);
	return {
		filters,
		pathways,
		trail: auditTrailPageOf(events, filters, url),
		eventTypes: eventTypeOptionsOf(events),
		projects: projects.map(({ projectId, reference, name }) => ({ value: projectId, label: `${reference} — ${name}` }))
	};
}

/** The audit trail as it reads it. */
export type AuditTrailPage = Awaited<ReturnType<typeof loadAuditTrail>>;
