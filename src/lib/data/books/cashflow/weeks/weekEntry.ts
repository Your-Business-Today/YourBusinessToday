import type { CashflowDirection } from '../cashflowItem';
import type { CashflowGroup } from './cashflowGroups';

/** The kinds of record a figure in the grid comes from. */
export const entryRecordKinds = ['invoice', 'bill', 'item', 'schedule', 'loan', 'pay_period'] as const;
export type EntryRecordKind = (typeof entryRecordKinds)[number];

/** The record behind a figure, so the figure opens it. */
export type EntryRecord = { kind: EntryRecordKind; id: string };

/**
 * One sum of money the weekly grid expects on a day: where it comes from, which way, how much, its group, its cost
 * centre, whether it is only proposed, and the record behind it.
 */
export type WeekEntry = {
	day: string;
	source: string;
	direction: CashflowDirection;
	amount: number;
	group: CashflowGroup;
	costCentreId: string | null;
	isProposed: boolean;
	record: EntryRecord;
};

/** A sum in an opened week, with the page holding the record behind it. */
export type WeekEntryRow = WeekEntry & { recordHref: string };

/** The days the grid covers, first and last. */
export type WeeksSpan = { firstDay: string; lastDay: string };

export const isWithin = (span: WeeksSpan) => (entry: { day: string }) => entry.day >= span.firstDay && entry.day <= span.lastDay;
