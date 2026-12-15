import { percentOf, poundsOf } from '../valuations/valuationFigures';
import type { LineFigures } from './lineFigures';

const lockedMark = '—';

/** How a figure reads beside nought: muted when it is nothing, red or green when it is a loss or a profit. */
export type FigureTone = 'plain' | 'muted' | 'negative' | 'positive';

/** One figure column of the financials table, as the portal's Financials tab headed and wrote it. */
export interface FinancialsColumn {
	key: string;
	label: string;
	isWideOnly: boolean;
	textOf: (figures: LineFigures, isTotal: boolean) => string;
	toneOf: (figures: LineFigures, isTotal: boolean) => FigureTone;
}

const mutedWhenNothing = (amountOf: (figures: LineFigures) => number) => (figures: LineFigures) =>
	amountOf(figures) === 0 ? 'muted' : 'plain';

const signed = (amount: number): FigureTone => (amount === 0 ? 'plain' : amount > 0 ? 'positive' : 'negative');

const isLockedAway = (figures: LineFigures, isTotal: boolean) => !isTotal && figures.isAllFinalised;
const isProfitUnrealised = (figures: LineFigures, isTotal: boolean) => !isTotal && !figures.isAnyFinalised;

function money(key: string, label: string, isWideOnly: boolean, amountOf: (figures: LineFigures) => number): FinancialsColumn {
	return { key, label, isWideOnly, textOf: (figures) => poundsOf(amountOf(figures)), toneOf: mutedWhenNothing(amountOf) };
}

function percent(key: string, label: string, amountOf: (figures: LineFigures) => number): FinancialsColumn {
	return { key, label, isWideOnly: true, textOf: (figures) => percentOf(amountOf(figures)), toneOf: mutedWhenNothing(amountOf) };
}

const drawdown: FinancialsColumn = {
	key: 'drawdown',
	label: 'Drawdown',
	isWideOnly: true,
	textOf: (figures, isTotal) => (isLockedAway(figures, isTotal) ? lockedMark : poundsOf(figures.drawdown)),
	toneOf: (figures) => (figures.drawdown === 0 ? 'muted' : 'plain')
};

const overspend: FinancialsColumn = {
	key: 'overspend',
	label: 'Overspend',
	isWideOnly: true,
	textOf: (figures, isTotal) => (isLockedAway(figures, isTotal) ? lockedMark : poundsOf(figures.overspend)),
	toneOf: (figures) => (figures.overspend < 0 ? 'negative' : figures.overspend === 0 ? 'muted' : 'plain')
};

const profitLoss: FinancialsColumn = {
	key: 'profitLoss',
	label: 'Profit / Loss',
	isWideOnly: false,
	textOf: (figures, isTotal) => (isProfitUnrealised(figures, isTotal) ? lockedMark : poundsOf(figures.profitLoss)),
	toneOf: (figures, isTotal) => (isProfitUnrealised(figures, isTotal) ? 'plain' : signed(figures.profitLoss))
};

/** The sales side of a line: what it sells for, how far it has been claimed, and what is committed against its target. */
export const salesSideColumns: FinancialsColumn[] = [
	money('contractSales', 'Contract Sales Value', false, (figures) => figures.contractSales),
	percent('salesCompletion', '% Complete', (figures) => figures.salesCompletion),
	money('claim', 'Claim Value', false, (figures) => figures.claim),
	money('target', 'Target Cost Value', true, (figures) => figures.target),
	money('workOrders', 'Work Orders', true, (figures) => figures.workOrders),
	money('nonWorkOrder', 'Non-WO Cost of Sales', true, (figures) => figures.nonWorkOrder),
	money('committed', 'Committed Cost of Sales', false, (figures) => figures.committed)
];

/** The cost side of a line: what is left of its target, where it is forecast to finish and what it has made. */
export const costSideColumns: FinancialsColumn[] = [
	drawdown,
	overspend,
	money('forecast', 'Forecasted Cost of Sales', false, (figures) => figures.forecast),
	profitLoss,
	percent('costCompletion', 'Cost % Complete', (figures) => figures.costCompletion),
	money('costOfSales', 'Actual Cost of Sales', true, (figures) => figures.costOfSales)
];

/** The figure columns, in the order the portal's table read across. */
export const financialsColumns: FinancialsColumn[] = [...salesSideColumns, ...costSideColumns];
