import { isPageRetired, pageKeepingWords } from '$lib/data/businessBrainPageKeeping';
import { linkPageToSuccessor } from '../linkPageToSuccessor';
import { keepEarlierVersion, readBusinessBrainPage } from '../reviseBusinessBrainPage';
import { readPageKeeping } from './readPageKeeping';
import type { PageRetirementGiven } from './validatePageKeeping';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who retires a page, and in which organisation. */
export type PageRetirer = { organisationId: string; accountId: string };

/**
 * Retires a page: it is dated, its words as they stood go into its history, and it links to the page that took
 * its knowledge in when it was folded into one. Nothing is deleted. A sentence when it cannot be retired, else null.
 */
export async function retirePage(supabase: SupabaseClient, retirer: PageRetirer, retirement: PageRetirementGiven): Promise<string | null> {
	const { organisationId } = retirer;
	const { pageId, foldedIntoPageId } = retirement;
	const [standing, keeping] = await Promise.all([
		readBusinessBrainPage(supabase, organisationId, pageId),
		readPageKeeping(supabase, organisationId, pageId)
	]);
	if (standing === null || keeping === null) return pageKeepingWords.noSuchPage;
	if (isPageRetired(keeping)) return pageKeepingWords.alreadyRetired;
	const foldRefusal = await refusalToFoldInto(supabase, retirement, organisationId);
	if (foldRefusal !== null) return foldRefusal;
	await keepEarlierVersion(supabase, { ...standing, organisationId, reviserAccountId: retirer.accountId });
	const retired = { retired_at: new Date().toISOString(), folded_into_page_id: foldedIntoPageId };
	const { error } = await supabase.from('business_brain_pages').update(retired).eq('id', pageId).eq('organisation_id', organisationId);
	if (error) throw error;
	if (foldedIntoPageId !== null) await linkPageToSuccessor(supabase, organisationId, pageId, foldedIntoPageId);
	return null;
}

async function refusalToFoldInto(supabase: SupabaseClient, retirement: PageRetirementGiven, organisationId: string): Promise<string | null> {
	const { pageId, foldedIntoPageId } = retirement;
	if (foldedIntoPageId === null) return null;
	if (foldedIntoPageId === pageId) return pageKeepingWords.foldedIntoItself;
	const successor = await readPageKeeping(supabase, organisationId, foldedIntoPageId);
	if (successor === null) return pageKeepingWords.noSuchFoldedInto;
	if (isPageRetired(successor)) return pageKeepingWords.foldedIntoRetired;
	return null;
}
