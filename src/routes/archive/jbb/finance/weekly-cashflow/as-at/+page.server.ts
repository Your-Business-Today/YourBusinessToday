import { ukToday } from '$lib/data/ukClock';
import { weeklyCashflowAsAtOf } from '$lib/legacyArchives/jbb/finance/weeklyCashflowAsAt';
import { weeksOutOf } from '$lib/legacyArchives/jbb/finance/weeklyCashflowAccuracy';
import { readWeeklyCashflowSnapshotsOf } from '$lib/server/legacyArchives/jbb/finance/weeklyCashflowSnapshotsReader';
import type { PageServerLoad } from './$types';

const calendarDay = /^\d{4}-\d{2}-\d{2}$/;

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const askedDay = url.searchParams.get('asAt') ?? '';
	const asAtDay = calendarDay.test(askedDay) ? askedDay : ukToday();
	const weeksOut = weeksOutOf(url.searchParams.get('weeksOut'));
	if (archive === null) return { asAt: weeklyCashflowAsAtOf([], asAtDay, weeksOut) };
	const snapshots = await readWeeklyCashflowSnapshotsOf(locals.supabase, archive);
	return { asAt: weeklyCashflowAsAtOf(snapshots, asAtDay, weeksOut) };
};
