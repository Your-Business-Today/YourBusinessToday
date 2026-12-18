import type { SupabaseClient } from '@supabase/supabase-js';
import { mailHandleRefusals, validateMailHandle, type MailHandle } from '$lib/data/mailHandles/mailHandleRules';
import { handleTaken, insertMailHandle, readMailHandle, updateMailHandle } from './mailHandleRecord';

/** Who acts on which organisation's handle; the gate that they manage it, or are staff, is the caller's. */
export type HandleChooser = { organisationId: string; accountId: string };

type HandleOutcome = MailHandle | { refusal: string };

/** Chooses the organisation's handle once, the one command the Mailboxes page and choose_mail_handle both run. */
export async function chooseMailHandle(supabase: SupabaseClient, chooser: HandleChooser, given: unknown): Promise<HandleOutcome> {
	const handle = validateMailHandle(given);
	if (typeof handle !== 'string') return handle;
	const held = await readMailHandle(supabase, chooser.organisationId);
	if (held !== null) return { refusal: mailHandleRefusals.alreadyChosen };
	const chosen = await insertMailHandle(supabase, chooser.organisationId, handle, chooser.accountId);
	if (chosen === handleTaken) return { refusal: mailHandleRefusals.taken };
	return chosen;
}

/** Changes a handle already chosen, staff only: the one command the Mailboxes page and change_mail_handle both run. */
export async function changeMailHandle(supabase: SupabaseClient, changer: HandleChooser & { isStaff: boolean }, given: unknown): Promise<HandleOutcome> {
	if (!changer.isStaff) return { refusal: mailHandleRefusals.notStaff };
	const handle = validateMailHandle(given);
	if (typeof handle !== 'string') return handle;
	const held = await readMailHandle(supabase, changer.organisationId);
	if (held === null) return { refusal: mailHandleRefusals.noneChosen };
	const changed = await updateMailHandle(supabase, changer.organisationId, handle, changer.accountId);
	if (changed === handleTaken) return { refusal: mailHandleRefusals.taken };
	return changed;
}
