import type { SupabaseClient } from '@supabase/supabase-js';
import { quoteSendingShownOf, type QuoteSending, type QuoteSendingShown } from '$lib/data/quotes/quoteSending';
import { ukToday } from '$lib/server/documentSigning/signingCommands';
import { parseSigningRequest, signingRequestColumns } from '$lib/server/documentSigning/signingRecords';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const quoteSendingTable = 'lead_quote_sendings';

const sendingColumns = `lead_quote_id, document_id, document_signing_requests (${signingRequestColumns})`;

type SendingRow = { lead_quote_id: string; document_id: string; document_signing_requests: Record<string, unknown> };

function parseQuoteSending(row: SendingRow): QuoteSending {
	const { lead_quote_id: leadQuoteId, document_id: documentId, document_signing_requests: request } = row;
	return { leadQuoteId, documentId, request: parseSigningRequest(request) };
}

/** How each of the versions named was sent, by the version's id; a version never sent has no entry. */
export async function readQuoteSendings(supabase: SupabaseClient, leadQuoteIds: string[]): Promise<Map<string, QuoteSending>> {
	const sendings = new Map<string, QuoteSending>();
	if (leadQuoteIds.length === 0) return sendings;
	const { data, error } = await supabase.from(quoteSendingTable).select(sendingColumns).in('lead_quote_id', leadQuoteIds);
	if (isSchemaNotYetMigrated(error)) return sendings;
	if (error !== null) throw error;
	for (const row of (data ?? []) as unknown as SendingRow[]) sendings.set(row.lead_quote_id, parseQuoteSending(row));
	return sendings;
}

/** How one version was sent, or null when it never was. */
export async function findQuoteSending(supabase: SupabaseClient, leadQuoteId: string): Promise<QuoteSending | null> {
	const sendings = await readQuoteSendings(supabase, [leadQuoteId]);
	return sendings.get(leadQuoteId) ?? null;
}

/** Where one version stands with the customer today, as a person reads it. */
export async function readQuoteSendingShown(supabase: SupabaseClient, leadQuoteId: string): Promise<QuoteSendingShown> {
	return quoteSendingShownOf(await findQuoteSending(supabase, leadQuoteId), ukToday());
}

/** Keeps which document and which request a version was sent by. */
export async function recordQuoteSending(supabase: SupabaseClient, sending: QuoteSending, sentBy: string): Promise<void> {
	const { leadQuoteId, documentId, request } = sending;
	const row = { lead_quote_id: leadQuoteId, document_id: documentId, signing_request_id: request.id, sent_by: sentBy };
	const { error } = await supabase.from(quoteSendingTable).insert(row);
	if (error !== null) throw error;
}
