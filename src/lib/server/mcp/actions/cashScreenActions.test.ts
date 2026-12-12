import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cashScreenActions } from './cashScreenActions';
import { howToCarryOn } from '$lib/data/cashScreenAnswer';
import { screenId, screenOf } from '$lib/server/cashScreens/cashScreen.fixture';
import type { McpCaller } from '../resolveMcpCaller';

const staff = { accountId: 'staff-1', supabase: {} } as unknown as McpCaller;
const territory = { id: '33333333-3333-4333-8333-333333333333', name: 'Surbiton' };

const { companiesHouse, screenRead, screenStarted, screenCarriedOn } = vi.hoisted(() => ({
	companiesHouse: { isConfigured: true },
	screenRead: vi.fn(),
	screenStarted: vi.fn(),
	screenCarriedOn: vi.fn()
}));
const startedNothingBefore = { kind: 'started', run: null, reason: '' };

vi.mock('$lib/server/companiesHouse/companiesHouseRequest', () => ({ isCompaniesHouseConfigured: () => companiesHouse.isConfigured }));
vi.mock('$lib/server/register/watchRegister', () => ({ companiesHouseNotConfigured: 'Companies House is not configured.' }));
vi.mock('$lib/server/cashScreens/cashScreenWriter', () => ({ getCashScreen: screenRead, startCashScreen: screenStarted }));
vi.mock('$lib/server/backgroundRuns/startBackgroundRun', () => ({ startBackgroundRun: screenCarriedOn }));
vi.mock('$lib/server/patches/getPatch', () => ({ getPatch: async () => territory }));

function run(name: string, input: Record<string, unknown>) {
	const action = cashScreenActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(staff, input);
}

describe('screening a territory for cash through the connector', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		companiesHouse.isConfigured = true;
		screenRead.mockResolvedValue(screenOf());
		screenStarted.mockResolvedValue(screenOf());
		screenCarriedOn.mockResolvedValue(startedNothingBefore);
	});

	it('starts a screen and says to carry it on, because nothing in the background will soon', async () => {
		expect(await run('start_cash_screen', { patchId: territory.id, sicCode: '41' })).toBe(`Started screen ${screenId} of Surbiton. ${howToCarryOn}`);
	});

	it("starts the screen's next turn in the background under the screen's own name, and answers at once", async () => {
		const answer = await run('carry_on_cash_screen', { screenId });
		expect(answer).toContain('The next turn of the screen started in the background');
		expect(answer).toContain('read_cash_screen');
		expect(screenCarriedOn).toHaveBeenCalledWith(staff.supabase, 'https://yourbusiness.today', `cash_screen:${screenId}`);
	});

	it('screens nothing more of a screen that is finished, and says to read it', async () => {
		screenRead.mockResolvedValue(screenOf({ finishedAt: '2026-11-15T18:30:00Z' }));
		expect(await run('carry_on_cash_screen', { screenId })).toBe('That screen is finished: read it with read_cash_screen.');
		expect(screenCarriedOn).not.toHaveBeenCalled();
	});

	it('refuses an id no screen has', async () => {
		screenRead.mockResolvedValue(null);
		expect(await run('carry_on_cash_screen', { screenId: 'not-a-screen' })).toBe("No cash screen has that id: list_cash_screens gives a territory's, and start_cash_screen starts one.");
		expect(screenCarriedOn).not.toHaveBeenCalled();
	});

	it('screens nothing without a Companies House key, and says so', async () => {
		companiesHouse.isConfigured = false;
		expect(await run('carry_on_cash_screen', { screenId })).toBe('Companies House is not configured.');
		expect(screenCarriedOn).not.toHaveBeenCalled();
	});
});
