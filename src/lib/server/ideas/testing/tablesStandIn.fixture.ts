import type { SupabaseClient } from '@supabase/supabase-js';

export type StandInRow = Record<string, unknown>;

type RowTest = (row: StandInRow) => boolean;
type Answer = { data: unknown; error: null };

let rowsKept = 0;

const lastOfAll = Number.MAX_SAFE_INTEGER;

/** A value as it sorts: a number by its size, a missing value after everything, and any other by its text. */
function sortKeyOf(value: unknown): number | string {
	if (value === null || value === undefined) return lastOfAll;
	if (typeof value === 'number') return value;
	return String(value);
}

/** One question put to a stand-in table: its filters gather as they are chained, and it answers when awaited. */
class TableQuestion implements PromiseLike<Answer> {
	private readonly tests: RowTest[] = [];
	private change: ((rows: StandInRow[]) => StandInRow[]) | null = null;
	private readonly orderings: { column: string; isAscending: boolean }[] = [];

	constructor(private readonly rows: StandInRow[]) {}

	private matching = (test: RowTest) => (this.tests.push(test), this);
	select = () => this;
	order = (column: string, options: { ascending?: boolean } = {}) => (this.orderings.push({ column, isAscending: options.ascending !== false }), this);
	eq = (column: string, value: unknown) => this.matching((row) => row[column] === value);
	is = (column: string, value: unknown) => this.matching((row) => (row[column] ?? null) === value);
	not = (column: string, _operator: string, value: unknown) => this.matching((row) => (row[column] ?? null) !== value);

	insert(row: StandInRow): this {
		rowsKept += 1;
		const kept = { id: `row-${rowsKept}`, promoted_at: null, created_at: '2026-12-12T21:00:00Z', ...row };
		this.rows.push(kept);
		return this.matching((candidate) => candidate === kept);
	}

	update(values: StandInRow): this {
		this.change = (matched) => matched.map((row) => Object.assign(row, values));
		return this;
	}

	delete(): this {
		this.change = (matched) => (matched.forEach((row) => this.rows.splice(this.rows.indexOf(row), 1)), matched);
		return this;
	}

	private comparedBy = (first: StandInRow, second: StandInRow): number => {
		const differing = this.orderings.find(({ column }) => first[column] !== second[column]);
		if (differing === undefined) return 0;
		const isFirstBefore = sortKeyOf(first[differing.column]) < sortKeyOf(second[differing.column]);
		return isFirstBefore === differing.isAscending ? -1 : 1;
	};

	private answered(): StandInRow[] {
		const matched = this.rows.filter((row) => this.tests.every((test) => test(row))).sort(this.comparedBy);
		return this.change === null ? matched : this.change(matched);
	}

	maybeSingle = async (): Promise<Answer> => ({ data: this.answered()[0] ?? null, error: null });
	single = this.maybeSingle;

	then<Fulfilled = Answer, Rejected = never>(onAnswered?: ((answer: Answer) => Fulfilled | PromiseLike<Fulfilled>) | null, onRefused?: ((reason: unknown) => Rejected | PromiseLike<Rejected>) | null): PromiseLike<Fulfilled | Rejected> {
		return Promise.resolve({ data: this.answered(), error: null }).then(onAnswered, onRefused);
	}
}

/** A Supabase that holds only the tables it is given, in memory, for the questions the ideas ask. */
export function tablesStandIn(tables: Record<string, StandInRow[]>): SupabaseClient {
	return { from: (table: string) => new TableQuestion(tables[table]) } as unknown as SupabaseClient;
}
