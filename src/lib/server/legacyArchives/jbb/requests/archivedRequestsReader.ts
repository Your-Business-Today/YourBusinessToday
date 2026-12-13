import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf, type ArchivedProject } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedRequestOf, type ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';
import { inRegisterOrder } from '$lib/legacyArchives/jbb/requests/requestRegisterOrder';
import { RequestKinds } from '$lib/legacyArchives/jbb/requests/requestWords';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { readArchivedTableRows } from '../../supabaseArchivedTableRows';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The export's tables the request pages read, by the names the portal's export gave them. */
export const RequestTables = {
	requests: 'Requests',
	items: 'RequestItems',
	messages: 'RequestMessages',
	attachments: 'RequestAttachments'
} as const;

/** An RFI with the project it was raised on, as the RFIs page across projects lists it. */
export type RfiOnProject = ArchivedRequest & { projectName: string; projectReference: string };

/** A project and its requests in the register's order; none when the export kept no project with that id. */
export async function readRequestsOfProject(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const [projectRows, requestRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, RequestTables.requests, projectId)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) return null;
	const requests = requestRows.map((fields) => archivedRequestOf(fields, archive.exportBuiltAt));
	return { project: archivedProjectOf(projectFields), requests: inRegisterOrder(requests) };
}

/** Every RFI the export kept, with its project, by project and then in the register's order. */
export async function readRfisAcrossProjects(supabase: SupabaseClient, archive: LegacyArchive): Promise<RfiOnProject[]> {
	const [projectRows, requestRows] = await Promise.all([
		readArchivedTableRows(supabase, archive.id, ProjectTables.projects),
		readArchivedTableRows(supabase, archive.id, RequestTables.requests)
	]);
	const projects = new Map(projectRows.map(({ fields }) => [fields.ProjectId ?? '', archivedProjectOf(fields)]));
	const rfiRows = requestRows.filter(({ fields }) => fields.Kind === RequestKinds.rfi);
	const rfis = rfiRows.map(({ fields }) => onItsProject(archivedRequestOf(fields, archive.exportBuiltAt), projects));
	return inRegisterOrder(rfis).sort(byProject);
}

function onItsProject(request: ArchivedRequest, projects: Map<string, ArchivedProject>): RfiOnProject {
	const project = projects.get(request.projectId);
	return { ...request, projectName: project?.name ?? '', projectReference: project?.reference ?? '' };
}

function byProject(first: RfiOnProject, second: RfiOnProject): number {
	return first.projectName.localeCompare(second.projectName, 'en-GB');
}
