import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedDefectOf, defectsInRegisterOrder } from '$lib/legacyArchives/jbb/defects/archivedDefect';
import { defectRowOf, suppliersOf } from '$lib/legacyArchives/jbb/defects/defectSuppliers';
import { readFieldsOf } from '../progress/progressTables';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { DefectTables } from './defectTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** A project's defects register: every defect newest first, with the company each was sent to. */
export async function loadDefects(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string) {
	if (archive === null) error(notFound, noSuchProject);
	const [projectRows, defectRows, companyRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, DefectTables.defects, projectId),
		readFieldsOf(supabase, archive.id, DefectTables.companies)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) error(notFound, noSuchProject);
	const suppliers = suppliersOf(companyRows);
	const defects = defectsInRegisterOrder(defectRows.map(archivedDefectOf));
	return {
		project: archivedProjectOf(projectFields),
		defects: defects.map((defect) => defectRowOf(defect, suppliers))
	};
}

/** The defects register as it reads it. */
export type DefectsPage = Awaited<ReturnType<typeof loadDefects>>;
