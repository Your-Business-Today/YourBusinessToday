import { askedPeriodOf } from '$lib/data/books/page/booksPeriodQuery';
import { reportDownloadPathOf, reportPathOf } from '$lib/data/books/page/reportPaths';
import { ukClockAt } from '$lib/data/ukClock';
import { readReportSheets } from '$lib/server/books/reportsSection/readReportSheets';
import { reportLinkersOf } from '$lib/server/books/reportsSection/reportLinkers';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read its shared costs. */
export const load: PageServerLoad = async ({ parent, url }) => {
	const { booksOrganisation } = await parent();
	const organisationId = booksOrganisation.id;
	const asked = askedPeriodOf(url.searchParams);
	const today = ukClockAt(new Date()).date;
	const sheets = await readReportSheets(supabaseServiceClient(), organisationId, asked, today, reportLinkersOf(organisationId));
	if (typeof sheets === 'string') return { asked, period: null, reports: [], refusal: sheets };
	const reports = sheets.sheets.map(({ key, title, caption }) => ({
		key,
		title,
		caption,
		href: reportPathOf(organisationId, key, asked),
		downloadHref: reportDownloadPathOf(organisationId, key, asked)
	}));
	return { asked, period: sheets.period, reports, refusal: null };
};
