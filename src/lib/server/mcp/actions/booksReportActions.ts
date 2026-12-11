import { ukClockAt } from '$lib/data/ukClock';
import { describeReport, describeReportList } from '$lib/data/books/reportsSection/describeReports';
import { reportKeys } from '$lib/data/books/reportsSection/reportKeys';
import { reportDownloadAddressOf } from '$lib/data/books/page/reportPaths';
import type { ReportPeriod } from '$lib/data/books/reports/reportPeriod';
import { readOneReport } from '$lib/server/books/reportsSection/readOneReport';
import { readReportSheets } from '$lib/server/books/reportsSection/readReportSheets';
import { reportLinkersOf } from '$lib/server/books/reportsSection/reportLinkers';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readOptionalText, readText, textField, type McpAction } from '../actionTypes';
import { booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField, periodEndField, periodStartField } from './booksFields';

const reportField = textField(`The report by its key, one of ${reportKeys.join(', ')}`);
const periodFields = { organisationId: booksOrganisationField, periodStart: periodStartField, periodEnd: periodEndField };
const periodGuidance = 'With no period the financial year to date is read. Aged debts and aged bills are as they stand today, whatever the period.';

const askedOf = (input: Record<string, unknown>) => ({ periodStart: readOptionalText(input, 'periodStart'), periodEnd: readOptionalText(input, 'periodEnd') });
const periodAsked = ({ start, end }: ReportPeriod) => ({ periodStart: start, periodEnd: end });
const today = () => ukClockAt(new Date()).date;

export const booksReportActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_reports',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list every report of an organisation's books for a period, as the Reports section shows them, each with the address its spreadsheet downloads from",
		guidance: `${periodGuidance} read_report reads one.`,
		inputSchema: objectSchema(periodFields, ['organisationId']),
		run: async (caller, input, organisation) => {
			const sheets = await readReportSheets(caller.supabase, organisation.id, askedOf(input), today(), reportLinkersOf(organisation.id));
			if (typeof sheets === 'string') return `${booksRefusalOpenings.reading} ${sheets}`;
			const { period } = sheets;
			const reports = sheets.sheets.map((statement) => ({ statement, downloadAddress: reportDownloadAddressOf(organisation.id, statement.key, periodAsked(period)) }));
			return describeReportList({ organisationName: organisation.name, period, reports });
		}
	}),
	moduleAction('books', {
		name: 'read_report',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read one report of an organisation's books for a period, line by line, as the Reports section shows it, with the address its spreadsheet downloads from",
		guidance: `${periodGuidance} Give the person the figures as the books hold them, never rounded or estimated.`,
		inputSchema: objectSchema({ ...periodFields, report: reportField }, ['organisationId', 'report']),
		run: async (caller, input, organisation) => {
			const reportAsked = { reportKey: readText(input, 'report'), asked: askedOf(input), today: today() };
			const report = await readOneReport(caller.supabase, organisation.id, reportAsked);
			if (typeof report === 'string') return `${booksRefusalOpenings.reading} ${report}`;
			const { statement, period } = report;
			return describeReport(organisation.name, statement, reportDownloadAddressOf(organisation.id, statement.key, periodAsked(period)));
		}
	})
];
