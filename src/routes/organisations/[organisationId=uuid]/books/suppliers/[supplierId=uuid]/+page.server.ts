import { error } from '@sveltejs/kit';
import { booksSuppliersPathOf } from '$lib/data/books/page/booksPaths';
import { readSupplierWithBills } from '$lib/server/books/suppliers/supplierBills';
import { pressing } from '$lib/server/books/presses/booksPress';
import { supplierPresses } from '$lib/server/books/presses/supplierPresses';
import { statementPresses } from '$lib/server/books/presses/statementPresses';
import { findStatements } from '$lib/server/books/statements/statementRecords';
import { ukToday } from '$lib/data/ukClock';
import { readCisStatementMonths } from '$lib/server/books/cis/cisOnPage';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	const supplier = await readSupplierWithBills(locals.supabase, booksOrganisation.id, params.supplierId);
	if (supplier === null) error(notFound, 'No supplier of that id is on the register');
	const [statements, cisMonths] = await Promise.all([
		findStatements(locals.supabase, booksOrganisation.id, supplier.id),
		readCisStatementMonths(locals.supabase, booksOrganisation.id, supplier.id)
	]);
	return { supplier, statements, cisMonths, suppliersHref: booksSuppliersPathOf(booksOrganisation.id), today: ukToday() };
};

export const actions = {
	changeSupplier: pressing(supplierPresses.changeSupplier),
	keepBill: pressing(supplierPresses.keepBill),
	keepCisSubcontractor: pressing(supplierPresses.keepCisSubcontractor),
	fileStatement: pressing(statementPresses.fileStatement)
} satisfies Actions;
