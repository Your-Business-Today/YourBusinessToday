import { describe, expect, it } from 'vitest';
import { forgetPersonNetwork } from './forgetPersonNetwork';
import type { SupabaseClient } from '@supabase/supabase-js';

const samId = 'sam';

function recordingDatabase() {
	const calls: string[] = [];
	const removed: string[][] = [];
	const rows: Record<string, unknown[]> = {
		network_connections: [{ id: 'c1' }],
		person_positions: [{ id: 'p1' }, { id: 'p2' }],
		person_credentials: [],
		prospect_captures: [{ storage_path: 'held/staff/u1/sam.png' }]
	};
	const query = (table: string) => {
		const answer = { data: rows[table] ?? [], error: null };
		const chain: Record<string, unknown> = {
			delete: () => (calls.push(`delete ${table}`), chain),
			update: (values: Record<string, unknown>) => (calls.push(`update ${table} ${values.never_approach_reason}`), chain),
			select: () => chain,
			or: () => chain,
			eq: () => chain,
			then: (resolve: (value: unknown) => unknown) => resolve(answer)
		};
		return chain;
	};
	const storage = { from: () => ({ remove: async (paths: string[]) => (removed.push(paths), { error: null }) }) };
	return { supabase: { from: query, storage } as unknown as SupabaseClient, calls, removed };
}

describe('forgetting a person from the prospect network', () => {
	it('deletes their connections, facts and screenshots with the files, and marks them never to be approached', async () => {
		const database = recordingDatabase();
		const counts = await forgetPersonNetwork(database.supabase, samId, 'asked_to_be_forgotten');
		expect(counts).toEqual({ captures: 1, positions: 2, credentials: 0, connections: 1 });
		expect(database.removed).toEqual([['held/staff/u1/sam.png']]);
		expect(database.calls).toEqual([
			'delete network_connections',
			'delete person_positions',
			'delete person_credentials',
			'update people asked_to_be_forgotten',
			'delete prospect_captures'
		]);
	});
});
