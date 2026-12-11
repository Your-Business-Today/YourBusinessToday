import { error } from '@sveltejs/kit';
import { askedPeriodOf } from '$lib/data/books/page/booksPeriodQuery';
import { booksReportsPathOf, reportDownloadPathOf } from '$lib/data/books/page/reportPaths';
import { isReportKey } from '$lib/data/books/reportsSection/reportKeys';
import { ukClockAt } from '$lib/data/ukClock';
import { readOneReport } from '$lib/server/books/reportsSection/readOneReport';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

const httpNotFound = 404;

/** The layout has already let the person into the organisation's books, so the service client may read its shared costs. */
export const load: PageServerLoad = async ({ parent, params, url }) => {
	const { booksOrganisation } = await parent();
	const organisationId = booksOrganisation.id;
	const reportKey = params.report;
	if (!isReportKey(reportKey)) error(httpNotFound, 'The Reports section holds no such report.');
	const asked = askedPeriodOf(url.searchParams);
	const report = await readOneReport(supabaseServiceClient(), organisationId, { reportKey, asked, today: ukClockAt(new Date()).date });
	const reportsHref = booksReportsPathOf(organisationId, asked);
	const downloadHref = reportDownloadPathOf(organisationId, reportKey, asked);
	if (typeof report === 'string') return { asked, period: null, statement: null, refusal: report, reportsHref, downloadHref };
	return { asked, period: report.period, statement: report.statement, refusal: null, reportsHref, downloadHref };
};
