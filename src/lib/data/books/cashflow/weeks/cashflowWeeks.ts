import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import { differenceOf, fromPence, sumMoney, toPence } from '../../money';
import { CashflowDirections } from '../cashflowItem';
import { cashflowGroups, type CashflowGroup } from './cashflowGroups';
import type { WeekEntry } from './weekEntry';

/**
 * A week of the grid: the Monday it starts, each group's money, in and out, the difference, the cash at its end (none
 * when filtered) and the net of what is only proposed, counted in the rest only when the grid counts proposed money.
 */
export type CashflowWeek = {
	weekOf: string;
	groups: Record<CashflowGroup, number>;
	moneyIn: number;
	moneyOut: number;
	net: number;
	closingBalance: number | null;
	proposed: number;
};

/** What the grid counts: from which cash, if any, and whether proposed money is counted or shown apart. */
export type WeeksCounting = { openingBalance: number | null; isCountingProposed: boolean };

/** The grid: the cash it starts from (none when it shows one cost centre's money alone) and each week. */
export type CashflowWeeks = { openingBalance: number | null; isCountingProposed: boolean; weeks: CashflowWeek[] };

const lastDayOffset = 6;

const totalOf = (entries: WeekEntry[]) => sumMoney(entries.map((entry) => entry.amount));

function groupsOf(entries: WeekEntry[]): Record<CashflowGroup, number> {
	const pairs = cashflowGroups.map((group) => [group, totalOf(entries.filter((entry) => entry.group === group))]);
	return Object.fromEntries(pairs) as Record<CashflowGroup, number>;
}

const netOf = (entries: WeekEntry[]) =>
	differenceOf(totalOf(entries.filter((entry) => entry.direction === CashflowDirections.moneyIn)), totalOf(entries.filter((entry) => entry.direction === CashflowDirections.moneyOut)));

/** The entries landing in the week that starts on the Monday given, earliest first. */
export function entriesInWeek(entries: WeekEntry[], weekStart: string): WeekEntry[] {
	const lastDay = isoDateDaysFrom(weekStart, lastDayOffset);
	return entries.filter((entry) => entry.day >= weekStart && entry.day <= lastDay).sort((first, second) => first.day.localeCompare(second.day));
}

function weekOf(weekStart: string, entries: WeekEntry[], isCountingProposed: boolean): Omit<CashflowWeek, 'closingBalance'> {
	const landing = entriesInWeek(entries, weekStart);
	const proposed = netOf(landing.filter((entry) => entry.isProposed));
	const inWeek = isCountingProposed ? landing : landing.filter((entry) => !entry.isProposed);
	const moneyIn = totalOf(inWeek.filter((entry) => entry.direction === CashflowDirections.moneyIn));
	const moneyOut = totalOf(inWeek.filter((entry) => entry.direction === CashflowDirections.moneyOut));
	return { weekOf: weekStart, groups: groupsOf(inWeek), moneyIn, moneyOut, net: differenceOf(moneyIn, moneyOut), proposed };
}

/** Each week's money by group, in and out, with the balance carried on from the cash it starts from when it has one. */
export function buildCashflowWeeks(counting: WeeksCounting, weekStarts: string[], entries: WeekEntry[]): CashflowWeeks {
	const { openingBalance, isCountingProposed } = counting;
	let balancePence = toPence(openingBalance ?? 0);
	const weeks = weekStarts.map((weekStart) => {
		const week = weekOf(weekStart, entries, isCountingProposed);
		balancePence += toPence(week.net);
		return { ...week, closingBalance: openingBalance === null ? null : fromPence(balancePence) };
	});
	return { openingBalance, isCountingProposed, weeks };
}

/** The first week whose closing balance is below nothing, or null when the cash lasts or the grid shows no balance. */
export function firstWeekOverdrawn(grid: CashflowWeeks): string | null {
	const overdrawn = grid.weeks.find((week) => week.closingBalance !== null && week.closingBalance < 0);
	return overdrawn === undefined ? null : overdrawn.weekOf;
}
