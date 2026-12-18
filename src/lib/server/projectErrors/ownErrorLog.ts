import { env } from '$env/dynamic/private';
import { isRefusedReport, validateErrorReport } from '$lib/data/projectErrors/validateErrorReport';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { recordProjectError } from './keptProjectErrors';

/** Your Business Today's own project, whose error log on its Errors page is where the site counts its own failures. */
export const yourBusinessTodayProjectId = '121925ec-bf29-46a2-bd62-374f3ca05648';

/**
 * Counts one of the site's own failures into its project's error log. A failure to count it is
 * logged and swallowed: the person's request goes on, and a second failure must not replace the first.
 */
export async function recordOwnError(whatFailed: string, whereFailed: string): Promise<void> {
	const report = validateErrorReport({ whatFailed, whereFailed, release: env.VERCEL_GIT_COMMIT_SHA ?? '' }, new Date());
	try {
		if (isRefusedReport(report)) throw new Error(report.refusal);
		await recordProjectError(supabaseServiceClient(), yourBusinessTodayProjectId, report);
	} catch (failure) {
		console.error(JSON.stringify({ level: 'error', whatFailed, whereFailed, recordingFailed: String(failure) }));
	}
}
