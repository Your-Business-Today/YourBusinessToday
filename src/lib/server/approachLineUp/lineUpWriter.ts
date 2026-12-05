import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const waitingToGo = [approachStates.drafted, approachStates.failed];

/** Who lined up each email waiting to go, by the firm it is addressed to; null once their account has gone. Empty until the columns exist. */
export async function readLinedUp(supabase: SupabaseClient): Promise<Map<string, string | null>> {
	const linedUp = supabase.from(approachTables.approaches).select('company_number, lined_up_by').in('state', waitingToGo).not('lined_up_at', 'is', null);
	const { data, error } = await linedUp;
	if (isSchemaNotYetMigrated(error)) return new Map();
	if (error) throw error;
	return new Map(data.map((row) => [row.company_number as string, (row.lined_up_by ?? null) as string | null]));
}

/** Lines up the emails waiting to go to the firms named that are not lined up already, in one person's name; answers how many. */
export async function writeLinedUp(supabase: SupabaseClient, companyNumbers: string[], linedUpBy: string): Promise<number> {
	if (companyNumbers.length === 0) return 0;
	const linedUp = { lined_up_at: new Date().toISOString(), lined_up_by: linedUpBy };
	const waiting = supabase.from(approachTables.approaches).update(linedUp).in('company_number', companyNumbers).in('state', waitingToGo);
	const { data, error } = await waiting.is('lined_up_at', null).select('id');
	if (error) throw error;
	return data.length;
}

/** Stands down the emails waiting to go to the firms named; answers how many were lined up. */
export async function clearLinedUp(supabase: SupabaseClient, companyNumbers: string[]): Promise<number> {
	if (companyNumbers.length === 0) return 0;
	const stoodDown = { lined_up_at: null, lined_up_by: null };
	const waiting = supabase.from(approachTables.approaches).update(stoodDown).in('company_number', companyNumbers).in('state', waitingToGo);
	const { data, error } = await waiting.not('lined_up_at', 'is', null).select('id');
	if (error) throw error;
	return data.length;
}
