import type { SupabaseClient } from '@supabase/supabase-js';

/** One row of any table, by column name. */
export type WorldRow = Record<string, unknown>;

/** The made-up tables a tag test reads and writes, each a list of rows. */
export type EmailTagWorld = Record<string, WorldRow[]>;

const uniqueViolation = { code: '23505' };
const tagTargetColumns = ['document_id', 'brain_page_id', 'books_customer_id', 'books_supplier_id', 'client_id'];

function isSameTag(held: WorldRow, row: WorldRow): boolean {
	const isSameEmail = held.filed_email_id === row.filed_email_id;
	return isSameEmail && tagTargetColumns.some((column) => row[column] !== undefined && held[column] === row[column]);
}

class WorldQuery {
	private readonly filters: [string, unknown][] = [];
	private answerRows: WorldRow[] | null = null;
	private failure: { code: string } | null = null;

	constructor(
		private readonly world: EmailTagWorld,
		private readonly table: string
	) {}

	private rows(): WorldRow[] {
		this.world[this.table] ??= [];
		return this.world[this.table];
	}

	private matching(): WorldRow[] {
		return this.rows().filter((row) => this.filters.every(([column, value]) => row[column] === value));
	}

	select(): this {
		return this;
	}

	order(): this {
		return this;
	}

	limit(): this {
		return this;
	}

	eq(column: string, value: unknown): this {
		this.filters.push([column, value]);
		return this;
	}

	insert(row: WorldRow): this {
		const isTaggedAlready = this.rows().some((held) => isSameTag(held, row));
		if (isTaggedAlready) {
			this.failure = uniqueViolation;
			return this;
		}
		const kept = { id: `${this.table}-${this.rows().length + 1}`, ...row };
		this.rows().push(kept);
		this.answerRows = [kept];
		return this;
	}

	delete(): this {
		this.answerRows = [];
		return this;
	}

	private answer(): { data: WorldRow[]; error: { code: string } | null } {
		if (this.failure !== null) return { data: [], error: this.failure };
		if (this.answerRows === null) return { data: this.matching(), error: null };
		if (this.answerRows.length > 0) return { data: this.answerRows, error: null };
		const removed = this.matching();
		this.world[this.table] = this.rows().filter((row) => !removed.includes(row));
		return { data: removed, error: null };
	}

	async maybeSingle(): Promise<{ data: WorldRow | null; error: { code: string } | null }> {
		const { data, error } = this.answer();
		return { data: data[0] ?? null, error };
	}

	async single(): Promise<{ data: WorldRow | null; error: { code: string } | null }> {
		return this.maybeSingle();
	}

	then<Answer>(resolve: (answer: { data: WorldRow[]; error: { code: string } | null }) => Answer): Promise<Answer> {
		return Promise.resolve(resolve(this.answer()));
	}
}

/** A stand-in database over made-up tables: it filters by equality, keeps inserted rows, refuses a second tag of one email to one thing as 0508's indexes do, and removes deleted rows. */
export function emailTagWorldOf(world: EmailTagWorld): SupabaseClient {
	return { from: (table: string) => new WorldQuery(world, table) } as unknown as SupabaseClient;
}
