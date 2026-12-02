import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from '$lib/server/approaches/approachRecord';
import { approachStates } from '$lib/data/approaches/approachRules';
import type { ProspectApproach } from '$lib/data/approaches/approach';

const likeWildcards = /[\\%_]/g;
const domainMark = '@';

/** Who a reply came from, and the firm's number when the Claude already knows it. */
export type ReplySender = { fromEmail: string; companyNumber: string | null };

export const replyRefusals = {
	noApproach: 'No approach email of ours went to that address or to anyone at its domain, so this is not a reply to one. File it as any other email. Nothing was recorded.',
	severalFirms: 'Approaches went to more than one firm at that domain. Give companyNumber to say which firm replied. Nothing was recorded.'
} as const;

function escapedForLike(text: string): string {
	return text.replace(likeWildcards, (character) => `\\${character}`);
}

async function sentApproachesLike(supabase: SupabaseClient, pattern: string, companyNumber: string | null): Promise<ProspectApproach[]> {
	const query = supabase.from(approachTables.approaches).select(approachColumns).eq('state', approachStates.sent).ilike('to_email', pattern);
	const narrowed = companyNumber === null ? query : query.eq('company_number', companyNumber);
	const { data, error } = await narrowed.order('sent_at', { ascending: false });
	if (error) throw error;
	return data.map(parseApproachRow);
}

/**
 * The approach a reply answers: the latest sent to the sender's own address, or else the one sent to anyone at the
 * sender's domain, since a director often answers what went to the office address. A domain shared by several firms
 * needs the firm's number.
 */
export async function findRepliedApproach(supabase: SupabaseClient, sender: ReplySender): Promise<ProspectApproach | string> {
	const address = sender.fromEmail.toLowerCase();
	const toTheAddress = await sentApproachesLike(supabase, escapedForLike(address), sender.companyNumber);
	if (toTheAddress.length > 0) return toTheAddress[0];
	const domain = address.slice(address.lastIndexOf(domainMark));
	const toTheDomain = await sentApproachesLike(supabase, `%${escapedForLike(domain)}`, sender.companyNumber);
	const firms = new Set(toTheDomain.map((approach) => approach.companyNumber));
	if (firms.size === 0) return replyRefusals.noApproach;
	if (firms.size > 1) return replyRefusals.severalFirms;
	return toTheDomain[0];
}
