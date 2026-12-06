import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { skippedReason } from '$lib/data/approaches/approachRules';
import { getPickedProspect } from '$lib/server/pickedProspects/pickedProspectWriter';
import { insertContextText } from '$lib/server/prospectContext/contextWriter';
import { noSuchPickedFirm } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { readSkipNote } from '$lib/data/pipeline/skipNote';
import { takeOutFirmDrafts } from '$lib/server/approaches/approachWriter';
import { readFirmNames } from '$lib/server/register/readFirmNames';

/** What a skip did: the firm it took off the list, by number and by name, how many unsent emails to it went with it, and whether a note saying why was kept. */
export type Skipped = { companyNumber: string; name: string; draftsTakenOut: number; isNoteKept: boolean };

/** Who skips the firm, and why in their own words; the why may be left empty. */
export type SkipAsked = { why: string; skippedBy: string };

/**
 * Takes a picked firm off the Pipeline for good: it goes on suppressed_companies, which the picking, the research run
 * and every sending skip, any email to it not yet sent is taken out, and the reason given is kept on the firm as a
 * note. Answers what was done, or why nothing was.
 */
export async function skipFirm(supabase: SupabaseClient, companyNumberAsked: string, { why, skippedBy }: SkipAsked): Promise<Skipped | string> {
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const note = readSkipNote(why);
	if (typeof note === 'string') return note;
	const picked = await getPickedProspect(supabase, companyNumber);
	if (picked === null) return noSuchPickedFirm;
	const suppression = { company_number: companyNumber, reason: skippedReason };
	const { error } = await supabase.from(approachTables.suppressed).upsert(suppression, { onConflict: 'company_number', ignoreDuplicates: true });
	if (error) throw error;
	if (note.kept !== null) await insertContextText(supabase, companyNumber, note.kept, skippedBy);
	const draftsTakenOut = await takeOutFirmDrafts(supabase, companyNumber);
	const [name] = await readFirmNames(supabase, [companyNumber]);
	return { companyNumber, name, draftsTakenOut, isNoteKept: note.kept !== null };
}
