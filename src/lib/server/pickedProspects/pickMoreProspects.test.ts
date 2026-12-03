import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({
	pickedCounts: [] as number[],
	isConfigured: true,
	screen: null as { id: string; patchId: string } | null,
	listedMost: [] as number[],
	pickerRuns: 0,
	screenTurns: 0
}));

vi.mock('./pickedProspectWriter', () => ({ countPickedProspects: async () => fake.pickedCounts.shift() ?? 0 }));
vi.mock('$lib/server/companiesHouse/companiesHouseRequest', () => ({ isCompaniesHouseConfigured: () => fake.isConfigured }));
vi.mock('$lib/server/cashScreens/cashScreenWriter', () => ({ readOldestUnfinishedScreen: async () => fake.screen }));
vi.mock('$lib/server/patches/getPatch', () => ({ getPatch: async () => ({ name: 'Surbiton' }) }));
vi.mock('$lib/server/cashScreens/carryOnCashScreen', () => ({
	carryOnCashScreen: async () => {
		fake.screenTurns += 1;
		return { lastDone: '01', screenedThisTurn: 44, companiesDone: 88, companyCount: 424, isFinished: false, secondsUntilMoreCalls: 0 };
	}
}));
vi.mock('$lib/server/watch/runWatchSource', () => ({ runWatchSource: async () => (fake.pickerRuns += 1) }));
vi.mock('./readPickedProspects', () => ({
	mostPickedListed: 200,
	readPickedProspects: async (_supabase: unknown, _listing: unknown, most: number) => {
		fake.listedMost.push(most);
		return [];
	}
}));

const { pickMoreProspects } = await import('./pickMoreProspects');

const supabase = {} as SupabaseClient;

describe('pickMoreProspects', () => {
	beforeEach(() => {
		Object.assign(fake, { pickedCounts: [], isConfigured: true, screen: null, listedMost: [], pickerRuns: 0, screenTurns: 0 });
	});

	it('reads more of the waiting screen, runs the picker and lists only the firms it newly picked', async () => {
		fake.screen = { id: 'screen', patchId: 'territory' };
		fake.pickedCounts = [18, 21];
		const report = await pickMoreProspects(supabase, Date.now());
		expect(fake.screenTurns).toBe(1);
		expect(fake.pickerRuns).toBe(1);
		expect(report.newlyPickedCount).toBe(3);
		expect(fake.listedMost).toEqual([3]);
		expect(report.screenRead).toMatchObject({ territoryName: 'Surbiton' });
	});

	it('still picks from readings already kept when no screen waits, and lists nothing when nothing is new', async () => {
		fake.pickedCounts = [18, 18];
		const report = await pickMoreProspects(supabase, Date.now());
		expect(fake.pickerRuns).toBe(1);
		expect(report.screenRead).toBeNull();
		expect(report.newlyPickedCount).toBe(0);
		expect(fake.listedMost).toEqual([]);
	});

	it('reads no screen when Companies House is not configured', async () => {
		fake.isConfigured = false;
		fake.screen = { id: 'screen', patchId: 'territory' };
		const report = await pickMoreProspects(supabase, Date.now());
		expect(fake.screenTurns).toBe(0);
		expect(report.isCompaniesHouseConfigured).toBe(false);
	});
});
