import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const { watchers, listed, filed } = vi.hoisted(() => ({ watchers: vi.fn(), listed: vi.fn(), filed: vi.fn() }));

vi.mock('./newsWatchers', () => ({ findNewsWatchers: watchers }));
vi.mock('./fileGatheredStories', async (original) => ({ ...(await original<typeof import('./fileGatheredStories')>()), fileGatheredStories: filed }));

const { gatherNewsByDay, nobodyWatching } = await import('./gatherNewsByDay');
const supabase = {} as SupabaseClient;
const noProgress = async () => {};
const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
const dayBefore = new Date(Date.now() - 2 * 86_400_000).toISOString().slice(0, 10);
const gatherer = { source: 'gov_uk' as const, listDay: listed, storiesFor: () => [] };
const aWatcher = { organisationId: 'org-a', watchList: [{ id: 'hse', kind: 'regulator_or_topic', value: 'health-and-safety-executive', label: '', addedAt: '' }] };

describe('a nightly gathering run', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		listed.mockResolvedValue([]);
		filed.mockResolvedValue({ filed: 2, alreadyFiled: 0, didNotFit: 0 });
	});

	it('reads nothing while no organisation watches anything, and moves on to yesterday', async () => {
		watchers.mockResolvedValue([]);
		const outcome = await gatherNewsByDay(supabase, { resumeMarker: dayBefore, wasLastRunFinished: true }, noProgress, gatherer);
		expect(outcome).toEqual({ rowsWritten: 0, resumeMarker: yesterday, note: nobodyWatching, isFinished: true });
		expect(listed).not.toHaveBeenCalled();
	});

	it('reads each day since the last one read, and files what matched', async () => {
		watchers.mockResolvedValue([aWatcher]);
		const outcome = await gatherNewsByDay(supabase, { resumeMarker: dayBefore, wasLastRunFinished: true }, noProgress, gatherer);
		expect(listed).toHaveBeenCalledWith(yesterday);
		expect(filed).toHaveBeenCalledWith(supabase, 'gov_uk', []);
		expect(outcome).toMatchObject({ rowsWritten: 2, resumeMarker: yesterday, isFinished: true });
	});

	it('has nothing to read when yesterday was read already', async () => {
		watchers.mockResolvedValue([aWatcher]);
		const outcome = await gatherNewsByDay(supabase, { resumeMarker: yesterday, wasLastRunFinished: true }, noProgress, gatherer);
		expect(outcome).toEqual({ rowsWritten: 0, resumeMarker: yesterday, note: 'Nothing new to read.', isFinished: true });
	});
});
