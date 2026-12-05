import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { screenToCarryOn } from './screenToCarryOn';
import type { QueuedDistrict } from '$lib/data/coverage/coverQueue';

const unread = { coverStartedAt: null, coveredAt: null, coverAskedAt: null, territoryId: 'kingston-id', territoryName: 'Kingston' };
const fake = { narrowed: null as { id: string } | null, districts: [] as QueuedDistrict[], started: [] as string[] };

vi.mock('$env/static/public', () => ({ PUBLIC_SUPABASE_URL: 'https://files.example/', PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'a-key' }));
vi.mock('$lib/server/cashScreens/cashScreenWriter', () => ({
	readOldestNarrowedScreen: async () => fake.narrowed,
	readUnfinishedScreenOfDistrict: async () => null,
	startDistrictScreen: async (_supabase: unknown, _territoryId: string, outcode: string) => ({ id: `screen-of-${outcode}` })
}));
vi.mock('./districtCoverWriter', () => ({
	readQueuedDistricts: async () => fake.districts,
	markCoverStarted: async (_supabase: unknown, outcode: string) => fake.started.push(outcode)
}));

const supabase = {} as SupabaseClient;

beforeEach(() => {
	fake.narrowed = null;
	fake.started = [];
	fake.districts = [
		{ ...unread, outcode: 'KT1', coverPosition: 2 },
		{ ...unread, outcode: 'KT6', coverPosition: 1 }
	];
});

describe('the screen the covering run reads next', () => {
	it('starts the district that is first in the reading order', async () => {
		expect(await screenToCarryOn(supabase)).toMatchObject({ id: 'screen-of-KT6' });
		expect(fake.started).toEqual(['KT6']);
	});

	it('reads a screen someone narrowed to a sector or a trade before any district', async () => {
		fake.narrowed = { id: 'narrowed-screen' };
		expect(await screenToCarryOn(supabase)).toMatchObject({ id: 'narrowed-screen' });
		expect(fake.started).toEqual([]);
	});

	it('has nothing to read once every district is covered', async () => {
		fake.districts = fake.districts.map((district) => ({ ...district, coveredAt: '2026-12-05T03:00:00Z' }));
		expect(await screenToCarryOn(supabase)).toBeNull();
	});
});
