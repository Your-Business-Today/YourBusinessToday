import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const { watchers } = vi.hoisted(() => ({ watchers: vi.fn() }));
vi.mock('$lib/server/companiesHouse/companiesHouseRequest', () => ({ isCompaniesHouseConfigured: () => false }));
vi.mock('./newsWatchers', () => ({ findNewsWatchers: watchers }));

const { gatherWatchedCompanyFilings, watchedFilingsOff } = await import('./gatherWatchedCompanyFilings');

describe('the watched companies’ filings without a Companies House key', () => {
	it('reads nothing and says plainly that filings are off until the key exists', async () => {
		const outcome = await gatherWatchedCompanyFilings({} as SupabaseClient, { resumeMarker: '', wasLastRunFinished: true }, async () => {});
		expect(outcome).toEqual({ rowsWritten: 0, resumeMarker: '', note: watchedFilingsOff, isFinished: true });
		expect(watchers).not.toHaveBeenCalled();
	});
});
