import { error } from '@sveltejs/kit';
import { booksSuppliersPathOf } from '$lib/data/books/page/booksPaths';
import { readSupplierWithBills } from '$lib/server/books/suppliers/supplierBills';
import { pressing } from '$lib/server/books/presses/booksPress';
import { supplierPresses } from '$lib/server/books/presses/supplierPresses';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	const supplier = await readSupplierWithBills(locals.supabase, booksOrganisation.id, params.supplierId);
	if (supplier === null) error(notFound, 'No supplier of that id is on the register');
	return { supplier, suppliersHref: booksSuppliersPathOf(booksOrganisation.id) };
};

export const actions = {
	changeSupplier: pressing(supplierPresses.changeSupplier),
	keepBill: pressing(supplierPresses.keepBill)
} satisfies Actions;
