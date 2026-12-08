import type { PipelineRow } from './pipelineView';

/** A band of cash at the bank, from its floor up to but not including its ceiling; null where it has none. */
export type CashBand = { key: string; label: string; floor: number | null; ceiling: number | null };

const cashSteps = { quarterMillion: 250_000, oneMillion: 1_000_000, fiveMillion: 5_000_000 } as const;

/** The bands the Pipeline narrows by, smallest first. */
export const cashBands: CashBand[] = [
	{ key: 'under_250k', label: 'Under £250k', floor: null, ceiling: cashSteps.quarterMillion },
	{ key: '250k_to_1m', label: '£250k to £1m', floor: cashSteps.quarterMillion, ceiling: cashSteps.oneMillion },
	{ key: '1m_to_5m', label: '£1m to £5m', floor: cashSteps.oneMillion, ceiling: cashSteps.fiveMillion },
	{ key: 'over_5m', label: '£5m and over', floor: cashSteps.fiveMillion, ceiling: null }
];

/** The cash its accounts filed, once it is ranked at Ready to send; null before then or when none was filed. */
export function cashOf({ ranking }: PipelineRow): number | null {
	return ranking === null ? null : ranking.cash;
}

export function isInBand(cash: number | null, { floor, ceiling }: CashBand): boolean {
	if (cash === null) return false;
	const isAboveFloor = floor === null || cash >= floor;
	const isBelowCeiling = ceiling === null || cash < ceiling;
	return isAboveFloor && isBelowCeiling;
}

/** The rows in the band, in the order they came; every row when no band is picked. */
export function rowsInBand(rows: PipelineRow[], band: CashBand | null): PipelineRow[] {
	if (band === null) return rows;
	return rows.filter((row) => isInBand(cashOf(row), band));
}

/** How many of the rows each band holds, by its key. */
export function bandCountsOf(rows: PipelineRow[]): Map<string, number> {
	const counts = cashBands.map((band) => [band.key, rows.filter((row) => isInBand(cashOf(row), band)).length] as const);
	return new Map(counts);
}

export function hasAnyCash(rows: PipelineRow[]): boolean {
	return rows.some((row) => cashOf(row) !== null);
}
