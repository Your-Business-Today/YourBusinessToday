import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChaserDraft } from '$lib/data/books/chasers/chaserDraft';
import type { ChaseMethod } from '$lib/data/books/chases/chaseRules';
import { keepChase } from '$lib/server/books/chases/keepChase';
import { settleChaserDraft } from './keepChaserDraft';

const byEmail: ChaseMethod = 'email';

/** A chaser that has gone: the draft, the invoices still owed when it went, the day, and who sent it. */
export type SentChaser = { organisationId: string; draft: ChaserDraft; stillOwed: string[]; chasedOn: string; sentBy: string; sentByName: string };

/** Keeps the sent chaser on the chase register as an email chase of the invoices still owed, and marks the draft sent with it. */
export async function keepSentChaser(supabase: SupabaseClient, sent: SentChaser): Promise<void> {
	const { organisationId, draft, sentBy, sentByName } = sent;
	const note = `Chaser emailed to ${draft.sendTo}: ${draft.subject}`;
	const promise = { promisedAmount: null, promisedOn: null, nextChaseOn: draft.nextChaseOn };
	const chase = { customerId: draft.customerId, chasedOn: sent.chasedOn, method: byEmail, note, ...promise, invoiceIds: sent.stillOwed };
	const chaseId = await keepChase(supabase, { organisationId, chase, chasedBy: sentBy, chasedByName: sentByName });
	await settleChaserDraft(supabase, { organisationId, draftId: draft.id, settledBy: sentBy, settledByName: sentByName, chaseId });
}
