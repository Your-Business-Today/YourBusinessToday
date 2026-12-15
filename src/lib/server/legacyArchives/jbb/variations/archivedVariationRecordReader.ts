import type { SupabaseClient } from '@supabase/supabase-js';
import { variationLinesOf } from '$lib/legacyArchives/jbb/variations/variationLines';
import { readVariationsOfProject, VariationTables } from './archivedVariationsReader';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { readArchivedTableRows } from '../../supabaseArchivedTableRows';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The variation on that project with its line items, its selected subcontractor and its messages; none when the export kept no such variation there. */
export async function readArchivedVariationRecord(supabase: SupabaseClient, archive: LegacyArchive, projectId: string, variationId: string) {
	const ofProject = await readVariationsOfProject(supabase, archive, projectId);
	const variation = ofProject?.variations.find((kept) => kept.variationId === variationId);
	if (ofProject === null || variation === undefined) return null;
	const [valuationLines, subcontractorRows, messageRows] = await Promise.all([
		readRowsOfProject(supabase, archive, VariationTables.valuationLines, projectId),
		readArchivedTableRows(supabase, archive.id, VariationTables.subcontractors),
		readArchivedTableRows(supabase, archive.id, VariationTables.messages)
	]);
	const selectedId = variation.selectedSubcontractorId;
	const selected = subcontractorRows.find(({ fields }) => fields.SubcontractorId === selectedId);
	const selectedFields = selected?.fields ?? {};
	const messages = messageRows.map(({ fields }) => fields).filter((fields) => fields.VariationOrderId === variationId);
	return {
		project: ofProject.project,
		variation,
		lines: variationLinesOf(variation, valuationLines),
		selectedSubcontractor: selectedFields.CompanyName ?? '',
		messages: messages.sort((first, second) => (first.PostedAt ?? '').localeCompare(second.PostedAt ?? ''))
	};
}

/** A variation as its page reads it. */
export type ArchivedVariationRecord = NonNullable<Awaited<ReturnType<typeof readArchivedVariationRecord>>>;
