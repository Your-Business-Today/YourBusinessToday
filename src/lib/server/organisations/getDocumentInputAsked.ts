import { documentHref } from '$lib/components/projects/documents/documentAddress';
import { idBatches } from '$lib/server/schema/idBatches';
import { ownerOfRow } from '$lib/projectDocuments/documentOwner';
import { readEveryRow } from '$lib/server/schema/readEveryRow';
import type { DocumentInputAsked } from '$lib/data/teamWorkItems';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The organisation or one of its products: whom a document is kept on, and the name the Tasks page gives it. */
export type DocumentPlace = { id: string; name: string };

type KeptDocument = { id: string; title: string; place: DocumentPlace; href: string };

/** The input still asked of anyone on the documents kept on the organisation or on the products named, the oldest asked first. */
export async function getDocumentInputAsked(
	supabase: SupabaseClient,
	organisation: DocumentPlace,
	products: DocumentPlace[]
): Promise<DocumentInputAsked[]> {
	const documents = await readDocumentsKeptOn(supabase, organisation, products);
	const documentsById = new Map(documents.map((document) => [document.id, document]));
	const batches = await Promise.all(idBatches([...documentsById.keys()]).map((batch) => readUnansweredRequests(supabase, batch)));
	return batches.flat().map((row) => {
		const document = documentsById.get(row.document_id as string) as KeptDocument;
		const { title: documentTitle, place, href } = document;
		return { id: row.id as string, documentTitle, askedOf: row.asked_of as string, placeId: place.id, placeName: place.name, href };
	});
}

async function readDocumentsKeptOn(supabase: SupabaseClient, organisation: DocumentPlace, products: DocumentPlace[]): Promise<KeptDocument[]> {
	const places = new Map([organisation, ...products].map((place) => [place.id, place]));
	const productFilters = products.length === 0 ? [] : [`project_id.in.(${products.map((product) => product.id).join(',')})`];
	const keptOnAnyPlace = [`organisation_id.eq.${organisation.id}`, ...productFilters].join(',');
	const rows = await readEveryRow((firstRow, lastRow) =>
		supabase
			.from('project_documents')
			.select('id, title, project_id, organisation_id')
			.or(keptOnAnyPlace)
			.order('id', { ascending: true })
			.range(firstRow, lastRow)
	);
	return rows.map((row) => {
		const owner = ownerOfRow(row);
		const id = row.id as string;
		const place = places.get(owner.id) as DocumentPlace;
		return { id, title: row.title as string, place, href: documentHref({ owner, id }) };
	});
}

async function readUnansweredRequests(supabase: SupabaseClient, documentIds: string[]): Promise<Record<string, unknown>[]> {
	const { data, error } = await supabase
		.from('project_document_input_requests')
		.select('id, document_id, asked_of, created_at')
		.in('document_id', documentIds)
		.is('answered_at', null)
		.order('created_at', { ascending: true });
	if (error !== null) throw error;
	return data ?? [];
}
