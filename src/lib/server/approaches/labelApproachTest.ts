import type { SupabaseClient } from '@supabase/supabase-js';
import { describeTestLabel, isLabelled, type ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';
import { findFirmsEmail } from './findFirmsEmail';
import { writeTestLabel } from './approachTestLabelWriter';

export const noEmailToLabel = 'This firm has no email yet, so there is nothing to label. Nothing was changed.';

/** What labelling an email said: the round and version it now carries, or that it carries none. */
export function describeLabelling(label: ApproachTestLabel): string {
	const carried = isLabelled(label) ? `is in ${describeTestLabel(label)}` : 'carries no test round or version';
	return `The email ${carried}. Nothing was sent, and a lined up email stays lined up.`;
}

/** Gives the firm's email the test round and version it belongs to, or clears them when both are blank. */
export async function labelApproachTest(supabase: SupabaseClient, companyNumber: string, label: ApproachTestLabel): Promise<string | { said: string }> {
	const email = await findFirmsEmail(supabase, companyNumber);
	if (email === null) return noEmailToLabel;
	await writeTestLabel(supabase, email.id, label);
	return { said: describeLabelling(label) };
}
