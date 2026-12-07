import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from './approachRecord';
import { discussionKinds } from '$lib/data/approachDiscussion/discussionRules';
import { findWaitingEmail, insertMessage, type Speaker } from '$lib/server/approachDiscussion/discussionWriter';
import { greetingFittedTo } from '$lib/data/approaches/approachGreeting';
import { noEmailToDiscuss } from '$lib/server/approachDiscussion/postApproachMessage';
import { readApproachAddress } from '$lib/data/approaches/approachAddress';
import { readLinkedNumbers } from '$lib/server/prospectLinks/readLinkGroups';

const waitingToGo = [approachStates.drafted, approachStates.failed];

/** What changing the address said: where the email goes now, and whether its greeting was made generic. */
export function describeAddressChange(toEmail: string, isGreetingChanged: boolean): string {
	const greeting = isGreetingChanged ? ' Its greeting named someone the new address does not, so it now opens without a name.' : '';
	return `The email now goes to ${toEmail}.${greeting} Nothing was sent.`;
}

/**
 * Sends the email waiting to go to the firm, or to the firms it is linked with, to the address typed instead, its
 * greeting fitted to that address, and says so in its discussion with the wording it replaced. Answers what it did,
 * or the refusal.
 */
export async function changeApproachAddress(supabase: SupabaseClient, companyNumber: string, typed: string, speaker: Speaker): Promise<string | { said: string }> {
	const { address, refusal } = readApproachAddress(typed);
	if (refusal !== null) return refusal;
	const linked = await readLinkedNumbers(supabase, companyNumber);
	const email = await findWaitingEmail(supabase, [companyNumber, ...linked]);
	if (email === null) return noEmailToDiscuss;
	const replaced = email.wording;
	const body = greetingFittedTo(replaced.body, address);
	const update = supabase.from(approachTables.approaches).update({ to_email: address, body }).eq('id', email.approachId);
	const { error } = await update.in('state', waitingToGo);
	if (error) throw error;
	const said = describeAddressChange(address, body !== replaced.body);
	await insertMessage(supabase, { approachId: email.approachId, kind: discussionKinds.redrafted, body: said, replaced }, speaker);
	return { said };
}
