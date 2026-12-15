import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedHsAuditOf } from '$lib/legacyArchives/jbb/hs/hsAudits';
import { archivedHsAuditItemOf, sectionsOf } from '$lib/legacyArchives/jbb/hs/hsAuditItems';
import { hsHrefOf } from '$lib/legacyArchives/jbb/hs/hsPanes';
import { readFieldsOf } from '../progress/progressTables';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { HsTables } from './hsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchAudit = 'The export kept no audit at this address.';

/** One site audit with its report and every section of its framework as the officer filled it in. */
export async function loadHsAudit(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, auditId: string) {
	if (archive === null) error(notFound, noSuchAudit);
	const [projectRows, auditRows, itemRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, HsTables.audits, projectId),
		readFieldsOf(supabase, archive.id, HsTables.auditItems)
	]);
	const [projectFields] = projectRows;
	const auditFields = auditRows.find((fields) => fields.HsAuditId === auditId);
	if (projectFields === undefined || auditFields === undefined) error(notFound, noSuchAudit);
	const items = itemRows.filter((fields) => fields.HsAuditId === auditId).map(archivedHsAuditItemOf);
	return {
		project: archivedProjectOf(projectFields),
		hsHref: hsHrefOf(projectId),
		audit: archivedHsAuditOf(auditFields),
		sections: sectionsOf(items)
	};
}

/** An audit's page as it reads it. */
export type HsAuditPage = Awaited<ReturnType<typeof loadHsAudit>>;
