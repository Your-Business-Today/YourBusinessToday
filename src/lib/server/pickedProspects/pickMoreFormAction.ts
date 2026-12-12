import { fail, type RequestEvent } from '@sveltejs/kit';
import { backgroundStartKinds } from '$lib/data/backgroundRuns/backgroundStartKind';
import { describePickMoreStart } from '$lib/data/pickedProspects/pickMoreRunLine';
import { pickMoreNowSourceName } from './pickMoreNowSource';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { startBackgroundRun } from '$lib/server/backgroundRuns/startBackgroundRun';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

const notStartedStatus = 503;

/** The Pick more now button, on any page that lists the picked firms: starts a background run and answers at once. */
export const pickMoreFormActions = {
	pickMore: async ({ locals, url }: Pick<RequestEvent, 'locals' | 'url'>) => {
		await requireStaff(locals);
		const start = await startBackgroundRun(supabaseServiceClient(), url.origin, pickMoreNowSourceName);
		if (start.kind === backgroundStartKinds.refused) return fail(notStartedStatus, { message: `Picking more could not start: ${start.reason}.` });
		return { message: describePickMoreStart(start.kind) };
	}
};
