import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedHsAuditOf, auditsInRegisterOrder } from '$lib/legacyArchives/jbb/hs/hsAudits';
import { actionsOf, archivedHsRecordOf, registerOf, threadsOf } from '$lib/legacyArchives/jbb/hs/hsRecords';
import { hsPaneAskedFor, hsPaneTabsOf } from '$lib/legacyArchives/jbb/hs/hsPanes';
import { readFieldsOf } from '../progress/progressTables';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { HsTables } from './hsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** A project's H&S page: its site audits, its corrective actions and the rest of its register, on the pane the address asks for. */
export async function loadHsRegister(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, url: URL) {
	if (archive === null) error(notFound, noSuchProject);
	const read = (tableName: string) => readRowsOfProject(supabase, archive, tableName, projectId);
	const [projectRows, auditRows, recordRows, commentRows, photoRows] = await Promise.all([
		read(ProjectTables.projects),
		read(HsTables.audits),
		read(HsTables.records),
		read(HsTables.comments),
		readFieldsOf(supabase, archive.id, HsTables.photos)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) error(notFound, noSuchProject);
	const threads = threadsOf(commentRows, photoRows);
	const records = recordRows.map((fields) => archivedHsRecordOf(fields, threads.get(fields.HsRecordId ?? ''), archive.exportBuiltAt));
	const actions = actionsOf(records);
	const register = registerOf(records);
	const audits = auditsInRegisterOrder(auditRows.map(archivedHsAuditOf));
	const openActionCount = actions.filter(({ isOpen }) => isOpen).length;
	return {
		project: archivedProjectOf(projectFields),
		pane: hsPaneAskedFor(url),
		tabs: hsPaneTabsOf(projectId, { audits: audits.length, actions: openActionCount, register: register.length }),
		audits,
		actions,
		register
	};
}

/** The H&S page as it reads it. */
export type HsRegisterPage = Awaited<ReturnType<typeof loadHsRegister>>;
