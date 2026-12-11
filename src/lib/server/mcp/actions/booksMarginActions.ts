import { ukClockAt } from '$lib/data/ukClock';
import { describeMargins } from '$lib/data/books/margins/describeMargins';
import { readMargins } from '$lib/server/books/margins/readMargins';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField, periodEndField, periodStartField } from './booksFields';
import { booksReportActions } from './booksReportActions';

const askedDay = (candidate: unknown) => (candidate === undefined || candidate === null || candidate === '' ? null : String(candidate));

export const booksMarginActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_margins',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read the gross profit and margin on an organisation's invoices issued in a period, by invoice, customer and cost centre, from the costs mapped to each invoice; the financial year to date when no period is given",
		guidance: 'Give the whole period first, then the least profitable customers and invoices. A cost not mapped to an invoice counts nowhere: list_costs_to_map lists them.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField, periodStart: periodStartField, periodEnd: periodEndField }, ['organisationId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const asked = { periodStart: askedDay(input.periodStart), periodEnd: askedDay(input.periodEnd) };
				return describeMargins(organisation.name, await readMargins(caller.supabase, organisation.id, asked, ukClockAt(new Date()).date));
			})
	}),
	...booksReportActions
];
