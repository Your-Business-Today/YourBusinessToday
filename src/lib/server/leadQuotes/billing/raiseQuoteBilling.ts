import type { SupabaseClient } from '@supabase/supabase-js';
import type { LeadQuote } from '$lib/data/leadQuoteRules';
import type { QuoteBillingPlan } from '$lib/data/quotes/quoteBillingPlan';
import { quoteScheduleSettings } from '$lib/data/quotes/quoteScheduleSettings';
import type { SignerNamed } from '$lib/projectDocuments/signing/documentSigning';
import { createBillingSchedule } from '$lib/server/books/createBillingSchedule';
import { draftInvoice } from '$lib/server/books/draftInvoice';
import { ukToday } from '$lib/server/documentSigning/signingCommands';
import type { Client } from '$lib/server/clients/clientRecord';
import { recordInvoicingInvoice, recordInvoicingSchedule } from './quoteInvoicingClaims';
import { findOrAddQuoteCustomer } from './quoteCustomer';

/** One accepted version being raised: in whose books, for which company, accepted by whom, under which claim. */
export type QuoteBilling = {
	supabase: SupabaseClient;
	organisationId: string;
	client: Client;
	quote: LeadQuote;
	accepter: SignerNamed;
	invoicingId: string;
};

/** What was raised: the invoice drafted, when there were one-off lines, and every schedule set up. */
export type RaisedBilling = { invoiceId: string | null; scheduleIds: string[] };

async function draftQuoteInvoice(billing: QuoteBilling, customerId: string, plan: QuoteBillingPlan): Promise<string | null> {
	const { supabase, organisationId, quote } = billing;
	const { invoiceLines: lines } = plan;
	if (lines.length === 0) return null;
	const reference = `Quote v${quote.version}`;
	return draftInvoice(supabase, organisationId, { customerId, reference, notes: quote.title, lines });
}

async function setUpSchedules(billing: QuoteBilling, customerId: string, plan: QuoteBillingPlan): Promise<string[]> {
	const { supabase, organisationId, quote, invoicingId } = billing;
	const { title, version } = quote;
	const scheduleIds: string[] = [];
	for (const { frequency, lines } of plan.schedules) {
		const settings = quoteScheduleSettings(title, version, frequency, ukToday());
		const scheduleId = await createBillingSchedule(supabase, organisationId, { customerId, ...settings, lines });
		await recordInvoicingSchedule(supabase, invoicingId, scheduleId);
		scheduleIds.push(scheduleId);
	}
	return scheduleIds;
}

/**
 * Raises what the plan holds under a claim already made: the customer that stands for the company, the draft invoice
 * of the one-off lines and a schedule for each period the repeating lines are charged, each kept on the claim as made.
 */
export async function raiseQuoteBilling(billing: QuoteBilling, plan: QuoteBillingPlan): Promise<RaisedBilling> {
	const { supabase, organisationId, client, accepter, invoicingId } = billing;
	const customerId = await findOrAddQuoteCustomer(supabase, organisationId, client, accepter);
	const invoiceId = await draftQuoteInvoice(billing, customerId, plan);
	await recordInvoicingInvoice(supabase, invoicingId, { customerId, invoiceId });
	const scheduleIds = await setUpSchedules(billing, customerId, plan);
	return { invoiceId, scheduleIds };
}
