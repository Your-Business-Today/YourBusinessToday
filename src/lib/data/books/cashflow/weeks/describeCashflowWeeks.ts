import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '../../money';
import { cashflowGroupLabels, cashflowGroups } from './cashflowGroups';
import { firstWeekOverdrawn, type CashflowWeek, type CashflowWeeks } from './cashflowWeeks';

const groupWords = (week: CashflowWeek) =>
	cashflowGroups
		.filter((group) => week.groups[group] !== 0)
		.map((group) => `${cashflowGroupLabels[group]} ${formatPoundsAndPence(week.groups[group])}`)
		.join(', ');

/** What is only proposed in a week, and whether the week's figures count it. */
export function proposedWords(week: CashflowWeek, isCountingProposed: boolean): string {
	if (week.proposed === 0) return '';
	return `; proposed ${formatPoundsAndPence(week.proposed)} net, ${isCountingProposed ? 'counted' : 'left out'}`;
}

/** One week in one line, as the connector lists the weeks. */
export function weekWords(week: CashflowWeek, isCountingProposed: boolean): string {
	const groups = groupWords(week);
	const balance = week.closingBalance === null ? '' : `, ${formatPoundsAndPence(week.closingBalance)} at bank after`;
	const figures = `in ${formatPoundsAndPence(week.moneyIn)}, out ${formatPoundsAndPence(week.moneyOut)}, net ${formatPoundsAndPence(week.net)}${balance}`;
	return `- Week of ${formatBritishDate(week.weekOf)}: ${figures}${groups === '' ? '' : ` (${groups})`}${proposedWords(week, isCountingProposed)}`;
}

const proposedCounting = (grid: CashflowWeeks) => (grid.isCountingProposed ? ' Proposed items are counted.' : ' Proposed items are left out of the figures.');

/** Where the cash starts and whether it lasts the thirteen weeks, or what the grid shows when it is one cost centre's alone. */
export function describeWeeksStanding(grid: CashflowWeeks, costCentreName: string | null): string {
	if (grid.openingBalance === null) return `${costCentreName ?? 'This cost centre'}'s money alone, week by week; the cash at bank is the whole company's, so no balance is shown.${proposedCounting(grid)}`;
	const overdrawn = firstWeekOverdrawn(grid);
	const lasts = overdrawn === null ? 'the cash lasts the thirteen weeks' : `the cash runs out in the week of ${formatBritishDate(overdrawn)}`;
	return `From ${formatPoundsAndPence(grid.openingBalance)} at bank, ${lasts}.${proposedCounting(grid)}`;
}

/** The thirteen weeks as the connector answers them. */
export function describeCashflowWeeks(organisationName: string, grid: CashflowWeeks, costCentreName: string | null): string {
	const heading = `${organisationName}'s next thirteen weeks${costCentreName === null ? '' : ` for ${costCentreName}`}. ${describeWeeksStanding(grid, costCentreName)}`;
	return [heading, ...grid.weeks.map((week) => weekWords(week, grid.isCountingProposed))].join('\n');
}
