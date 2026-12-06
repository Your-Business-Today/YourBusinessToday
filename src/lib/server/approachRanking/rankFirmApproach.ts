import type { SupabaseClient } from '@supabase/supabase-js';
import { emailOrderOf, emailedFirmOf, moveToPlace } from '$lib/data/approachRanking/readyOrder';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { placeRefusal } from '$lib/data/approachRanking/rankRules';
import { readFirmNames } from '$lib/server/register/readFirmNames';
import { readReadyOrder } from './readReadyOrder';
import { writeRankOrder } from './rankWriter';

/** What a move did: the firm whose email moved, by number and by name, the place it now holds and how many emails are ready. */
export type Ranked = { companyNumber: string; name: string; place: number; readyCount: number };

export const notAtReadyToSend = 'That firm has no email at Ready to send, so there is nothing to rank. Nothing was moved.';

/**
 * Moves the email ready for a firm, or for the firms it is linked with, to the place asked for among the emails at
 * Ready to send, and gives every email there its place. Answers what moved, or why nothing did.
 */
export async function rankFirmApproach(supabase: SupabaseClient, companyNumberAsked: string, place: unknown): Promise<Ranked | string> {
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const ready = await readReadyOrder(supabase);
	const firm = ready.find((facts) => facts.companyNumber === companyNumber) ?? null;
	if (firm === null) return notAtReadyToSend;
	const emailOrder = emailOrderOf(ready);
	const refusal = placeRefusal(place, emailOrder.length);
	if (refusal !== null) return refusal;
	const placeAsked = place as number;
	await writeRankOrder(supabase, moveToPlace(emailOrder, emailedFirmOf(firm), placeAsked));
	const [name] = await readFirmNames(supabase, [companyNumber]);
	return { companyNumber, name, place: placeAsked, readyCount: emailOrder.length };
}

/** The move in a sentence, for the page and the connector alike. */
export function describeRanked({ name, place, readyCount }: Ranked): string {
	return `The email for ${name} is now at place ${place} of ${readyCount} at Ready to send. Nothing was sent.`;
}
