import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from './approachRecord';
import { describeTestLabel, isLabelled, type ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';
import { readLinkedNumbers } from '$lib/server/prospectLinks/readLinkGroups';
import { writeTestLabel } from './approachTestLabelWriter';

export const noEmailToLabel = 'This firm has no email yet, so there is nothing to label. Nothing was changed.';

/** What labelling an email said: the round and version it now carries, or that it carries none. */
export function describeLabelling(label: ApproachTestLabel): string {
	const carried = isLabelled(label) ? `is in ${describeTestLabel(label)}` : 'carries no test round or version';
	return `The email ${carried}. Nothing was sent, and a lined up email stays lined up.`;
}

/** The firm's own email, or the one written regarding it with the firms it is linked with, sent or not. */
async function findFirmsEmail(supabase: SupabaseClient, companyNumber: string): Promise<string | null> {
	const linked = await readLinkedNumbers(supabase, companyNumber);
	const emails = supabase.from(approachTables.approaches).select('id').in('company_number', [companyNumber, ...linked]);
	const latest = emails.neq('state', approachStates.removed).order('drafted_at', { ascending: false }).limit(1);
	const { data, error } = await latest.maybeSingle();
	if (error) throw error;
	return data === null ? null : (data.id as string);
}

/** Gives the firm's email the test round and version it belongs to, or clears them when both are blank. */
export async function labelApproachTest(supabase: SupabaseClient, companyNumber: string, label: ApproachTestLabel): Promise<string | { said: string }> {
	const approachId = await findFirmsEmail(supabase, companyNumber);
	if (approachId === null) return noEmailToLabel;
	await writeTestLabel(supabase, approachId, label);
	return { said: describeLabelling(label) };
}
