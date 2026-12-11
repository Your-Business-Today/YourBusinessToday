import { error } from '@sveltejs/kit';
import { askedPeriodOf } from '$lib/data/books/page/booksPeriodQuery';
import { reportCsvOf, reportFileNameOf } from '$lib/data/books/reportsSection/reportCsv';
import { ukClockAt } from '$lib/data/ukClock';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { attachmentResponse } from '$lib/server/clientDocuments/attachmentResponse';
import { readOneReport } from '$lib/server/books/reportsSection/readOneReport';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const httpBadRequest = 400;
const csvContentType = 'text/csv; charset=utf-8';

/** One report as a CSV file, behind the same check as the Books page. */
export const GET: RequestHandler = async ({ locals, params, url }) => {
	const { organisation } = await requireOrganisationModule(locals, params.organisationId, 'books');
	const reportAsked = { reportKey: params.report, asked: askedPeriodOf(url.searchParams), today: ukClockAt(new Date()).date };
	const report = await readOneReport(supabaseServiceClient(), organisation.id, reportAsked);
	if (typeof report === 'string') error(httpBadRequest, report);
	const { statement, period } = report;
	const fileBytes = new TextEncoder().encode(reportCsvOf(statement));
	return attachmentResponse(fileBytes, reportFileNameOf(statement, period.end), csvContentType);
};
