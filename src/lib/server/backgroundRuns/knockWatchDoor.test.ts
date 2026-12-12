import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const { environment, runs } = vi.hoisted(() => ({ environment: { CRON_SECRET: 'secret' as string | undefined }, runs: [] as ({ startedAt: string } | null)[] }));

vi.mock('$env/dynamic/private', () => ({ env: environment }));
vi.mock('$lib/server/watch/watchRunLog', () => ({ readLatestRun: async () => (runs.length > 1 ? runs.shift() : runs[0]) ?? null }));

const { knockWatchDoor } = await import('./knockWatchDoor');

const supabase = {} as SupabaseClient;
const before = '2026-12-12T09:00:00Z';
const neverAnswers = () => new Promise<Response>(() => {});

describe('knockWatchDoor', () => {
	beforeEach(() => {
		environment.CRON_SECRET = 'secret';
		runs.length = 0;
	});

	afterEach(() => vi.unstubAllGlobals());

	it('lets go once the run is on the log, with the cron secret on the knock', async () => {
		const knock = vi.fn(neverAnswers);
		vi.stubGlobal('fetch', knock);
		runs.push({ startedAt: before }, { startedAt: '2026-12-12T09:10:00Z' });
		expect(await knockWatchDoor(supabase, 'https://yourbusiness.today', 'cash_screen:1', before)).toBeNull();
		const [door, options] = knock.mock.calls[0] as unknown as [URL, RequestInit];
		expect(String(door)).toBe('https://yourbusiness.today/api/watch/cash_screen%3A1');
		expect(options.headers).toEqual({ authorization: 'Bearer secret' });
		expect(options.signal?.aborted).toBe(true);
	});

	it('says why when the door refuses the knock', async () => {
		vi.stubGlobal('fetch', async () => new Response('unknown_source', { status: 404 }));
		runs.push({ startedAt: before });
		expect(await knockWatchDoor(supabase, 'https://yourbusiness.today', 'nothing', before)).toBe('the watch door answered 404');
	});

	it('knocks nothing where there is no cron secret', async () => {
		environment.CRON_SECRET = undefined;
		const knock = vi.fn(neverAnswers);
		vi.stubGlobal('fetch', knock);
		expect(await knockWatchDoor(supabase, 'https://yourbusiness.today', 'pick_more_now', null)).toContain('CRON_SECRET');
		expect(knock).not.toHaveBeenCalled();
	});
});
