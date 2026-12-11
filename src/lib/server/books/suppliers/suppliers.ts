import type { SupabaseClient } from '@supabase/supabase-js';
import { validateRecordId } from '$lib/data/isUuid';
import type { Supplier } from '$lib/data/books/suppliers/supplierRegister';
import type { SupplierGroup } from '$lib/data/books/suppliers/supplierRules';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';

export const suppliersTable = 'books_suppliers';

const uniqueViolation = '23505';

type SupplierRow = { id: string; name: string; supplier_group: SupplierGroup; email: string };

const supplierColumns = 'id, name, supplier_group, email';

const fromSupplierRow = (row: SupplierRow): Supplier => ({ id: row.id, name: row.name, group: row.supplier_group, email: row.email });

/** Every supplier on the organisation's register, by name; none before 0341 has run. */
export async function findSuppliers(supabase: SupabaseClient, organisationId: string): Promise<Supplier[]> {
	const { data, error } = await supabase.from(suppliersTable).select(supplierColumns).eq('organisation_id', organisationId).order('name');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as SupplierRow[]).map(fromSupplierRow);
}

/** The supplier with that id on the organisation's register, or a refusal naming where to find one. */
export async function findSupplier(supabase: SupabaseClient, organisationId: string, supplierId: unknown): Promise<Supplier> {
	const id = String(supplierId ?? '');
	refuseWhen(validateRecordId('supplierId', id));
	const query = supabase.from(suppliersTable).select(supplierColumns).eq('organisation_id', organisationId);
	const { data, error } = await query.eq('id', id).maybeSingle();
	if (error) throw error;
	if (data === null) throw new BooksRefusal(`No supplier ${id} is on this organisation's register; list_suppliers lists them.`);
	return fromSupplierRow(data as SupplierRow);
}

/** Puts a new supplier on the register, or refuses one whose name is there already. */
export async function addSupplier(supabase: SupabaseClient, organisationId: string, supplier: Omit<Supplier, 'id'>): Promise<Supplier> {
	const row = { organisation_id: organisationId, name: supplier.name, supplier_group: supplier.group, email: supplier.email };
	const { data, error } = await supabase.from(suppliersTable).insert(row).select(supplierColumns).single();
	const isTaken = error?.code === uniqueViolation;
	if (isTaken) throw new BooksRefusal(`${supplier.name} is on the register already; change_supplier changes its group or email.`);
	if (error) throw error;
	return fromSupplierRow(data as SupplierRow);
}

/** Changes a supplier's group or email; its name stays, since its costs keep it by name. */
export async function changeSupplier(supabase: SupabaseClient, supplier: Supplier, organisationId: string): Promise<void> {
	const change = { supplier_group: supplier.group, email: supplier.email };
	const { error } = await supabase.from(suppliersTable).update(change).eq('organisation_id', organisationId).eq('id', supplier.id);
	if (error) throw error;
}
