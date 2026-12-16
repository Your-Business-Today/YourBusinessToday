import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedDefectOf, defectsHrefOf } from '$lib/legacyArchives/jbb/defects/archivedDefect';
import { defectFactsOf } from '$lib/legacyArchives/jbb/defects/defectFacts';
import { supplierOf, suppliersOf } from '$lib/legacyArchives/jbb/defects/defectSuppliers';
import { readFieldsOf } from '../progress/progressTables';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { DefectTables } from './defectTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchDefect = 'The export kept no defect at this address.';

/** One defect with where it stood, who it went to and when it was raised. */
export async function loadDefect(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, defectId: string) {
	if (archive === null) error(notFound, noSuchDefect);
	const [projectRows, defectRows, companyRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, DefectTables.defects, projectId),
		readFieldsOf(supabase, archive.id, DefectTables.companies)
	]);
	const [projectFields] = projectRows;
	const defectFields = defectRows.find((fields) => fields.DefectId === defectId);
	if (projectFields === undefined || defectFields === undefined) error(notFound, noSuchDefect);
	const defect = archivedDefectOf(defectFields);
	return {
		project: archivedProjectOf(projectFields),
		defectsHref: defectsHrefOf(projectId),
		defect,
		facts: defectFactsOf(defect, supplierOf(defect, suppliersOf(companyRows)))
	};
}

/** A defect's page as it reads it. */
export type DefectPage = Awaited<ReturnType<typeof loadDefect>>;
