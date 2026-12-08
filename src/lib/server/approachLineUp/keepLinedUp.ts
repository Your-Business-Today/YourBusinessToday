import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const waitingToGo = [approachStates.drafted, approachStates.failed];

/** When one email was lined up, and by whom; their account may since have gone. */
type LineUp = { lined_up_at: string; lined_up_by: string | null };

async function readLineUp(supabase: SupabaseClient, approachId: string): Promise<LineUp | null> {
	const lineUp = supabase.from(approachTables.approaches).select('lined_up_at, lined_up_by').eq('id', approachId);
	const { data, error } = await lineUp.not('lined_up_at', 'is', null).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return data as LineUp | null;
}

async function writeLineUp(supabase: SupabaseClient, approachId: string, lineUp: LineUp): Promise<void> {
	const { error } = await supabase.from(approachTables.approaches).update(lineUp).eq('id', approachId).in('state', waitingToGo);
	if (error) throw error;
}

/**
 * Makes a change to an email that is not a rewrite, such as fitting its greeting to its address, and keeps it lined up
 * when it was, in the name of whoever lined it up. The database stands down an email whose words change, so a rewrite
 * never goes in wording nobody lined up; this puts the line-up back once the change is made.
 */
export async function keepingLinedUp<Outcome>(supabase: SupabaseClient, approachId: string, change: () => Promise<Outcome>): Promise<Outcome> {
	const lineUp = await readLineUp(supabase, approachId);
	const outcome = await change();
	if (lineUp !== null) await writeLineUp(supabase, approachId, lineUp);
	return outcome;
}
