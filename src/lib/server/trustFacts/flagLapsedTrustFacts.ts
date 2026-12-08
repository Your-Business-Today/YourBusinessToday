import type { SupabaseClient } from '@supabase/supabase-js';
import { addTodo } from '$lib/server/todos/saveTodo';

type LapsedFact = { key: string; statement: string; recordedBy: string | null };

/** Puts a to-do on whoever recorded each fact that lapsed before today, once, and answers the facts it flagged. */
export async function flagLapsedTrustFacts(supabase: SupabaseClient, today: string): Promise<LapsedFact[]> {
	const lapsed = await findUnflaggedLapsedFacts(supabase, today);
	for (const fact of lapsed) await flagOne(supabase, fact, today);
	return lapsed;
}

async function findUnflaggedLapsedFacts(supabase: SupabaseClient, today: string): Promise<LapsedFact[]> {
	const { data, error } = await supabase
		.from('trust_facts')
		.select('key, statement, recorded_by')
		.lt('lapses_on', today)
		.is('lapse_flagged_on', null);
	if (error) throw error;
	return (data ?? []).map((row) => ({
		key: String(row.key),
		statement: String(row.statement),
		recordedBy: row.recorded_by === null ? null : String(row.recorded_by)
	}));
}

async function flagOne(supabase: SupabaseClient, fact: LapsedFact, today: string): Promise<void> {
	if (fact.recordedBy !== null)
		await addTodo(supabase, placeFor(fact.recordedBy), todoFor(fact, today), fact.recordedBy);
	const { error } = await supabase.from('trust_facts').update({ lapse_flagged_on: today }).eq('key', fact.key);
	if (error) throw error;
}

function placeFor(accountId: string) {
	return { ownerAccountId: accountId, projectId: null, taskId: null };
}

function todoFor(fact: LapsedFact, today: string) {
	return {
		title: `Check the ${fact.key} fact on the trust and security page`,
		notes: `"${fact.statement}" lapsed and came off /security. Check it against its evidence and record it again on /admin/trust-facts or with record_trust_fact.`,
		dueDate: today
	};
}
