import type { SupabaseClient } from '@supabase/supabase-js';
import type { EmailDelivery } from '$lib/data/emailDelivery';
import type { DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import type { Account } from '$lib/server/accounts/accountRecord';
import type { Client } from '$lib/server/clients/clientRecord';
import { sendDocumentForSigning, ukToday } from '$lib/server/documentSigning/signingCommands';
import { drawQuotePdf } from '../quotePdf/drawQuotePdf';
import { findQuoteDocument } from '../quoteDocument';
import { companySendingRefusal } from '$lib/server/companyMail/sending/sendFromCompanyAddress';
import { keepQuotePdf } from './keepQuotePdf';
import { findQuoteSending, recordQuoteSending } from './quoteSendingRecords';
import { validateQuoteSending } from './validateQuoteSending';

/** Who sends whose quote: the organisation selling, the company on its register and the person sending. */
export type QuoteSender = { service: SupabaseClient; organisationId: string; organisationName: string; client: Client; account: Account };

/** A version sent: its number, the request the customer signs it by and whether the email with the link went. */
export type SentQuote = { version: number; request: DocumentSigningRequest; delivery: EmailDelivery | null };

/**
 * Sends the latest version of a company's quote to the person who accepts it, the one command the page and the
 * connector both run: the version is drawn as a PDF, kept on the organisation's documents and sent by a one-time link
 * that stays open until the day the quote stands until. A version is sent once; a change is a new version.
 */
export async function sendQuoteForAcceptance(sender: QuoteSender, input: Record<string, unknown>): Promise<SentQuote | string> {
	const { service, organisationId, organisationName, client, account } = sender;
	const document = await findQuoteDocument(service, organisationId, client, null);
	const { quote } = document;
	if (quote === null) return `No quote has been filed for ${client.name} yet, so there is nothing to send.`;
	const { id, version, validUntil } = quote;
	if ((await findQuoteSending(service, id)) !== null) return `Version ${version} was sent already. A change the customer asks for is a new version.`;
	const asked = validateQuoteSending(input, validUntil, ukToday());
	if (typeof asked === 'string') return asked;
	const refusal = await companySendingRefusal(service, organisationId);
	if (refusal !== null) return refusal;
	const bytes = await drawQuotePdf(document, quote);
	const kept = await keepQuotePdf(service, { organisationId, companyName: client.name, version, sentBy: account.id, bytes });
	const context = { supabase: service, document: kept, ownerName: organisationName, account };
	const sent = await sendDocumentForSigning(context, { ...asked, documentId: kept.id });
	if ('refusal' in sent) return sent.refusal;
	const { request, sendings } = sent;
	await recordQuoteSending(service, { leadQuoteId: id, documentId: kept.id, request }, account.id);
	const [sending] = sendings;
	return { version, request, delivery: sending === undefined ? null : sending.delivery };
}
