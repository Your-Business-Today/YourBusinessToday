import { CashflowDirections, type CashflowDirection } from '../cashflowItem';

/** The groups the weekly grid shows money in, receipts in and the rest out (migration 0348 holds the same list). */
export const cashflowGroups = ['receipts', 'suppliers', 'subcontractors', 'labour', 'staff', 'overheads'] as const;
export type CashflowGroup = (typeof cashflowGroups)[number];

export const cashflowGroupLabels: Record<CashflowGroup, string> = {
	receipts: 'Receipts',
	suppliers: 'Suppliers',
	subcontractors: 'Subcontractors',
	labour: 'Labour',
	staff: 'Staff',
	overheads: 'Overheads'
};

export const receiptsGroup: CashflowGroup = 'receipts';
export const overheadsGroup: CashflowGroup = 'overheads';
export const suppliersGroup: CashflowGroup = 'suppliers';

/** The days an item may come round on: one to twenty-eight, so every month has it (migration 0348 holds the same). */
export const dayOfMonthLimits = { first: 1, last: 28 } as const;

/** The group an item counts in before it is placed: money in as receipts, money out as overheads. */
export function groupUnplaced(direction: CashflowDirection): CashflowGroup {
	return direction === CashflowDirections.moneyIn ? receiptsGroup : overheadsGroup;
}

/** Where an item lands in the weekly grid: its group, empty until placed, its day of the month, and whether it is only proposed. */
export type ItemPlacing = { group: CashflowGroup | null; dayOfMonth: number; isProposed: boolean };

export const unplaced: ItemPlacing = { group: null, dayOfMonth: dayOfMonthLimits.first, isProposed: false };

const isGroup = (candidate: unknown): candidate is CashflowGroup => cashflowGroups.includes(candidate as CashflowGroup);

/** The placing as given, each checked against its column, or the first refusal naming the field. */
export function readItemPlacing(fields: Record<string, unknown>): ItemPlacing | string {
	if (!isGroup(fields.group)) return `group is one of ${cashflowGroups.join(', ')}; ${JSON.stringify(fields.group)} was given.`;
	const dayOfMonth = Number(fields.dayOfMonth ?? dayOfMonthLimits.first);
	const isDay = Number.isInteger(dayOfMonth) && dayOfMonth >= dayOfMonthLimits.first && dayOfMonth <= dayOfMonthLimits.last;
	if (!isDay) return `dayOfMonth is a whole number from ${dayOfMonthLimits.first} to ${dayOfMonthLimits.last}; ${JSON.stringify(fields.dayOfMonth)} was given.`;
	const isProposed = fields.isProposed ?? false;
	if (typeof isProposed !== 'boolean') return `isProposed is true or false; ${JSON.stringify(fields.isProposed)} was given.`;
	return { group: fields.group, dayOfMonth, isProposed };
}
