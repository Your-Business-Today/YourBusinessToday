import { companyDetails } from '$lib/data/companyDetails';
import { describeBackgroundStart, type BackgroundWork } from '$lib/data/backgroundRuns/backgroundRunAnswer';
import { startBackgroundRun } from '$lib/server/backgroundRuns/startBackgroundRun';
import type { McpCaller } from '../resolveMcpCaller';

/** Starts a watcher as its own background run for a connector call, and says so: the call answers in seconds, whatever outside service the run waits on. */
export async function startFromConnector(caller: McpCaller, sourceName: string, work: BackgroundWork): Promise<string> {
	const siteOrigin = caller.siteOrigin ?? companyDetails.websiteUrl;
	const start = await startBackgroundRun(caller.supabase, siteOrigin, sourceName);
	return describeBackgroundStart(start, work);
}
