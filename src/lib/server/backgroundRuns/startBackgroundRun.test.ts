import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';

const { latest, knocked } = vi.hoisted(() => ({ latest: { run: null as BackgroundRun | null }, knocked: vi.fn() }));

vi.mock('./readBackgroundRun', () => ({ readBackgroundRun: async () => latest.run }));
vi.mock('./knockWatchDoor', () => ({ knockWatchDoor: knocked }));

const { startBackgroundRun } = await import('./startBackgroundRun');

const supabase = {} as SupabaseClient;
const finished: BackgroundRun = { startedAt: '2026-12-12T09:00:00Z', isRunning: false, hasStopped: false, rowsWritten: 2, stage: '', note: 'done', secondsRunning: 600 };

describe('startBackgroundRun', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		latest.run = finished;
		knocked.mockResolvedValue(null);
	});

	it('knocks the door for the source and answers with the run before', async () => {
		expect(await startBackgroundRun(supabase, 'https://yourbusiness.today', 'pick_more_now')).toEqual({ kind: 'started', run: finished, reason: '' });
		expect(knocked).toHaveBeenCalledWith(supabase, 'https://yourbusiness.today', 'pick_more_now', finished.startedAt);
	});

	it('starts nothing while a run of the source is going', async () => {
		latest.run = { ...finished, isRunning: true, note: '' };
		expect(await startBackgroundRun(supabase, 'https://yourbusiness.today', 'pick_more_now')).toMatchObject({ kind: 'alreadyRunning' });
		expect(knocked).not.toHaveBeenCalled();
	});

	it('says why when the door refused', async () => {
		knocked.mockResolvedValue('the watch door answered 401');
		expect(await startBackgroundRun(supabase, 'https://yourbusiness.today', 'pick_more_now')).toMatchObject({ kind: 'refused', reason: 'the watch door answered 401' });
	});
});
