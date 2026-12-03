import { clientDocumentsFor, documentAudiences } from '$lib/data/clientDocumentCatalogue';
import { documentHoldingsOf } from '$lib/projectDocuments/reachableDocuments';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { loadDocumentShelf } from './documentPageLoads';
import { readReachableDocuments } from './findReachableDocuments';
import { reachOrganisationPage } from './documentPageOwner';

type PageEvent = Parameters<typeof loadDocumentShelf>[1];

/**
 * The Documents page of the side bar: the organisation's own documents, then every other product's and
 * organisation's the person reaches, then the contract templates for those who may read them.
 */
export async function loadOrganisationDocuments(event: PageEvent) {
	const { supabase } = event.locals;
	const [shelf, reachable, profileFlags] = await Promise.all([
		loadDocumentShelf(reachOrganisationPage, event),
		readReachableDocuments(supabase),
		getProfileFlags(supabase)
	]);
	const { pageOwner } = shelf;
	const holdings = documentHoldingsOf(reachable, pageOwner.owner);
	const contractTemplates = profileFlags.isAdmin ? clientDocumentsFor(documentAudiences.client) : [];
	return { ...shelf, holdings, contractTemplates };
}
