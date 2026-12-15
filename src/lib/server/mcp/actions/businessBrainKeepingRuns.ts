import { pageKeepingWords, pageNotKeptYet } from '$lib/data/businessBrainPageKeeping';
import { markPageChecked } from '$lib/server/businessBrain/pageKeeping/markPageChecked';
import { readPageKeeping } from '$lib/server/businessBrain/pageKeeping/readPageKeeping';
import { retirePage } from '$lib/server/businessBrain/pageKeeping/retirePage';
import { validatePageCheck, validatePageRetirement } from '$lib/server/businessBrain/pageKeeping/validatePageKeeping';
import { describePageKeeping } from './describePageKeeping';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Dates a page as checked today, with its owner role when one is named. */
export async function checkPage(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	const check = validatePageCheck(input);
	if (typeof check === 'string') return check;
	const refusal = await markPageChecked(caller.supabase, organisation.id, check);
	return refusal ?? pageKeepingWords.checked;
}

/** Retires a page, folded into another when one is named. */
export async function retireBrainPage(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	const retirement = validatePageRetirement(input);
	if (typeof retirement === 'string') return retirement;
	const retirer = { organisationId: organisation.id, accountId: caller.accountId };
	const refusal = await retirePage(caller.supabase, retirer, retirement);
	return refusal ?? pageKeepingWords.retired;
}

/** How a page is kept, as the sentence its reading opens with. */
export async function readKeepingSentence(supabase: SupabaseClient, place: { organisationId: string; pageId: string }): Promise<string> {
	const keeping = await readPageKeeping(supabase, place.organisationId, place.pageId);
	return describePageKeeping(keeping ?? pageNotKeptYet);
}
