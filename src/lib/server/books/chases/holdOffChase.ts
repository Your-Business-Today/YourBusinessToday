import type { SupabaseClient } from '@supabase/supabase-js';
import { chaseLimits, chaseRefusals } from '$lib/data/books/chases/chaseRules';
import { validateRecordId } from '$lib/data/isUuid';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { readAgedDebts } from '$lib/server/books/agedDebts/readAgedDebts';
import { findOpenHolds, keepHold, keepRelease } from './chaseHoldRecords';

/** A hold or a release asked for: whose books, which invoice, why (for a hold) and who asks. */
export type HoldAsked = { organisationId: string; invoiceId: unknown; reason?: unknown; accountId: string };

function reasonOf(given: unknown): string {
	const reason = String(given ?? '').trim();
	refuseWhen(reason === '' ? chaseRefusals.noReason : null);
	refuseWhen(reason.length > chaseLimits.longestReason ? chaseRefusals.reasonTooLong : null);
	return reason;
}

async function owedInvoiceIdOf(supabase: SupabaseClient, organisationId: string, invoiceId: unknown): Promise<string> {
	const id = String(invoiceId ?? '');
	refuseWhen(validateRecordId('invoiceId', id));
	const { customers } = await readAgedDebts(supabase, organisationId);
	const isOwed = customers.some((customer) => customer.invoices.some((invoice) => invoice.invoiceId === id));
	if (!isOwed) throw new BooksRefusal("That invoice is not one still owed in this organisation's books; read_aged_debts lists who owes what.");
	return id;
}

/** Holds an unpaid invoice off chase with the reason, refusing one held already. */
export async function holdInvoiceOffChase(supabase: SupabaseClient, asked: HoldAsked): Promise<void> {
	const reason = reasonOf(asked.reason);
	const { organisationId, accountId } = asked;
	const invoiceId = await owedInvoiceIdOf(supabase, organisationId, asked.invoiceId);
	const holds = await findOpenHolds(supabase, organisationId);
	if (holds.some((hold) => hold.invoiceId === invoiceId)) throw new BooksRefusal(chaseRefusals.alreadyHeld);
	const heldByName = await getDisplayNameOf(supabase, accountId);
	await keepHold(supabase, { organisationId, invoiceId, reason, heldBy: accountId, heldByName });
}

/** Ends the hold on an invoice so it is chased again, keeping the hold on the record. */
export async function releaseChaseHold(supabase: SupabaseClient, asked: HoldAsked): Promise<void> {
	const invoiceId = String(asked.invoiceId ?? '');
	refuseWhen(validateRecordId('invoiceId', invoiceId));
	const releasedByName = await getDisplayNameOf(supabase, asked.accountId);
	const isReleased = await keepRelease(supabase, asked.organisationId, { invoiceId, releasedBy: asked.accountId, releasedByName });
	if (!isReleased) throw new BooksRefusal(chaseRefusals.notHeld);
}
