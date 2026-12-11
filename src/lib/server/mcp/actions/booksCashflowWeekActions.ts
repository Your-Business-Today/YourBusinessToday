import { ukClockAt } from '$lib/data/ukClock';
import { cashflowGroupLabels, type CashflowGroup } from '$lib/data/books/cashflow/weeks/cashflowGroups';
import { describeCashflowWeeks } from '$lib/data/books/cashflow/weeks/describeCashflowWeeks';
import { cashflowWeekFields } from '$lib/server/books/cashflowWeeks/cashflowWeekFields';
import { cashflowWeeksOf } from '$lib/server/books/cashflowWeeks/cashflowWeeksOf';
import { placeCashflowItem } from '$lib/server/books/cashflowWeeks/itemPlacings';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { cashflowItemIdField } from './booksCashflowFields';

const { costCentreId, group, dayOfMonth } = cashflowWeekFields;
const organisationId = booksOrganisationField;

export const booksCashflowWeekActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_cashflow_weeks',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read an organisation's next thirteen weeks of cash, week by week: money in and out by group (receipts, suppliers, subcontractors, labour, staff, overheads) and the cash at bank after each, for the whole company or one cost centre",
		guidance: 'Give the person the week the cash runs out in first, when it does, then the weeks.',
		inputSchema: objectSchema({ organisationId, costCentreId }, ['organisationId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const { grid, costCentreName } = await cashflowWeeksOf(caller.supabase, organisation.id, { asAt: ukClockAt(new Date()).date, costCentreId: input.costCentreId });
				return describeCashflowWeeks(organisation.name, grid, costCentreName);
			})
	}),
	moduleAction('books', {
		name: 'place_cashflow_item',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'place an item of the cashflow forecast in the weekly grid: the group it counts in and the day of each month it comes round',
		guidance: 'Place it as the person says. Until placed, money in counts as receipts and money out as overheads, on the first of the month.',
		inputSchema: objectSchema({ organisationId, cashflowItemId: cashflowItemIdField, group, dayOfMonth }, ['organisationId', 'cashflowItemId', 'group']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const title = await placeCashflowItem(caller.supabase, organisation.id, input.cashflowItemId, input);
				return `Cashflow item ${title} now counts in ${cashflowGroupLabels[input.group as CashflowGroup]}, on day ${input.dayOfMonth ?? 1} of the month.`;
			})
	})
];
