import { describePickMoreOnPage } from '$lib/data/pickedProspects/pickMoreAnswer';
import { pickMoreProspects } from './pickMoreProspects';
import { pickMoreReadingMilliseconds } from '$lib/data/pickedProspects/pickMoreTiming';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

/** The longest a page that picks more may take: a turn of reading and the pick after it. */
export const longestPickSeconds = 300;

/** The Pick more now button, on any page that lists the picked firms: what it picked and how far the screen got. */
export const pickMoreFormActions = {
	pickMore: async ({ locals }: Pick<RequestEvent, 'locals'>) => {
		await requireStaff(locals);
		const report = await pickMoreProspects(locals.supabase, Date.now() + pickMoreReadingMilliseconds);
		return { message: describePickMoreOnPage(report) };
	}
};
