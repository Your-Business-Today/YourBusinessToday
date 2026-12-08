import type { SupabaseClient } from '@supabase/supabase-js';
import { getFilingHistory } from '$lib/server/companiesHouse/getFilingHistory';
import { redFlagSkipNote, redFlagsOf } from '$lib/data/pickedProspects/redFlags';
import { skipFirm } from '$lib/server/pipeline/skipFirm';

/**
 * Reads the firm's filings from Companies House and skips it, with its red flags kept as the note, when it has any.
 * Answers whether it was skipped; a firm whose filings could not be read is left on the Pipeline.
 */
export async function skipRedFlaggedFirm(supabase: SupabaseClient, companyNumber: string, skippedBy: string): Promise<boolean> {
	const filings = await getFilingHistory(companyNumber).catch(() => null);
	if (filings === null) return false;
	const flags = redFlagsOf(filings);
	if (flags.length === 0) return false;
	const skipped = await skipFirm(supabase, companyNumber, { why: redFlagSkipNote(flags), skippedBy });
	return typeof skipped !== 'string';
}
