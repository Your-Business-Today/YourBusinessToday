import { env } from '$env/dynamic/private';
import { readLatestRun } from '$lib/server/watch/watchRunLog';
import type { SupabaseClient } from '@supabase/supabase-js';

/** How long a knock is held open for the door to take the run on; the run then carries on in the door's own function. */
const longestWaitForTheRunMilliseconds = 8_000;
const pollMilliseconds = 400;
const doorPath = '/api/watch/';
const answeredByNobody = undefined;

/** Nothing when the door took the run on, else why it did not. */
export type KnockRefusal = string | null;

/**
 * Knocks the watch door for the named source, as the crons do, and lets go once its run is on the log or the door has answered,
 * so the person's request never waits for the run itself. A door that refuses at once says why.
 */
export async function knockWatchDoor(supabase: SupabaseClient, siteOrigin: string, sourceName: string, startedBefore: string | null): Promise<KnockRefusal> {
	if (!env.CRON_SECRET) return 'background runs are not configured here: the site has no CRON_SECRET';
	const door = new URL(`${doorPath}${encodeURIComponent(sourceName)}`, siteOrigin);
	const knock = new AbortController();
	const { signal } = knock;
	let refusal: KnockRefusal | undefined = answeredByNobody;
	fetch(door, { headers: { authorization: `Bearer ${env.CRON_SECRET}` }, signal }).then(
		(answer) => (refusal = answer.ok ? null : `the watch door answered ${answer.status}`),
		(failure) => (refusal = signal.aborted ? null : String(failure))
	);
	await waitForTheRun(supabase, sourceName, startedBefore, () => refusal !== answeredByNobody);
	knock.abort();
	return refusal ?? null;
}

async function waitForTheRun(supabase: SupabaseClient, sourceName: string, startedBefore: string | null, hasAnswered: () => boolean): Promise<void> {
	const giveUpAt = Date.now() + longestWaitForTheRunMilliseconds;
	while (Date.now() < giveUpAt) {
		if (hasAnswered()) return;
		if (await isNewRunLogged(supabase, sourceName, startedBefore)) return;
		await new Promise((resolve) => setTimeout(resolve, pollMilliseconds));
	}
}

async function isNewRunLogged(supabase: SupabaseClient, sourceName: string, startedBefore: string | null): Promise<boolean> {
	const latest = await readLatestRun(supabase, sourceName);
	if (latest === null) return false;
	return latest.startedAt !== startedBefore;
}
