import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '../../money';
import { cashflowDirectionLabels } from '../cashflowItem';
import { cashflowGroupLabels } from './cashflowGroups';
import { proposedWords } from './describeCashflowWeeks';
import type { CashflowWeek } from './cashflowWeeks';
import type { EntryRecordKind, WeekEntry } from './weekEntry';

/** The connector action that opens each kind of record behind a figure. */
const recordOpeners: Record<EntryRecordKind, string> = {
	invoice: 'read_invoice',
	bill: 'list_payables',
	item: 'read_cashflow_forecast',
	schedule: 'list_billing_schedules',
	loan: 'read_loan_budgets',
	pay_period: 'read_pay_period'
};

function entryWords(entry: WeekEntry): string {
	const { day, direction, amount, group, source, record } = entry;
	const proposed = entry.isProposed ? ', proposed' : '';
	const figure = `${cashflowDirectionLabels[direction]} ${formatPoundsAndPence(amount)}`;
	return `- ${formatBritishDate(day)}, ${cashflowGroupLabels[group]}, ${figure}: ${source} (${record.kind} ${record.id}, ${recordOpeners[record.kind]}${proposed})`;
}

/** A week's figures in one sentence: in, out, net, the cash after when the grid has it, and what is only proposed. */
export function describeWeekFigures(week: CashflowWeek, isCountingProposed: boolean): string {
	const balance = week.closingBalance === null ? '' : `, ${formatPoundsAndPence(week.closingBalance)} at bank after`;
	return `In ${formatPoundsAndPence(week.moneyIn)}, out ${formatPoundsAndPence(week.moneyOut)}, net ${formatPoundsAndPence(week.net)}${balance}${proposedWords(week, isCountingProposed)}.`;
}

/** One week opened, as the connector answers it: its figures, then every sum behind them with the record it comes from. */
export function describeCashflowWeek(week: CashflowWeek, entries: WeekEntry[], isCountingProposed: boolean): string {
	const heading = `Week of ${formatBritishDate(week.weekOf)}. ${describeWeekFigures(week, isCountingProposed)}`;
	const lines = entries.length === 0 ? ['Nothing is expected this week.'] : entries.map(entryWords);
	return [heading, ...lines].join('\n');
}
