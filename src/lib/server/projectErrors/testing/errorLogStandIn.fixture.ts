import type { SupabaseClient } from '@supabase/supabase-js';

type Row = Record<string, unknown>;
type Answer = { data: unknown; error: null };

/** The error log as the database keeps it, in memory: one key per project, and one line per error, counted in. */
export class ErrorLogStandIn {
	readonly keys: Row[] = [];
	readonly errors: Row[] = [];

	private rowsOf(table: string): Row[] {
		return table === 'project_error_keys' ? this.keys : this.errors;
	}

	private question(rows: Row[]) {
		const tests: ((row: Row) => boolean)[] = [];
		const changes: Row[] = [];
		const matched = () => rows.filter((row) => tests.every((test) => test(row)));
		const answer = (): Answer => ({ data: matched().map((row) => Object.assign(row, ...changes)), error: null });
		const question = {
			select: () => question,
			update: (values: Row) => (changes.push(values), question),
			eq: (column: string, value: unknown) => (tests.push((row) => row[column] === value), question),
			maybeSingle: async (): Promise<Answer> => ({ data: (answer().data as Row[])[0] ?? null, error: null }),
			then: (onAnswered: (answered: Answer) => unknown) => Promise.resolve(answer()).then(onAnswered),
			upsert: async (row: Row): Promise<Answer> => {
				const kept = rows.findIndex((candidate) => candidate.project_id === row.project_id);
				rows.splice(kept === -1 ? rows.length : kept, 1, row);
				return { data: null, error: null };
			}
		};
		return question;
	}

	private recordError(given: Row): Answer {
		const same = this.errors.find((row) => row.project_id === given.project && row.what_failed === given.what && row.where_failed === given.at_where);
		if (same !== undefined) {
			Object.assign(same, { occurrence_count: Number(same.occurrence_count) + 1, last_seen_at: given.seen_at, status: 'open', resolved_at: null });
			return { data: same.id, error: null };
		}
		const id = `error-${this.errors.length + 1}`;
		const row = { id, project_id: given.project, what_failed: given.what, where_failed: given.at_where, release: given.release_name, signed_in_role: given.role_name, occurrence_count: 1, first_seen_at: given.seen_at, last_seen_at: given.seen_at, status: 'open', resolved_at: null };
		this.errors.push(row);
		return { data: id, error: null };
	}

	get client(): SupabaseClient {
		const client = {
			from: (table: string) => this.question(this.rowsOf(table)),
			rpc: async (_name: string, given: Row) => this.recordError(given)
		};
		return client as unknown as SupabaseClient;
	}
}
