import type { SupabaseClient } from '@supabase/supabase-js';
import { getPickedProspect } from '$lib/server/pickedProspects/pickedProspectWriter';
import { linkTables } from './linkRecord';
import { readFirmPair, type FirmPair } from '$lib/data/prospectLinks/linkRules';

export const bothMustBePicked = 'Both firms must be on the Pipeline: YBT never picked one of those. Nothing was changed.';

/**
 * Keeps what a person decided about two picked firms: linked, the same business, or not linked, whatever they share.
 * Answers the pair as kept, or the refusal. The decision replaces any made before for the pair.
 */
export async function decideLink(supabase: SupabaseClient, written: [string, string], isLinked: boolean, decidedBy: string): Promise<FirmPair | string> {
	const pair = readFirmPair(...written);
	if (typeof pair === 'string') return pair;
	const picked = await Promise.all([getPickedProspect(supabase, pair.companyNumber), getPickedProspect(supabase, pair.otherCompanyNumber)]);
	if (picked.includes(null)) return bothMustBePicked;
	const decision = { company_number: pair.companyNumber, other_company_number: pair.otherCompanyNumber, is_linked: isLinked, decided_by: decidedBy, decided_at: new Date().toISOString() };
	const { error } = await supabase.from(linkTables.decisions).upsert(decision, { onConflict: 'company_number,other_company_number' });
	if (error) throw error;
	return pair;
}

/** What a decision did, in a sentence for the page and the connector alike. */
export function describeDecision(pair: FirmPair, isLinked: boolean): string {
	const firms = `${pair.companyNumber} and ${pair.otherCompanyNumber}`;
	if (isLinked) return `Linked ${firms}: they are one business on the Pipeline, and one email is written regarding both. An email already written for one alone goes back to Researching to be written again.`;
	return `Unlinked ${firms}: each is written to by itself, unless another firm still links them. An email written regarding both goes back to Researching to be written again.`;
}
