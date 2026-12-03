import type { SupabaseClient } from '@supabase/supabase-js';
import { DocumentLimits } from '$lib/projectDocuments/documentLimits';
import { documentTable } from './projectDocumentFiles';
import { parseKeptDocument, projectDocumentColumns } from './projectDocumentRecord';
import type { ReachableDocument } from '$lib/projectDocuments/reachableDocuments';

const lastListedRow = DocumentLimits.mostReachableDocumentsListed - 1;
const ownerNameColumns = 'product:projects(name), organisation:organisations(name)';
const unnamedOwner = 'Unnamed';

type NamedRow = { name: string } | null;

/** Every kept document the signed-in person reaches, on any product or organisation: row level security leaves out the rest. */
export async function readReachableDocuments(supabase: SupabaseClient): Promise<ReachableDocument[]> {
	const { data, error } = await supabase
		.from(documentTable)
		.select(`${projectDocumentColumns}, ${ownerNameColumns}`)
		.not('recorded_at', 'is', null)
		.order('position', { ascending: true })
		.order('title', { ascending: true })
		.range(0, lastListedRow);
	if (error) throw error;
	return (data ?? []).map(parseReachableDocument);
}

function parseReachableDocument(row: Record<string, unknown>): ReachableDocument {
	const product = row.product as NamedRow;
	const organisation = row.organisation as NamedRow;
	const ownerName = product?.name ?? organisation?.name ?? unnamedOwner;
	return { ...parseKeptDocument(row), ownerName };
}
