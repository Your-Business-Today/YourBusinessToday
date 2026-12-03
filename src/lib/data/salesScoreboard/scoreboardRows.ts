import { formatPoundsAndPence } from '$lib/data/books/money';
import type { SalesScoreboard, ScoreboardLine } from './salesScoreboard';

/** One row of the scoreboard as the page and the email both show it: the figures written out. */
export type ScoreboardRow = { label: string; week: string; toDate: string; owner: string; isStalled: boolean };

export const stalledMark = 'Stalled';

function stepRowOf(line: ScoreboardLine): ScoreboardRow {
	const { label, owner, isStalled } = line;
	return { label, owner, isStalled, week: String(line.week), toDate: String(line.toDate) };
}

/** The scoreboard's rows: each step of the journey in order, then the money invoiced outside Jewel. */
export function scoreboardRowsOf(scoreboard: SalesScoreboard): ScoreboardRow[] {
	const { invoiced } = scoreboard;
	const moneyRow = { label: invoiced.label, owner: invoiced.owner, isStalled: false, week: formatPoundsAndPence(invoiced.week), toDate: formatPoundsAndPence(invoiced.toDate) };
	return [...scoreboard.lines.map(stepRowOf), moneyRow];
}
