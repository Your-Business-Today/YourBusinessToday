import type { SupabaseClient } from '@supabase/supabase-js';
import { sumMoney } from '$lib/data/books/money';
import { supplierNameKey, type Supplier, type SupplierBill, type SupplierWithBills } from '$lib/data/books/suppliers/supplierRegister';
import type { CisRegistration } from '$lib/data/books/cis/cisRegistration';
import { findExpenses, type Expense } from '$lib/server/books/expenses';
import { findCisRegistrations } from '$lib/server/books/cis/cisRegistrations';
import { billOf, findBills } from './bills';
import { findSuppliers } from './suppliers';

const everyCost = false;

type SupplierRecords = { expenses: Expense[]; bills: Awaited<ReturnType<typeof findBills>>; registrations: Map<string, CisRegistration> };

function billsOfSupplier(supplier: Supplier, { expenses, bills, registrations }: SupplierRecords): SupplierWithBills {
	const key = supplierNameKey(supplier.name);
	const own = expenses.filter((expense) => supplierNameKey(expense.supplier) === key);
	const supplierBills: SupplierBill[] = own.map((expense) => ({
		expenseId: expense.id,
		expenseDate: expense.expenseDate,
		description: expense.description,
		amount: expense.amount,
		paidOn: expense.paidOn,
		...billOf(bills, expense.id)
	}));
	const unpaid = supplierBills.filter((bill) => bill.paidOn === null).map((bill) => bill.amount);
	const cis = registrations.get(supplier.id) ?? null;
	return { ...supplier, bills: supplierBills, billCount: supplierBills.length, owed: sumMoney(unpaid), cis };
}

/** Every supplier on the register with the bills kept against it, by name, what is still owed to each and its CIS standing. */
export async function findSuppliersWithBills(supabase: SupabaseClient, organisationId: string): Promise<SupplierWithBills[]> {
	const [suppliers, expenses, registrations] = await Promise.all([
		findSuppliers(supabase, organisationId),
		findExpenses(supabase, organisationId, everyCost),
		findCisRegistrations(supabase, organisationId)
	]);
	const bills = await findBills(supabase, organisationId, expenses.map((expense) => expense.id));
	return suppliers.map((supplier) => billsOfSupplier(supplier, { expenses, bills, registrations }));
}

/** One supplier with its bills, or null when the register holds no supplier with that id. */
export async function readSupplierWithBills(supabase: SupabaseClient, organisationId: string, supplierId: string): Promise<SupplierWithBills | null> {
	const register = await findSuppliersWithBills(supabase, organisationId);
	return register.find((supplier) => supplier.id === supplierId) ?? null;
}
