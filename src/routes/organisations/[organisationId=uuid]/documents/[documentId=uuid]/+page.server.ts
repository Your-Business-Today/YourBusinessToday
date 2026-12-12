import { loadDocumentReading } from '$lib/server/projectDocuments/documentPageLoads';
import { reachOrganisationPage } from '$lib/server/projectDocuments/documentPageOwner';
import { signingPageActions } from '$lib/server/documentSigning/signingPageActions';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => loadDocumentReading(reachOrganisationPage, event);

export const actions = signingPageActions(reachOrganisationPage) satisfies Actions;
