import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({
	pickedCounts: [] as number[],
	isConfigured: true,
	screen: null as { id: string; patchId: string } | null,
	stagesPassed: [] as number[],
	pickerRuns: 0,
	screenTurns: 0
}));

vi.mock('./pickedProspectWriter', () => ({ countPickedProspects: async () => fake.pickedCounts.shift() ?? 0 }));
vi.mock('$lib/server/companiesHouse/companiesHouseRequest', () => ({ isCompaniesHouseConfigured: () => fake.isConfigured }));
vi.mock('$lib/server/coverage/screenToCarryOn', () => ({ screenToCarryOn: async () => fake.screen }));
vi.mock('$lib/server/patches/getPatch', () => ({ getPatch: async () => ({ name: 'Surbiton' }) }));
vi.mock('$lib/server/cashScreens/carryOnCashScreen', () => ({
	carryOnCashScreen: async () => {
		fake.screenTurns += 1;
		return { lastDone: '01', screenedThisTurn: 44, companiesDone: 88, companyCount: 424, isFinished: false, secondsUntilMoreCalls: 0 };
	}
}));
vi.mock('$lib/server/watch/runWatchSource', () => ({ runWatchSource: async () => (fake.pickerRuns += 1) }));
const { pickMoreProspects } = await import('./pickMoreProspects');

const supabase = {} as SupabaseClient;

describe('pickMoreProspects', () => {
	beforeEach(() => {
		Object.assign(fake, { pickedCounts: [], isConfigured: true, screen: null, stagesPassed: [], pickerRuns: 0, screenTurns: 0 });
	});

	it('reads more of the waiting screen, says so as picking starts, and counts only the firms it newly picked', async () => {
		fake.screen = { id: 'screen', patchId: 'territory' };
		fake.pickedCounts = [18, 21];
		const stages = { picking: async (companiesRead: number) => void fake.stagesPassed.push(companiesRead) };
		const report = await pickMoreProspects(supabase, Date.now(), stages);
		expect(fake.screenTurns).toBe(1);
		expect(fake.pickerRuns).toBe(1);
		expect(report.newlyPickedCount).toBe(3);
		expect(fake.stagesPassed).toEqual([44]);
		expect(report.screenRead).toMatchObject({ territoryName: 'Surbiton' });
	});

	it('still picks from readings already kept when no screen waits', async () => {
		fake.pickedCounts = [18, 18];
		const report = await pickMoreProspects(supabase, Date.now());
		expect(fake.pickerRuns).toBe(1);
		expect(report.screenRead).toBeNull();
		expect(report.newlyPickedCount).toBe(0);
	});

	it('reads no screen when Companies House is not configured', async () => {
		fake.isConfigured = false;
		fake.screen = { id: 'screen', patchId: 'territory' };
		const report = await pickMoreProspects(supabase, Date.now());
		expect(fake.screenTurns).toBe(0);
		expect(report.isCompaniesHouseConfigured).toBe(false);
	});
});
