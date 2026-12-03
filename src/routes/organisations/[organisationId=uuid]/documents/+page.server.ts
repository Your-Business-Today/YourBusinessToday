import { documentPageActions } from '$lib/server/projectDocuments/documentPageActions';
import { loadOrganisationDocuments } from '$lib/server/projectDocuments/organisationDocumentsLoad';
import { reachOrganisationPage } from '$lib/server/projectDocuments/documentPageOwner';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => loadOrganisationDocuments(event);

export const actions = documentPageActions(reachOrganisationPage) satisfies Actions;
