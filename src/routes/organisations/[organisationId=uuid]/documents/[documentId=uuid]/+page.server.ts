import { loadDocumentReading } from '$lib/server/projectDocuments/documentPageLoads';
import { reachOrganisationPage } from '$lib/server/projectDocuments/documentPageOwner';
import { signingPageActions } from '$lib/server/documentSigning/signingPageActions';
import { readEmailsOnPage } from '$lib/server/emailTags/emailsOnPage';
import { tagEmailPress, untagEmailPress } from '$lib/server/emailTags/emailTagPresses';
import { emailTagKinds } from '$lib/data/emailTags/emailTagRules';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const reading = await loadDocumentReading(reachOrganisationPage, event);
	const { document, pageOwner } = reading;
	const target = { kind: emailTagKinds.document, id: document.id };
	const emailsOnPage = await readEmailsOnPage(event.locals.supabase, pageOwner.owner.id, target);
	return { ...reading, ...emailsOnPage };
};

export const actions = {
	...signingPageActions(reachOrganisationPage),
	tagEmail: tagEmailPress,
	untagEmail: untagEmailPress
} satisfies Actions;
