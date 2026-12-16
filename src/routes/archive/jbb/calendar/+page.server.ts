import { readCompanyCalendarIn } from '$lib/server/legacyArchives/jbb/calendar/calendarReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const events = archive === null ? [] : await readCompanyCalendarIn(locals.supabase, archive);
	return { events };
};
