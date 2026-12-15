import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { categoryOfSlug, categoryTabsOf, isFiledToFamily, type CommunicationFamily } from '$lib/legacyArchives/jbb/communications/communicationFamilies';
import { filedEmailsOf } from '$lib/legacyArchives/jbb/communications/filedEmails';
import { onPathway, pathwayAskedFor, pathwayTabsOf, projectCommunicationPathways } from '$lib/legacyArchives/jbb/communications/pathways';
import { readProjectFieldsOf } from '../projects/archivedProjectsReader';
import { readAuditEventsIn } from './auditEventsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** A project's Communications tab: every email filed to one of its records, newest first, on the pathway the address asks for. */
export async function loadProjectCommunications(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, url: URL) {
	if (archive === null) error(notFound, noSuchProject);
	const [projectFields, events] = await Promise.all([readProjectFieldsOf(supabase, archive, projectId), readAuditEventsIn(supabase, archive)]);
	if (projectFields === null) error(notFound, noSuchProject);
	const emails = filedEmailsOf(events.filter((event) => event.projectId === projectId));
	const pathway = pathwayAskedFor(url, projectCommunicationPathways);
	return {
		project: archivedProjectOf(projectFields),
		pathways: pathwayTabsOf(url, projectCommunicationPathways),
		emails: onPathway(emails, pathway)
	};
}

/** A project's Communications tab as it reads it. */
export type ProjectCommunicationsPage = Awaited<ReturnType<typeof loadProjectCommunications>>;

/** A record-less family's Communications page: every email filed to the family, or to the one category the address names. */
export async function loadFamilyCommunications(supabase: SupabaseClient, archive: LegacyArchive | null, family: CommunicationFamily, slug: string | undefined) {
	const picked = categoryOfSlug(family, slug);
	const chips = categoryTabsOf(family, picked);
	if (archive === null) return { family, chips, picked, emails: null };
	const events = await readAuditEventsIn(supabase, archive);
	const familyEvents = events.filter(({ recordId }) => (picked === null ? isFiledToFamily(family, recordId) : recordId === picked.recordId));
	return { family, chips, picked, emails: filedEmailsOf(familyEvents) };
}

/** A family's Communications page as it reads it. */
export type FamilyCommunicationsPage = Awaited<ReturnType<typeof loadFamilyCommunications>>;
