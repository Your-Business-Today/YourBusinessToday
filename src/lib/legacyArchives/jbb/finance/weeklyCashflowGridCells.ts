import { cellAmountOf, signedAmountOf } from './weeklyCashflowFigures';
import type { GridRow } from './weeklyCashflowGrid';

/** The tone a cell's figure takes: red where the line's money is at risk, or where a balance row falls below nothing. */
export type GridFigureTone = 'plain' | 'negative';

const rowNameClasses: Record<GridRow['kind'], string> = {
	band: 'font-semibold text-ink',
	line: 'pl-6',
	balance: 'font-semibold text-ink'
};

const rowFigures: Record<GridRow['kind'], (amount: number) => string> = {
	band: cellAmountOf,
	line: cellAmountOf,
	balance: signedAmountOf
};

/** A cell's figure as the grid wrote it: a balance row signed, a band or line in whole pounds. */
export function gridFigureOf(row: GridRow, index: number): string {
	const amount = row.amounts[index] ?? 0;
	const figureOf = rowFigures[row.kind];
	return figureOf(amount);
}

/** Whether a cell is drawn red. */
export function gridFigureToneOf(row: GridRow, index: number): GridFigureTone {
	const amount = row.amounts[index] ?? 0;
	const atRisk = row.atRisk[index] ?? 0;
	const isBalance = rowFigures[row.kind] === signedAmountOf;
	const isBalanceBelowNothing = isBalance && amount < 0;
	return isBalanceBelowNothing || atRisk !== 0 ? 'negative' : 'plain';
}

/** How a row's name is drawn: bands and balances bold, lines indented beneath their band, a line at risk red. */
export function gridLineClassesOf(row: GridRow): string {
	const atRiskClasses = row.isAtRisk ? ' text-negative' : '';
	return `${rowNameClasses[row.kind]}${atRiskClasses}`;
}
