import { isPageRetired, pageKeepingWords } from '$lib/data/businessBrainPageKeeping';
import { readPageKeeping } from './readPageKeeping';
import type { PageCheckGiven } from './validatePageKeeping';
import type { SupabaseClient } from '@supabase/supabase-js';

const isoDayLength = 10;

/** Dates the page as checked today, with its owner role when one is named; a sentence when it cannot be, else null. */
export async function markPageChecked(supabase: SupabaseClient, organisationId: string, check: PageCheckGiven): Promise<string | null> {
	const keeping = await readPageKeeping(supabase, organisationId, check.pageId);
	if (keeping === null) return pageKeepingWords.noSuchPage;
	if (isPageRetired(keeping)) return pageKeepingWords.alreadyRetired;
	const today = new Date().toISOString().slice(0, isoDayLength);
	const checked = { last_checked_on: today, owner_role: check.ownerRole ?? keeping.ownerRole };
	const { error } = await supabase.from('business_brain_pages').update(checked).eq('id', check.pageId).eq('organisation_id', organisationId);
	if (error) throw error;
	return null;
}
