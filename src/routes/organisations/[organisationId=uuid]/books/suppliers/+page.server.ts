import { findSuppliersWithBills } from '$lib/server/books/suppliers/supplierBills';
import { pressing } from '$lib/server/books/presses/booksPress';
import { supplierPresses } from '$lib/server/books/presses/supplierPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	return { suppliers: await findSuppliersWithBills(locals.supabase, booksOrganisation.id) };
};

export const actions = { addSupplier: pressing(supplierPresses.addSupplier) } satisfies Actions;
