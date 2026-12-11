import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '../../money';
import { weekWords } from '../weeks/describeCashflowWeeks';
import { isSnapshotCountingProposed, type CashflowSnapshot } from './cashflowSnapshot';
import type { WeekAgainstActual } from './forecastAgainstActual';

const averageOf = (scores: number[]) => Math.round(scores.reduce((total, score) => total + score, 0) / scores.length);

/** A finished week in one line: what was forecast, what the bank shows and the score. */
export function weekAgainstActualWords(week: WeekAgainstActual): string {
	const { forecast, actual, score } = week;
	const forecastWords = `forecast in ${formatPoundsAndPence(forecast.moneyIn)}, out ${formatPoundsAndPence(forecast.moneyOut)}, net ${formatPoundsAndPence(forecast.net)}`;
	const bankWords = `bank in ${formatPoundsAndPence(actual.moneyIn)}, out ${formatPoundsAndPence(actual.moneyOut)}, net ${formatPoundsAndPence(actual.net)}, ${formatPoundsAndPence(actual.closingBalance)} at bank after`;
	return `- Week of ${formatBritishDate(week.weekOf)}: ${forecastWords}; ${bankWords}; score ${score} (snapshot ${week.snapshotId})`;
}

/** How the forecast has done on average, or that no week has finished since snapshots began. */
export function describeForecastStanding(weeks: WeekAgainstActual[]): string {
	if (weeks.length === 0) return 'No week with a snapshot has finished yet; the first is taken in the first knock of each week.';
	return `Over ${weeks.length} finished week${weeks.length === 1 ? '' : 's'}, the forecast scored ${averageOf(weeks.map((week) => week.score))} out of 100 on average.`;
}

/** Each finished week against the bank, as the connector answers it, with every snapshot kept. */
export function describeForecastAgainstActual(organisationName: string, weeks: WeekAgainstActual[], snapshots: CashflowSnapshot[]): string {
	const heading = `${organisationName}'s cashflow forecast against the bank. ${describeForecastStanding(weeks)} The score is out of 100: how close the week's forecast net came to the bank's, as a share of the money that moved.`;
	const kept = snapshots.map((snapshot) => `- Snapshot ${snapshot.id}: taken ${formatBritishDate(snapshot.takenOn)}, from ${formatPoundsAndPence(snapshot.openingBalance)} at bank`);
	return [heading, ...weeks.map(weekAgainstActualWords), `${snapshots.length} snapshot${snapshots.length === 1 ? '' : 's'} kept, latest first:`, ...kept].join('\n');
}

/** One snapshot's thirteen weeks as they stood, as the connector answers them. */
export function describeCashflowSnapshot(snapshot: CashflowSnapshot): string {
	const heading = `Snapshot taken ${formatBritishDate(snapshot.takenOn)}, from ${formatPoundsAndPence(snapshot.openingBalance)} at bank. Kept as it stood; proposed money is shown apart and left out.`;
	return [heading, ...snapshot.weeks.map((week) => weekWords(week, isSnapshotCountingProposed))].join('\n');
}
