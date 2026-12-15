import { brainCheckWords } from '$lib/data/brainCheck';
import { isPageRetired } from '$lib/data/businessBrainPageKeeping';
import { readPageKeeping } from '../pageKeeping/readPageKeeping';
import type { CheckKeepGiven } from './validateCheckKeep';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who keeps a candidate, and in which organisation's brain. */
export type CheckKeeper = { organisationId: string; accountId: string };

/** Records that the page is kept as it is against this kind of candidate; a sentence when it cannot be, else null. */
export async function keepCheckCandidate(supabase: SupabaseClient, keeper: CheckKeeper, keep: CheckKeepGiven): Promise<string | null> {
	const { organisationId, accountId } = keeper;
	const keeping = await readPageKeeping(supabase, organisationId, keep.pageId);
	if (keeping === null || isPageRetired(keeping)) return brainCheckWords.noSuchPage;
	const row = { organisation_id: organisationId, page_id: keep.pageId, kind: keep.kind, reason: keep.reason, kept_by: accountId, kept_at: new Date().toISOString() };
	const { error } = await supabase.from('business_brain_check_keeps').upsert(row, { onConflict: 'page_id,kind' });
	if (error) throw error;
	return null;
}
