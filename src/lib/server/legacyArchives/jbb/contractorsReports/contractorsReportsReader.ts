import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import {
	archivedContractorsReportOf,
	reportsNewestFirst,
	type ArchivedContractorsReport
} from '$lib/legacyArchives/jbb/contractorsReports/archivedContractorsReport';
import { composedReportOf, type ProjectRegisters } from '$lib/legacyArchives/jbb/contractorsReports/reportComposition';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { readFieldsOf } from '../progress/progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The export's tables a Contractor's Report reads, by the names the portal's export gave them. */
export const ContractorsReportTables = {
	reports: 'ContractorsReports',
	updates: 'ProgressUpdates',
	photos: 'ProgressPhotos',
	workers: 'Workers',
	timesheets: 'Timesheets',
	requests: 'Requests',
	variations: 'VariationOrderQuotes',
	instructions: 'ArchitectInstructions',
	buildingControlCases: 'BuildingControlCases',
	workOrders: 'WorkOrders',
	subcontractors: 'Subcontractors'
} as const;

/** A project's Contractor's Reports, newest first; none when no such project was kept. */
export async function readContractorsReportsOfProject(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const [projectRows, reportRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, ContractorsReportTables.reports, projectId)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) return null;
	return { project: archivedProjectOf(projectFields), reports: reportsNewestFirst(reportRows.map(archivedContractorsReportOf)) };
}

/** One report of a project with its nine sections composed from the registers; none when the project or the report was not kept. */
export async function readContractorsReport(supabase: SupabaseClient, archive: LegacyArchive, projectId: string, reportId: string) {
	const listed = await readContractorsReportsOfProject(supabase, archive, projectId);
	const report = listed?.reports.find((each) => each.contractorsReportId === reportId);
	if (listed === null || report === undefined) return null;
	const registers = await readRegistersOf(supabase, archive, report);
	return { project: listed.project, report, sections: composedReportOf(report, registers) };
}

async function readRegistersOf(supabase: SupabaseClient, archive: LegacyArchive, report: ArchivedContractorsReport): Promise<ProjectRegisters> {
	const ofProject = (table: string) => readRowsOfProject(supabase, archive, table, report.projectId);
	const everyRow = (table: string) => readFieldsOf(supabase, archive.id, table);
	const tables = ContractorsReportTables;
	const [updates, photos, workers, timesheets, requests, variations, instructions, buildingControlCases, workOrders, subcontractors] =
		await Promise.all([
			ofProject(tables.updates),
			everyRow(tables.photos),
			everyRow(tables.workers),
			ofProject(tables.timesheets),
			ofProject(tables.requests),
			ofProject(tables.variations),
			ofProject(tables.instructions),
			ofProject(tables.buildingControlCases),
			ofProject(tables.workOrders),
			everyRow(tables.subcontractors)
		]);
	return { updates, photos, workers, timesheets, requests, variations, instructions, buildingControlCases, workOrders, subcontractors };
}
