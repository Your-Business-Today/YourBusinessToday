import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkCompanyOnOpening, openingCheckMilliseconds } from './checkCompanyOnOpening';

const fake = vi.hoisted(() => ({ sweep: async () => 0 as number }));
const companyNumber = '01234567';
const longAgo = '2026-01-01T00:00:00Z';

vi.mock('$lib/server/companiesHouse/companiesHouseRequest', () => ({ isCompaniesHouseConfigured: () => true }));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('$lib/server/register/filingsWriter', () => ({ readCompanyToCheck: async () => ({ companyNumber, filingsCheckedAt: longAgo }) }));
vi.mock('$lib/server/register/sweepCompanyFilings', () => ({ sweepCompanyFilings: () => fake.sweep() }));

function neverAnswers(): Promise<number> {
	return new Promise(() => undefined);
}

describe('checkCompanyOnOpening', () => {
	afterEach(() => vi.useRealTimers());

	it('lets the page draw once the opening allowance is spent, however long Companies House takes', async () => {
		vi.useFakeTimers();
		fake.sweep = neverAnswers;
		let isDone = false;
		const opening = checkCompanyOnOpening(companyNumber).then(() => (isDone = true));
		await vi.advanceTimersByTimeAsync(openingCheckMilliseconds);
		await opening;
		expect(isDone).toBe(true);
	});

	it('waits for a check that answers within the allowance', async () => {
		const swept = vi.fn(async () => 1);
		fake.sweep = swept;
		await checkCompanyOnOpening(companyNumber);
		expect(swept).toHaveBeenCalledOnce();
	});

	it('never fails the page when the check fails', async () => {
		fake.sweep = async () => Promise.reject(new Error('Companies House answered with status 429'));
		await expect(checkCompanyOnOpening(companyNumber)).resolves.toBeUndefined();
	});
});
