import { error } from '@sveltejs/kit';
import { booksSuppliersPathOf } from '$lib/data/books/page/booksPaths';
import { readSupplierWithBills } from '$lib/server/books/suppliers/supplierBills';
import { pressing } from '$lib/server/books/presses/booksPress';
import { supplierPresses } from '$lib/server/books/presses/supplierPresses';
import { statementPresses } from '$lib/server/books/presses/statementPresses';
import { findStatements } from '$lib/server/books/statements/statementRecords';
import { ukToday } from '$lib/data/ukClock';
import { readMonthsPaidTo } from '$lib/server/books/cis/cisOnPage';
import { readCisVerificationOnPage } from '$lib/server/books/cis/cisVerificationOnPage';
import { readEmailsOnPage } from '$lib/server/emailTags/emailsOnPage';
import { tagEmailPress, untagEmailPress } from '$lib/server/emailTags/emailTagPresses';
import { unfileEmailPress } from '$lib/server/filedEmails/unfileEmailPress';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	const supplier = await readSupplierWithBills(locals.supabase, booksOrganisation.id, params.supplierId);
	if (supplier === null) error(notFound, 'No supplier of that id is on the register');
	const [statements, cisMonths, emailsOnPage, hmrcVerification] = await Promise.all([
		findStatements(locals.supabase, booksOrganisation.id, supplier.id),
		readMonthsPaidTo(locals.supabase, booksOrganisation.id, supplier.id),
		readEmailsOnPage(locals.supabase, booksOrganisation.id, { kind: 'supplier', id: supplier.id }),
		readCisVerificationOnPage(locals.supabase, booksOrganisation.id, supplier.id)
	]);
	return { supplier, statements, cisMonths, ...emailsOnPage, hmrcVerification, suppliersHref: booksSuppliersPathOf(booksOrganisation.id), today: ukToday() };
};

export const actions = {
	changeSupplier: pressing(supplierPresses.changeSupplier),
	keepBill: pressing(supplierPresses.keepBill),
	keepCisSubcontractor: pressing(supplierPresses.keepCisSubcontractor),
	verifySubcontractorWithHmrc: pressing(supplierPresses.verifySubcontractorWithHmrc),
	checkSubcontractorVerificationWithHmrc: pressing(supplierPresses.checkSubcontractorVerificationWithHmrc),
	fileStatement: pressing(statementPresses.fileStatement),
	unfileEmail: unfileEmailPress,
	tagEmail: tagEmailPress,
	untagEmail: untagEmailPress
} satisfies Actions;
