import type { SupabaseClient } from '@supabase/supabase-js';
import { chaserRefusals } from '$lib/data/books/chasers/chaserRules';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { settleChaserDraft } from './keepChaserDraft';
import { findWaitingChaser } from './sendChaser';

/** Withdraws a chaser still waiting to send, keeping who withdrew it and when. */
export async function withdrawChaser(supabase: SupabaseClient, asked: { organisationId: string; draftId: unknown; accountId: string }): Promise<void> {
	const { organisationId, accountId } = asked;
	const draft = await findWaitingChaser(supabase, organisationId, asked.draftId);
	const settledByName = await getDisplayNameOf(supabase, accountId);
	const isWithdrawn = await settleChaserDraft(supabase, { organisationId, draftId: draft.id, settledBy: accountId, settledByName, chaseId: null });
	refuseWhen(isWithdrawn ? null : chaserRefusals.notDrafted);
}
