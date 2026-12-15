import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedVariationOf } from '$lib/legacyArchives/jbb/variations/archivedVariation';
import {
	archivedArchitectInstructionOf,
	documentHrefOf,
	instructionLinksOf,
	instructionsInRegisterOrder,
	type ArchitectInstructionRow
} from '$lib/legacyArchives/jbb/instructions/architectInstructions';
import { readFieldsOf, readFileIdsOf } from '../progress/progressTables';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { VariationTables } from '../variations/archivedVariationsReader';
import { InstructionTables } from './instructionTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** A project's Architect's Instructions newest first, each with the variations it covers and its kept document. */
export async function loadArchitectInstructions(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string) {
	if (archive === null) error(notFound, noSuchProject);
	const read = (tableName: string) => readRowsOfProject(supabase, archive, tableName, projectId);
	const [projectRows, instructionRows, variationRows, joinRows] = await Promise.all([
		read(ProjectTables.projects),
		read(InstructionTables.architectInstructions),
		read(VariationTables.variations),
		readFieldsOf(supabase, archive.id, InstructionTables.variationLinks)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) error(notFound, noSuchProject);
	const links = instructionLinksOf(joinRows, variationRows.map(archivedVariationOf));
	const instructions = instructionRows.map((fields) => archivedArchitectInstructionOf(fields, links.get(fields.ArchitectInstructionId ?? '') ?? []));
	const blobRefs = instructions.map(({ blobRef }) => blobRef).filter((blobRef) => blobRef !== '');
	const fileIds = await readFileIdsOf(supabase, archive.id, blobRefs);
	const rows: ArchitectInstructionRow[] = instructionsInRegisterOrder(instructions).map((instruction) => ({
		...instruction,
		documentHref: documentHrefOf(instruction, fileIds)
	}));
	return { project: archivedProjectOf(projectFields), instructions: rows };
}

/** The register as its page reads it. */
export type ArchitectInstructionsPage = Awaited<ReturnType<typeof loadArchitectInstructions>>;
