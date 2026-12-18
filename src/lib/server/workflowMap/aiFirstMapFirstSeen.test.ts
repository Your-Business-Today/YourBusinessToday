import { describe, expect, it, vi } from 'vitest';
import { readAiFirstMapSighting, recordAiFirstMapSeen } from './aiFirstMapFirstSeen';
import type { SupabaseClient } from '@supabase/supabase-js';

const organisationId = '11111111-1111-4111-8111-111111111111';
const viewing = { organisationId, accountId: 'contact-1' };
const tableNotThereYet = { code: '42P01' };
const databaseDown = { code: '57P01' };

function serviceThatUpserts(error: unknown) {
	const upsert = vi.fn(async () => ({ error }));
	return { service: { from: () => ({ upsert }) } as unknown as SupabaseClient, upsert };
}

function serviceThatReads(answer: { data: unknown; error: unknown }) {
	const maybeSingle = async () => answer;
	return { from: () => ({ select: () => ({ eq: () => ({ maybeSingle }) }) }) } as unknown as SupabaseClient;
}

describe('the day a business first sees its AI-first map', () => {
	it('keeps the first viewing and lets a later one change nothing', async () => {
		const { service, upsert } = serviceThatUpserts(null);
		await recordAiFirstMapSeen(service, viewing);
		expect(upsert).toHaveBeenCalledWith(
			{ organisation_id: organisationId, seen_by: 'contact-1' },
			{ onConflict: 'organisation_id', ignoreDuplicates: true }
		);
	});

	it('fails aloud on a missing table, reading or keeping', async () => {
		const { service } = serviceThatUpserts(tableNotThereYet);
		await expect(recordAiFirstMapSeen(service, viewing)).rejects.toBe(tableNotThereYet);
		await expect(readAiFirstMapSighting(serviceThatReads({ data: null, error: tableNotThereYet }), organisationId)).rejects.toBe(tableNotThereYet);
	});

	it('fails aloud on any other database failure', async () => {
		const { service } = serviceThatUpserts(databaseDown);
		await expect(recordAiFirstMapSeen(service, viewing)).rejects.toBe(databaseDown);
	});

	it('answers the day kept, or null when nobody of theirs has seen it', async () => {
		const kept = serviceThatReads({ data: { first_seen_at: '2026-12-03T09:30:00Z' }, error: null });
		expect(await readAiFirstMapSighting(kept, organisationId)).toBe('2026-12-03T09:30:00Z');
		expect(await readAiFirstMapSighting(serviceThatReads({ data: null, error: null }), organisationId)).toBeNull();
	});
});
