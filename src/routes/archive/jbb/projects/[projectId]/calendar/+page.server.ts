import { error } from '@sveltejs/kit';
import { readProjectCalendarOf } from '$lib/server/legacyArchives/jbb/calendar/calendarReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const calendar = await readProjectCalendarOf(locals.supabase, archive, params.projectId);
	if (calendar === null) error(notFound, noSuchProject);
	return calendar;
};
