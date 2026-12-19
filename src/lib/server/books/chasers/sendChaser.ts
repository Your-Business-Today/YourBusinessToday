import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import type { ChaserDraft } from '$lib/data/books/chasers/chaserDraft';
import { chaserRefusals, draftedChaser } from '$lib/data/books/chasers/chaserRules';
import type { CustomerStatement } from '$lib/data/books/agedDebts/customerStatement';
import { validateRecordId } from '$lib/data/isUuid';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { customerStatementAttachmentOf } from '$lib/server/books/agedDebts/customerStatementAttachment';
import { readCustomerStatement } from '$lib/server/books/agedDebts/readCustomerStatement';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findInvoicePrefix } from '$lib/server/books/chases/invoicePrefix';
import { sellersCopyOf } from '$lib/server/books/sellersCopy';
import { accountsSenderFor } from '$lib/server/email/accountsSender';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { companySendingKinds } from '$lib/data/companyMail/companySending';
import { companySendingRefusal, sendFromCompanyAddress } from '$lib/server/companyMail/sending/sendFromCompanyAddress';
import { findChaserDrafts } from './chaserRecords';
import { keepSentChaser } from './keepSentChaser';

/** Which chaser to send, from whose books, and who pressed send. */
export type ChaserSending = { organisationId: string; draftId: unknown; accountId: string };

/** What became of the email: where it went, the copy kept, the customer and whether it went. */
export type ChaserSendingOutcome = { sentTo: string; copiedTo: string | null; customerName: string; delivery: EmailDelivery };

/** The chaser still waiting to send, or a refusal naming why it cannot be. */
export async function findWaitingChaser(supabase: SupabaseClient, organisationId: string, draftId: unknown): Promise<ChaserDraft> {
	const id = String(draftId ?? '');
	refuseWhen(validateRecordId('draftId', id));
	const invoicePrefix = await findInvoicePrefix(supabase, organisationId);
	const [draft] = await findChaserDrafts(supabase, organisationId, { draftId: id, customerId: null, invoicePrefix });
	if (draft === undefined) throw new BooksRefusal(`No chaser ${id} is in this organisation's books; list_chaser_drafts lists those waiting.`);
	refuseWhen(draft.status === draftedChaser ? null : chaserRefusals.notDrafted);
	return draft;
}

async function chaserEmailOf(draft: ChaserDraft, statement: CustomerStatement): Promise<TransactionalEmail> {
	const { seller } = statement;
	const attachments = [await customerStatementAttachmentOf(statement)];
	return { from: accountsSenderFor(seller), to: draft.sendTo, subject: draft.subject, text: draft.body, attachments, ...sellersCopyOf(seller) };
}

/**
 * Emails a drafted chaser from the company's own address, else the accounts mailbox in the seller's name, with the
 * customer's statement attached, and, once it has gone, keeps it on the chase register against the invoices still owed
 * and marks it sent.
 */
export async function sendChaser(supabase: SupabaseClient, sending: ChaserSending): Promise<ChaserSendingOutcome> {
	const { organisationId, accountId } = sending;
	const draft = await findWaitingChaser(supabase, organisationId, sending.draftId);
	const statement = await readCustomerStatement(supabase, organisationId, draft.customerId);
	const { debts } = statement;
	const owedIds = new Set(debts.invoices.map((invoice) => invoice.invoiceId));
	const stillOwed = draft.invoiceIds.filter((invoiceId) => owedIds.has(invoiceId));
	refuseWhen(stillOwed.length === 0 ? chaserRefusals.nothingStillOwed : null);
	refuseWhen(await companySendingRefusal(supabase, organisationId));
	const email = await chaserEmailOf(draft, statement);
	const { seller } = statement;
	const delivery = await sendFromCompanyAddress(supabase, { organisationId, senderName: seller.name, kind: companySendingKinds.chaser, email });
	const outcome = { sentTo: draft.sendTo, copiedTo: email.bcc ?? null, customerName: debts.customerName, delivery };
	if (delivery !== emailDeliveries.sent) return outcome;
	const sentByName = await getDisplayNameOf(supabase, accountId);
	await keepSentChaser(supabase, { organisationId, draft, stillOwed, chasedOn: statement.asAt, sentBy: accountId, sentByName });
	return outcome;
}
