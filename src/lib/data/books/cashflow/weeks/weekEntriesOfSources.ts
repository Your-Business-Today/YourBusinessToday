import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import { BillingScheduleStandings, nextScheduledInvoice, standingOfSchedule } from '../../billingScheduleStanding';
import { monthOfDay, monthStart, shiftMonth, type MonthKey } from '../../monthKey';
import { repaymentMonthsOf } from '../../loanBudget/forecastEntriesOfLoanBudgets';
import type { LoanBudget } from '../../loanBudget/loanBudget';
import { CashflowDirections, type CashflowItem } from '../cashflowItem';
import { isItemMonth } from '../forecastEntriesOfItems';
import { invoiceDatesOf, type ScheduleToForecast } from '../forecastEntriesOfSchedules';
import { groupUnplaced, overheadsGroup, receiptsGroup, unplaced, type CashflowGroup, type ItemPlacing } from './cashflowGroups';
import { entryRecordKinds, isWithin, type EntryRecord, type WeekEntry, type WeeksSpan } from './weekEntry';

const dayDigits = 2;

const [, , itemRecord, scheduleRecord, loanRecord] = entryRecordKinds;

/** A billing schedule as the forecast reads it, with its id so its figures open it. */
export type ScheduleWithId = ScheduleToForecast & { id: string };

/** What every entry from a schedule or a loan carries: its group, no cost centre, never proposed, and its record. */
const counted = (group: CashflowGroup, record: EntryRecord) => ({ group, costCentreId: null, isProposed: false, record });

function monthsOf(span: WeeksSpan): MonthKey[] {
	const last = monthOfDay(span.lastDay);
	const months: MonthKey[] = [];
	for (let month = monthOfDay(span.firstDay); month <= last; month = shiftMonth(month, 1)) months.push(month);
	return months;
}

const dayInMonth = (month: MonthKey, dayOfMonth: number) => `${month}-${String(dayOfMonth).padStart(dayDigits, '0')}`;

/** The forecast items, with where each is placed in the grid and the cost centre it is kept against, by item id. */
export type ItemsToWeek = { items: CashflowItem[]; placings: Map<string, ItemPlacing>; costCentres: Map<string, string> };

/** Every time each item comes round within the span, on its day of the month, in its group. */
export function weekEntriesOfItems(kept: ItemsToWeek, span: WeeksSpan): WeekEntry[] {
	const months = monthsOf(span);
	return kept.items.flatMap((item) => {
		const placing = kept.placings.get(item.id) ?? unplaced;
		const group = placing.group ?? groupUnplaced(item.direction);
		const kind = { group, isProposed: placing.isProposed, record: { kind: itemRecord, id: item.id } };
		const base = { source: item.title, direction: item.direction, amount: item.amount, costCentreId: kept.costCentres.get(item.id) ?? null, ...kind };
		return months.filter((month) => isItemMonth(item, month)).map((month) => ({ ...base, day: dayInMonth(month, placing.dayOfMonth) }));
	}).filter(isWithin(span));
}

/** Every invoice a running schedule will raise, as receipts on the day it falls due once its days to pay have passed. */
export function weekEntriesOfSchedules(schedules: ScheduleWithId[], span: WeeksSpan, booksPaymentTermsDays: number): WeekEntry[] {
	const lastMonth = monthOfDay(span.lastDay);
	const running = schedules.filter((schedule) => standingOfSchedule(schedule) === BillingScheduleStandings.running);
	return running.flatMap((schedule) => {
		const { total } = nextScheduledInvoice(schedule);
		const daysToPay = schedule.paymentTermsDays ?? booksPaymentTermsDays;
		const record = { kind: scheduleRecord, id: schedule.id };
		const base = { source: `${schedule.customerName}: ${schedule.title}`, direction: CashflowDirections.moneyIn, amount: total, ...counted(receiptsGroup, record) };
		return invoiceDatesOf(schedule, lastMonth).map((invoiceDate) => ({ ...base, day: isoDateDaysFrom(invoiceDate, daysToPay) }));
	}).filter(isWithin(span));
}

/** Each loan's draws as receipts and its repayments as overheads, on the first of the month each falls in. */
export function weekEntriesOfLoans(budgets: LoanBudget[], span: WeeksSpan): WeekEntry[] {
	return budgets.flatMap((budget) => {
		const draws = budget.draws.map((draw) => ({ day: monthStart(draw.month), source: `${budget.title}: drawn`, direction: CashflowDirections.moneyIn, amount: draw.amount, group: receiptsGroup }));
		const repaid = { source: `${budget.title}: repayment to ${budget.repaidTo}`, direction: CashflowDirections.moneyOut, amount: budget.monthlyRepayment, group: overheadsGroup };
		const repayments = repaymentMonthsOf(budget).map((month) => ({ ...repaid, day: monthStart(month) }));
		const record = { kind: loanRecord, id: budget.id };
		return [...draws, ...repayments].map((entry) => ({ ...entry, ...counted(entry.group, record) }));
	}).filter(isWithin(span));
}
