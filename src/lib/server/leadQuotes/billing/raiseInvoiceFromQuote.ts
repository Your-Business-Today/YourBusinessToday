import type { SupabaseClient } from '@supabase/supabase-js';
import { validateRecordId } from '$lib/data/isUuid';
import { isAnythingRaised, quoteBillingPlanOf } from '$lib/data/quotes/quoteBillingPlan';
import { quoteStandingOf, quoteStandings } from '$lib/data/quotes/quoteStanding';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import type { Client } from '$lib/server/clients/clientRecord';
import { ukToday } from '$lib/server/documentSigning/signingCommands';
import { readLeadQuote } from '../readLeadQuote';
import { findQuoteSending } from '../sending/quoteSendingRecords';
import { claimQuoteInvoicing, releaseQuoteInvoicing } from './quoteInvoicingClaims';
import { findQuoteInvoicing } from './quoteInvoicingRecords';
import { incomeAccountRefusal, needingAccountRefusal, notAcceptedRefusal, nothingToRaise, raisedAlreadyRefusal } from './quoteBillingRefusals';
import { raiseQuoteBilling, type QuoteBilling, type RaisedBilling } from './raiseQuoteBilling';

/** Who raises the billing of which company's accepted quote, in whose books. */
export type QuoteBillingAsked = { supabase: SupabaseClient; organisationId: string; client: Client; raisedBy: string | null };

/** What was raised, and the lines nothing raised, by name. */
export type RaisedFromQuote = RaisedBilling & { version: number; notRaised: string[] };

function fallbackAccountOf(given: unknown): string | null | undefined {
	if (given === undefined || given === null || given === '') return null;
	const isRecordId = typeof given === 'string' && validateRecordId('incomeAccountId', given) === null;
	return isRecordId ? given : undefined;
}

/**
 * Raises the latest version's billing once the customer has signed it, the one command the acceptance, the page and
 * the connector all run: a draft invoice of its one-off lines and a schedule for each period its repeating lines are
 * charged, to the customer that stands for the company. A version raises once; answers why when it raises nothing.
 */
export async function raiseInvoiceFromQuote(asked: QuoteBillingAsked, input: Record<string, unknown>): Promise<RaisedFromQuote | string> {
	const { supabase, organisationId, client, raisedBy } = asked;
	const quote = await readLeadQuote(supabase, client.id);
	if (quote === null) return `No quote has been filed for ${client.name} yet.`;
	const { id: leadQuoteId, version, lines } = quote;
	const sending = await findQuoteSending(supabase, leadQuoteId);
	const standing = quoteStandingOf(sending === null ? null : sending.request, ukToday());
	if (sending === null || standing !== quoteStandings.accepted) return notAcceptedRefusal(version, standing);
	const invoicing = await findQuoteInvoicing(supabase, leadQuoteId);
	if (invoicing !== null) return raisedAlreadyRefusal(version, invoicing);
	const fallback = fallbackAccountOf(input.incomeAccountId);
	if (fallback === undefined) return incomeAccountRefusal;
	const plan = quoteBillingPlanOf(lines, fallback);
	if (plan.needingAccount.length > 0) return needingAccountRefusal(plan.needingAccount);
	if (!isAnythingRaised(plan)) return nothingToRaise;
	const invoicingId = await claimQuoteInvoicing(supabase, { leadQuoteId, organisationId, raisedBy });
	if (invoicingId === null) return raisedAlreadyRefusal(version, null);
	const { request } = sending;
	const [accepter] = request.signers;
	const billing: QuoteBilling = { supabase, organisationId, client, quote, accepter, invoicingId };
	const raised = await raiseOrRelease(billing, plan);
	if (typeof raised === 'string') return raised;
	return { ...raised, version, notRaised: plan.notRaised };
}

async function raiseOrRelease(billing: QuoteBilling, plan: Parameters<typeof raiseQuoteBilling>[1]): Promise<RaisedBilling | string> {
	try {
		return await raiseQuoteBilling(billing, plan);
	} catch (failure) {
		const { supabase, invoicingId, quote } = billing;
		const made = await findQuoteInvoicing(supabase, quote.id);
		const isNothingMade = made === null || (made.invoiceId === null && made.schedules.length === 0);
		if (isNothingMade) await releaseQuoteInvoicing(supabase, invoicingId);
		if (failure instanceof BooksRefusal) return isNothingMade ? failure.message : `Part was raised, then: ${failure.message}`;
		throw failure;
	}
}
