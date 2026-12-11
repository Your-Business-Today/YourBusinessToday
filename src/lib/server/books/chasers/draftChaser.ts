import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChaserDraftInput } from '$lib/data/books/chasers/chaserDraft';
import { readChaserDraftInput } from '$lib/data/books/chasers/chaserDraftInput';
import { chaserRefusals } from '$lib/data/books/chasers/chaserRules';
import { chaseRefusals } from '$lib/data/books/chases/chaseRules';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { readCustomerDebts } from '$lib/server/books/agedDebts/readCustomerDebts';
import { keepChaserDraft } from './keepChaserDraft';

/** A chaser drafted: whose books, the fields as given and who drafted it. */
export type ChaserDrafted = { organisationId: string; fields: Record<string, unknown>; accountId: string };

/** Keeps a chaser for a person to send, against invoices the customer still owes, to the address given or the customer's email. */
export async function draftChaser(supabase: SupabaseClient, drafted: ChaserDrafted): Promise<{ draftId: string; sendTo: string; customerName: string }> {
	const read = readChaserDraftInput(drafted.fields);
	refuseWhen(typeof read === 'string' ? read : null);
	const chaser = read as ChaserDraftInput;
	const { organisationId, accountId } = drafted;
	const { customer, debts } = await readCustomerDebts(supabase, organisationId, chaser.customerId);
	const owedIds = new Set(debts.invoices.map((invoice) => invoice.invoiceId));
	const isEveryInvoiceOwed = chaser.invoiceIds.every((invoiceId) => owedIds.has(invoiceId));
	if (!isEveryInvoiceOwed) throw new BooksRefusal(chaseRefusals.invoiceNotOwed);
	const sendTo = chaser.sendTo ?? customer.email;
	refuseWhen(sendTo === '' ? chaserRefusals.noRecipient : null);
	const draftedByName = await getDisplayNameOf(supabase, accountId);
	const draftId = await keepChaserDraft(supabase, { ...chaser, organisationId, sendTo, draftedBy: accountId, draftedByName });
	return { draftId, sendTo, customerName: debts.customerName };
}
