import { fitRange } from '../prospectSummary/summaryRules';
import type { PipelineRow } from './pipelineView';

/** The fit the Pipeline is narrowed to, or every fit. */
export type FitShown = number | null;

export const everyFit: FitShown = null;

/** One choice on the Fit filter: the fit it shows, what it says and how many firms it holds. */
export type FitChoice = { fit: FitShown; label: string; count: number };

const fitsStrongestFirst = Array.from({ length: fitRange.strongest - fitRange.weakest + 1 }, (_, index) => fitRange.strongest - index);

/** "All" then each fit from 5 down to 1, each with how many of the rows it holds. */
export function fitChoicesOf(rows: PipelineRow[]): FitChoice[] {
	const countOf = (fit: number) => rows.filter((row) => row.fit === fit).length;
	const eachFit = fitsStrongestFirst.map((fit) => ({ fit, label: String(fit), count: countOf(fit) }));
	return [{ fit: everyFit, label: 'All', count: rows.length }, ...eachFit];
}

/** The rows of the fit shown, in the order they came; every row when no fit is picked. */
export function rowsOfFit(rows: PipelineRow[], fitShown: FitShown): PipelineRow[] {
	if (fitShown === everyFit) return rows;
	return rows.filter((row) => row.fit === fitShown);
}

/** Whether any row has a fit yet, so the filter has something to narrow. */
export function hasAnyFit(rows: PipelineRow[]): boolean {
	return rows.some((row) => row.fit !== null);
}
