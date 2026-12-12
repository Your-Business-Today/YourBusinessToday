import { error, json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { deployedCommitHeaders } from '$lib/server/watch/deployedCommit';
import { isCronSecretValid } from '$lib/server/watch/isCronSecretValid';
import { runWatchSource } from '$lib/server/watch/runWatchSource';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { resolveWatchSource } from '$lib/server/watch/watchSources';
import { WatchCheckFailure } from '$lib/server/watch/watchCheckFailure';
import type { WatchSource } from '$lib/server/watch/watchSource';
import type { RequestHandler } from './$types';
import type { SupabaseClient } from '@supabase/supabase-js';

const longestRunSeconds = 300;
const checkFailedStatus = 500;

export const config = { maxDuration: longestRunSeconds };

/**
 * Vercel's cron runner knocks here on its schedule, and a person's button or Claude knocks to start a run in the background (startBackgroundRun);
 * the named watcher runs on the service client and reports where it got to.
 * Every answer names the commit this deployment was built from, so a knock fired for one deploy can tell whether it reached it.
 */
export const GET: RequestHandler = async ({ params, request, setHeaders }) => {
	setHeaders(deployedCommitHeaders());
	if (!env.CRON_SECRET) error(503, 'watch_not_configured');
	const authorisation = request.headers.get('authorization');
	const isCronRunner = isCronSecretValid(authorisation, env.CRON_SECRET);
	if (!isCronRunner) error(401, 'unauthorised');
	const supabase = supabaseServiceClient();
	const source = await resolveWatchSource(supabase, params.source);
	if (source === null) error(404, 'unknown_source');
	return runAndAnswer(supabase, source);
};

/** A check that found something wanting answers with its finding, so the knock that asked for it can show it. */
async function runAndAnswer(supabase: SupabaseClient, source: WatchSource): Promise<Response> {
	try {
		return json(await runWatchSource(supabase, source));
	} catch (failure) {
		if (!(failure instanceof WatchCheckFailure)) throw failure;
		return json({ source: source.name, note: failure.message, isFinished: false }, { status: checkFailedStatus });
	}
}
