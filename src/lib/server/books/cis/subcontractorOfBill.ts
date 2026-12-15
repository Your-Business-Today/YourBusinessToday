import type { SupabaseClient } from '@supabase/supabase-js';
import type { CisRegistration } from '$lib/data/books/cis/cisRegistration';
import { supplierNameKey, type Supplier } from '$lib/data/books/suppliers/supplierRegister';
import { findSuppliers } from '$lib/server/books/suppliers/suppliers';
import { findCisRegistrations } from './cisRegistrations';

/** Who a bill is from on the supplier register, and its CIS standing if it has one. */
export type BillSubcontractor = { supplier: Supplier | null; registration: CisRegistration | null };

/** The supplier a bill is from, matched by name as the register keeps it, with its CIS standing. */
export async function findSubcontractorOfBill(supabase: SupabaseClient, organisationId: string, supplierName: string): Promise<BillSubcontractor> {
	const [suppliers, registrations] = await Promise.all([findSuppliers(supabase, organisationId), findCisRegistrations(supabase, organisationId)]);
	const key = supplierNameKey(supplierName);
	const supplier = suppliers.find((candidate) => supplierNameKey(candidate.name) === key) ?? null;
	const registration = supplier === null ? null : (registrations.get(supplier.id) ?? null);
	return { supplier, registration };
}
