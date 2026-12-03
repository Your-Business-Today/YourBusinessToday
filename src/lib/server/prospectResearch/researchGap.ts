import type { SupabaseClient } from '@supabase/supabase-js';
import { missingTopics, nameTopics } from '$lib/data/prospectResearch/prospectFinding';
import { readFindings } from './findingWriter';

/**
 * Why the firm cannot be written to yet, naming each finding still missing; or null when all five are kept. Every
 * draft and redraft, from the site or the connector, passes this first.
 */
export async function researchGap(supabase: SupabaseClient, companyNumber: string): Promise<string | null> {
	const missing = missingTopics(await readFindings(supabase, companyNumber));
	if (missing.length === 0) return null;
	return (
		`${companyNumber} is still being researched: ${nameTopics(missing)} not found yet. Keep each with save_prospect_finding ` +
		'(or on the firm’s page), with the page it was read on, then write the email from the findings. Nothing was drafted.'
	);
}
