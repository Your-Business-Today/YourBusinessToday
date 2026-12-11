import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import { differenceOf, fromPence, sumMoney, toPence } from '../../money';
import { CashflowDirections } from '../cashflowItem';
import { cashflowGroups, type CashflowGroup } from './cashflowGroups';
import type { WeekEntry } from './weekEntry';

/** A week of the grid: the Monday it starts, each group's money, in and out, the difference and the cash at its end (none when filtered). */
export type CashflowWeek = { weekOf: string; groups: Record<CashflowGroup, number>; moneyIn: number; moneyOut: number; net: number; closingBalance: number | null };

/** The grid: the cash it starts from (none when it shows one cost centre's money alone) and each week. */
export type CashflowWeeks = { openingBalance: number | null; weeks: CashflowWeek[] };

const lastDayOffset = 6;

const totalOf = (entries: WeekEntry[]) => sumMoney(entries.map((entry) => entry.amount));

function groupsOf(entries: WeekEntry[]): Record<CashflowGroup, number> {
	const pairs = cashflowGroups.map((group) => [group, totalOf(entries.filter((entry) => entry.group === group))]);
	return Object.fromEntries(pairs) as Record<CashflowGroup, number>;
}

function weekOf(weekStart: string, entries: WeekEntry[]): Omit<CashflowWeek, 'closingBalance'> {
	const lastDay = isoDateDaysFrom(weekStart, lastDayOffset);
	const inWeek = entries.filter((entry) => entry.day >= weekStart && entry.day <= lastDay);
	const moneyIn = totalOf(inWeek.filter((entry) => entry.direction === CashflowDirections.moneyIn));
	const moneyOut = totalOf(inWeek.filter((entry) => entry.direction === CashflowDirections.moneyOut));
	return { weekOf: weekStart, groups: groupsOf(inWeek), moneyIn, moneyOut, net: differenceOf(moneyIn, moneyOut) };
}

/** Each week's money by group, in and out, with the balance carried on from the cash it starts from when it has one. */
export function buildCashflowWeeks(openingBalance: number | null, weekStarts: string[], entries: WeekEntry[]): CashflowWeeks {
	let balancePence = toPence(openingBalance ?? 0);
	const weeks = weekStarts.map((weekStart) => {
		const week = weekOf(weekStart, entries);
		balancePence += toPence(week.net);
		return { ...week, closingBalance: openingBalance === null ? null : fromPence(balancePence) };
	});
	return { openingBalance, weeks };
}

/** The first week whose closing balance is below nothing, or null when the cash lasts or the grid shows no balance. */
export function firstWeekOverdrawn(grid: CashflowWeeks): string | null {
	const overdrawn = grid.weeks.find((week) => week.closingBalance !== null && week.closingBalance < 0);
	return overdrawn === undefined ? null : overdrawn.weekOf;
}
