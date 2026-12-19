import type { SupabaseClient } from '@supabase/supabase-js';
import type { EmailTagKind, EmailTagTarget } from '$lib/data/emailTags/emailTagRules';

type TagHome = { tagColumn: string; table: string; organisationColumn: string; nameColumn: string };

/** Where each kind of tagged thing is kept, the column that names its organisation, and the tag column that points at it. */
export const emailTagHomes: Record<EmailTagKind, TagHome> = {
	document: { tagColumn: 'document_id', table: 'project_documents', organisationColumn: 'organisation_id', nameColumn: 'title' },
	brain_page: { tagColumn: 'brain_page_id', table: 'business_brain_pages', organisationColumn: 'organisation_id', nameColumn: 'title' },
	customer: { tagColumn: 'books_customer_id', table: 'books_customers', organisationColumn: 'organisation_id', nameColumn: 'name' },
	supplier: { tagColumn: 'books_supplier_id', table: 'books_suppliers', organisationColumn: 'organisation_id', nameColumn: 'name' },
	lead: { tagColumn: 'client_id', table: 'clients', organisationColumn: 'kept_by_organisation_id', nameColumn: 'name' }
};

/** The name of the thing an email would be tagged to, or null when the organisation holds no such thing. */
export async function findTagTargetName(supabase: SupabaseClient, organisationId: string, target: EmailTagTarget): Promise<string | null> {
	const home = emailTagHomes[target.kind];
	const { data, error } = await supabase
		.from(home.table)
		.select(home.nameColumn)
		.eq('id', target.id)
		.eq(home.organisationColumn, organisationId)
		.maybeSingle();
	if (error) throw error;
	const row = data as Record<string, string> | null;
	if (row === null) return null;
	return row[home.nameColumn];
}
