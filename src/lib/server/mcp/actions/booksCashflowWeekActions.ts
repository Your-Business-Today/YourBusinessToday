import { ukClockAt } from '$lib/data/ukClock';
import { cashflowGroupLabels, type CashflowGroup } from '$lib/data/books/cashflow/weeks/cashflowGroups';
import { describeCashflowWeek } from '$lib/data/books/cashflow/weeks/describeCashflowWeek';
import { describeCashflowWeeks } from '$lib/data/books/cashflow/weeks/describeCashflowWeeks';
import { cashflowWeekFields } from '$lib/server/books/cashflowWeeks/cashflowWeekFields';
import { cashflowWeekOf } from '$lib/server/books/cashflowWeeks/cashflowWeekOf';
import { cashflowWeeksOf } from '$lib/server/books/cashflowWeeks/cashflowWeeksOf';
import { placeCashflowItem } from '$lib/server/books/cashflowWeeks/itemPlacings';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { cashflowItemIdField } from './booksCashflowFields';

const { costCentreId, group, dayOfMonth, isProposed, isLeavingOutProposed, weekOf } = cashflowWeekFields;
const organisationId = booksOrganisationField;

export const booksCashflowWeekActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_cashflow_weeks',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read an organisation's next thirteen weeks of cash, week by week, fed from its unpaid invoices and bills, billing schedules, loans and forecast items: money in and out by group (receipts, suppliers, subcontractors, labour, staff, overheads), what is only proposed, and the cash at bank after each, for the whole company or one cost centre",
		guidance: 'Give the person the week the cash runs out in first, when it does, then the weeks. read_cashflow_week opens a week to the records behind it.',
		inputSchema: objectSchema({ organisationId, costCentreId, isLeavingOutProposed }, ['organisationId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const asked = { asAt: ukClockAt(new Date()).date, costCentreId: input.costCentreId, isLeavingOutProposed: input.isLeavingOutProposed };
				const { grid, costCentreName } = await cashflowWeeksOf(caller.supabase, organisation.id, asked);
				return describeCashflowWeeks(organisation.name, grid, costCentreName);
			})
	}),
	moduleAction('books', {
		name: 'read_cashflow_week',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'open one week of the thirteen-week cashflow grid: its figures and every sum behind them, each with the invoice, bill, item, billing schedule or loan it comes from',
		guidance: 'Name each sum by where it comes from; the record and the action that opens it follow each line.',
		inputSchema: objectSchema({ organisationId, weekOf, costCentreId, isLeavingOutProposed }, ['organisationId', 'weekOf']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const asked = { asAt: ukClockAt(new Date()).date, weekOf: input.weekOf, costCentreId: input.costCentreId, isLeavingOutProposed: input.isLeavingOutProposed };
				const { week, entries, isCountingProposed } = await cashflowWeekOf(caller.supabase, organisation.id, asked);
				return describeCashflowWeek(week, entries, isCountingProposed);
			})
	}),
	moduleAction('books', {
		name: 'place_cashflow_item',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'place an item of the cashflow forecast in the weekly grid: the group it counts in, the day of each month it comes round, and whether it is only proposed',
		guidance: 'Place it as the person says. Until placed, money in counts as receipts and money out as overheads, on the first of the month.',
		inputSchema: objectSchema({ organisationId, cashflowItemId: cashflowItemIdField, group, dayOfMonth, isProposed }, ['organisationId', 'cashflowItemId', 'group']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const title = await placeCashflowItem(caller.supabase, organisation.id, input.cashflowItemId, input);
				const proposed = input.isProposed === true ? ', as proposed' : '';
				return `Cashflow item ${title} now counts in ${cashflowGroupLabels[input.group as CashflowGroup]}, on day ${input.dayOfMonth ?? 1} of the month${proposed}.`;
			})
	})
];
