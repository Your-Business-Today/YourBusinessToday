import type { SupabaseClient } from '@supabase/supabase-js';

type Row = Record<string, unknown>;

/** The confirmations a test holds, and what the stand-in was asked to write. */
export const heldConfirmations: Row[] = [];

export const upsertedConfirmations: Row[] = [];

/** A stand-in for the confirmations table: reads filter by equality and lists, updates change the rows they filter. */
export function confirmationsService(): SupabaseClient {
	return { from: () => chainOver() } as unknown as SupabaseClient;
}

function chainOver() {
	const filters: ((row: Row) => boolean)[] = [];
	let changes: Row | null = null;
	const matching = () => heldConfirmations.filter((row) => filters.every((filter) => filter(row)));
	const answer = () => {
		const rows = matching();
		if (changes !== null) for (const row of rows) Object.assign(row, changes);
		return { data: rows, error: null };
	};
	const chain = {
		select: () => chain,
		order: () => chain,
		eq: (column: string, value: unknown) => (filters.push((row) => row[column] === value), chain),
		in: (column: string, values: unknown[]) => (filters.push((row) => values.includes(row[column])), chain),
		update: (columns: Row) => ((changes = columns), chain),
		upsert: (row: Row) => (upsertedConfirmations.push(row), Promise.resolve({ error: null })),
		maybeSingle: () => Promise.resolve({ data: matching()[0] ?? null, error: null }),
		then: (resolve: (value: unknown) => unknown) => Promise.resolve(answer()).then(resolve)
	};
	return chain;
}

export function clearConfirmations(): void {
	heldConfirmations.length = 0;
	upsertedConfirmations.length = 0;
}
