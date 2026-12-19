import { readCustomerChasesOnPage } from '$lib/server/books/chases/customerChasesOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { chasePresses } from '$lib/server/books/presses/chasePresses';
import { chaserPresses } from '$lib/server/books/presses/chaserPresses';
import { readEmailsOnPage } from '$lib/server/emailTags/emailsOnPage';
import { tagEmailPress, untagEmailPress } from '$lib/server/emailTags/emailTagPresses';
import { unfileEmailPress } from '$lib/server/filedEmails/unfileEmailPress';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	const [chasesOnPage, emailsOnPage] = await Promise.all([
		readCustomerChasesOnPage(locals, booksOrganisation.id, params.customerId),
		readEmailsOnPage(locals.supabase, booksOrganisation.id, { kind: 'customer', id: params.customerId })
	]);
	return { ...chasesOnPage, ...emailsOnPage };
};

export const actions = {
	recordChase: pressing(chasePresses.recordChase),
	holdInvoice: pressing(chasePresses.holdInvoice),
	releaseHold: pressing(chasePresses.releaseHold),
	draftChaser: pressing(chaserPresses.draftChaser),
	sendChaser: pressing(chaserPresses.sendChaser),
	withdrawChaser: pressing(chaserPresses.withdrawChaser),
	unfileEmail: unfileEmailPress,
	tagEmail: tagEmailPress,
	untagEmail: untagEmailPress
} satisfies Actions;
