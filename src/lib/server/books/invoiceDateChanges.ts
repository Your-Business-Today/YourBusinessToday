import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

/** One change of an invoice's date, as its history keeps it: the dates before and after, who changed them and when. */
export type InvoiceDateChange = {
	previousIssueDate: string;
	newIssueDate: string;
	previousDueDate: string;
	newDueDate: string;
	changedByName: string;
	changedAt: string;
};

type DateChangeRow = {
	previous_issue_date: string;
	new_issue_date: string;
	previous_due_date: string;
	new_due_date: string;
	changed_by_name: string;
	changed_at: string;
};

export const invoiceDateChangesTable = 'books_invoice_date_changes';

const dateChangeColumns = 'id, previous_issue_date, new_issue_date, previous_due_date, new_due_date, changed_by_name, changed_at';

/** Every change of the invoice's date, the earliest first; none until migration 0328 has run. */
export async function findInvoiceDateChanges(supabase: SupabaseClient, organisationId: string, invoiceId: string): Promise<InvoiceDateChange[]> {
	const { data, error } = await supabase
		.from(invoiceDateChangesTable)
		.select(dateChangeColumns)
		.eq('organisation_id', organisationId)
		.eq('invoice_id', invoiceId)
		.order('changed_at')
		.order('id');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return ((data ?? []) as unknown as DateChangeRow[]).map(fromDateChangeRow);
}

function fromDateChangeRow(row: DateChangeRow): InvoiceDateChange {
	return {
		previousIssueDate: row.previous_issue_date,
		newIssueDate: row.new_issue_date,
		previousDueDate: row.previous_due_date,
		newDueDate: row.new_due_date,
		changedByName: row.changed_by_name,
		changedAt: row.changed_at
	};
}
