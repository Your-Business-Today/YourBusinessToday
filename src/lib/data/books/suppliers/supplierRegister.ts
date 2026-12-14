import type { CisRegistration } from '$lib/data/books/cis/cisRegistration';
import type { SupplierGroup } from './supplierRules';

/** One supplier on the register. */
export type Supplier = { id: string; name: string; group: SupplierGroup; email: string };

/** The bill behind one cost: the supplier's reference, the day it falls due and a link to the bill itself. */
export type BillDetails = { reference: string; dueOn: string | null; fileUrl: string };

/** One cost from a supplier, read as its bill. */
export type SupplierBill = BillDetails & {
	expenseId: string;
	expenseDate: string;
	description: string;
	amount: number;
	paidOn: string | null;
};

/** A supplier with every bill kept against it, newest first, what is still owed to it, and its CIS standing if it has one. */
export type SupplierWithBills = Supplier & { bills: SupplierBill[]; billCount: number; owed: number; cis: CisRegistration | null };

export const noBillDetails: BillDetails = { reference: '', dueOn: null, fileUrl: '' };

/** The key a supplier's name is matched by, as the register keeps each name once. */
export function supplierNameKey(name: string): string {
	return name.trim().toLowerCase();
}
