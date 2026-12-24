import type { SupabaseClient } from '@supabase/supabase-js';

type Answer = { data: unknown[]; error: null };

/** One request a test's stand-in database was sent: the table, and each step of the query with what it was given. */
export type AskedOfTable = { table: string; steps: [string, unknown[]][] };

const querySteps = ['select', 'update', 'insert', 'eq', 'neq', 'is', 'gte', 'lte', 'lt'];

/** A made-up database that answers every request on a table with the rows given for it, and keeps what it was asked. */
export function callOutTablesAnswering(rowsByTable: Record<string, unknown[]>): { service: SupabaseClient; asked: AskedOfTable[] } {
	const asked: AskedOfTable[] = [];
	const from = (table: string) => {
		const request: AskedOfTable = { table, steps: [] };
		asked.push(request);
		const answer: Answer = { data: rowsByTable[table] ?? [], error: null };
		const query: Record<string, unknown> = { then: (settle: (answer: Answer) => unknown) => Promise.resolve(answer).then(settle) };
		for (const step of querySteps) {
			query[step] = (...given: unknown[]) => {
				request.steps.push([step, given]);
				return query;
			};
		}
		return query;
	};
	return { service: { from } as unknown as SupabaseClient, asked };
}
