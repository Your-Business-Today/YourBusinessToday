import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedSiteInstructionOf, siteInstructionsInRegisterOrder } from '$lib/legacyArchives/jbb/instructions/siteInstructions';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { InstructionTables } from './instructionTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** A project's site instructions highest number first. */
export async function loadSiteInstructions(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string) {
	if (archive === null) error(notFound, noSuchProject);
	const [projectRows, instructionRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, InstructionTables.siteInstructions, projectId)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) error(notFound, noSuchProject);
	return { project: archivedProjectOf(projectFields), instructions: siteInstructionsInRegisterOrder(instructionRows.map(archivedSiteInstructionOf)) };
}

/** The register as its page reads it. */
export type SiteInstructionsPage = Awaited<ReturnType<typeof loadSiteInstructions>>;
