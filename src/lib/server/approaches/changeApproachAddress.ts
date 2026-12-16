import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from './approachRecord';
import { discussionKinds } from '$lib/data/approachDiscussion/discussionRules';
import { findWaitingEmail, insertMessage, type Speaker, type WaitingEmail } from '$lib/server/approachDiscussion/discussionWriter';
import { keepingLinedUp } from '$lib/server/approachLineUp/keepLinedUp';
import { greetingFittedTo } from '$lib/data/approaches/approachGreeting';
import { noEmailToDiscuss } from '$lib/server/approachDiscussion/postApproachMessage';
import { readApproachAddress } from '$lib/data/approaches/approachAddress';
import { readLinkedNumbers } from '$lib/server/prospectLinks/readLinkGroups';

const waitingToGo = [approachStates.drafted, approachStates.failed];
const greetingMadeGeneric = ' Its greeting named someone whose own mailbox this is not, so it now opens "Hello," and says whom it is for.';

/** What changing the address said: where the email goes now, and whether its greeting was made generic. */
export function describeAddressChange(toEmail: string, isGreetingChanged: boolean): string {
	return `The email goes to ${toEmail}.${isGreetingChanged ? greetingMadeGeneric : ''} Nothing was sent.`;
}

/**
 * Sends the email waiting to go to the firm, or to the firms it is linked with, to the address typed instead, or to the
 * one it has when none is typed, its greeting fitted to that address, and says so in its discussion with the wording it
 * replaced. Answers what it did, or the refusal.
 */
export async function changeApproachAddress(supabase: SupabaseClient, companyNumber: string, typed: string, speaker: Speaker): Promise<string | { said: string }> {
	const linked = await readLinkedNumbers(supabase, companyNumber);
	const email = await findWaitingEmail(supabase, [companyNumber, ...linked]);
	if (email === null) return noEmailToDiscuss;
	const isKeptAddress = typed.trim() === '';
	const { address, refusal } = readApproachAddress(isKeptAddress ? email.toEmail : typed);
	if (refusal !== null) return refusal;
	return writeAddress(supabase, email, address, speaker);
}

async function writeAddress(supabase: SupabaseClient, email: WaitingEmail, address: string, speaker: Speaker): Promise<string | { said: string }> {
	const replaced = email.wording;
	const body = greetingFittedTo(replaced.body, address);
	const isGreetingChanged = body !== replaced.body;
	const isUnchanged = !isGreetingChanged && address === email.toEmail;
	if (isUnchanged) return `The email already goes to ${address} and its greeting fits it. Nothing was changed.`;
	await keepingLinedUp(supabase, email.approachId, () => writeAddressAndBody(supabase, email.approachId, address, body));
	const said = describeAddressChange(address, isGreetingChanged);
	await insertMessage(supabase, { approachId: email.approachId, kind: discussionKinds.redrafted, body: said, replaced }, speaker);
	return { said };
}

async function writeAddressAndBody(supabase: SupabaseClient, approachId: string, address: string, body: string): Promise<void> {
	const update = supabase.from(approachTables.approaches).update({ to_email: address, body }).eq('id', approachId);
	const { error } = await update.in('state', waitingToGo);
	if (error) throw error;
}
