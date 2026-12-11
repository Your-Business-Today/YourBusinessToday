import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { DeadlineMark, MarkedDeadline } from '$lib/data/companyDeadlines/deadlineMarks';
import type { SupabaseClient } from '@supabase/supabase-js';

const marksTable = 'company_deadline_marks';

/** Every deadline of the organisation warned of or marked done; none until migration 0339 has run. */
export async function findDeadlineMarks(supabase: SupabaseClient, organisationId: string): Promise<DeadlineMark[]> {
	const { data, error } = await supabase.from(marksTable).select('deadline_key, due_on, warned_on, done_at').eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map((row) => ({
		deadlineKey: String(row.deadline_key),
		dueOn: String(row.due_on),
		warnedOn: row.warned_on === null ? null : String(row.warned_on),
		isDone: row.done_at !== null
	}));
}

export async function keepDeadlineWarned(supabase: SupabaseClient, organisationId: string, deadline: MarkedDeadline, warnedOn: string): Promise<void> {
	const row = { organisation_id: organisationId, deadline_key: deadline.deadlineKey, due_on: deadline.dueOn, warned_on: warnedOn };
	const { error } = await supabase.from(marksTable).upsert(row);
	if (error) throw error;
}

export async function keepDeadlineDone(supabase: SupabaseClient, organisationId: string, deadline: MarkedDeadline, accountId: string): Promise<void> {
	const row = { organisation_id: organisationId, deadline_key: deadline.deadlineKey, due_on: deadline.dueOn, done_at: new Date().toISOString(), done_by: accountId };
	const { error } = await supabase.from(marksTable).upsert(row);
	if (error) throw error;
}
