import { describe, expect, it } from 'vitest';
import { keepingLinedUp } from './keepLinedUp';
import type { SupabaseClient } from '@supabase/supabase-js';

type Row = { lined_up_at: string | null; lined_up_by: string | null; body: string };

const james = 'james';
const linedUpLastNight = '2026-12-07T22:10:00Z';

/** A table of one email whose trigger stands it down when its body changes, as migration 0321's does. */
function tableOf(row: Row) {
	const standDownIfRewritten = (change: Partial<Row>) => {
		const isRewritten = change.body !== undefined && change.body !== row.body;
		Object.assign(row, change, isRewritten ? { lined_up_at: null, lined_up_by: null } : {});
	};
	const query = {
		select: () => query,
		eq: () => query,
		in: () => query,
		not: () => query,
		maybeSingle: async () => ({ data: row.lined_up_at === null ? null : { lined_up_at: row.lined_up_at, lined_up_by: row.lined_up_by }, error: null }),
		update: (change: Partial<Row>) => {
			standDownIfRewritten(change);
			return query;
		},
		then: (resolve: (result: { error: null }) => void) => resolve({ error: null })
	};
	return { from: () => query } as unknown as SupabaseClient;
}

const fitGreeting = (supabase: SupabaseClient) => async () => {
	await supabase.from('prospect_approaches').update({ body: 'Hello,' });
};

describe('keeping an email lined up through a change that is not a rewrite', () => {
	it('keeps a lined up email lined up, in the name of whoever lined it up, when its greeting is fitted', async () => {
		const row: Row = { lined_up_at: linedUpLastNight, lined_up_by: james, body: 'Hi Alex,' };
		const supabase = tableOf(row);
		await keepingLinedUp(supabase, 'approach', fitGreeting(supabase));
		expect(row).toEqual({ lined_up_at: linedUpLastNight, lined_up_by: james, body: 'Hello,' });
	});

	it('leaves an email that was not lined up as it was', async () => {
		const row: Row = { lined_up_at: null, lined_up_by: null, body: 'Hi Alex,' };
		const supabase = tableOf(row);
		await keepingLinedUp(supabase, 'approach', fitGreeting(supabase));
		expect(row).toEqual({ lined_up_at: null, lined_up_by: null, body: 'Hello,' });
	});
});
