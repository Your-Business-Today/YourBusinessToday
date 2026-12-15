import { cellHeadingOf } from './weeklyCashflowFigures';
import { hasAtRisk, type SnapshotBand, type WeeklyCashflowSnapshot } from './weeklyCashflowSnapshot';

/** What a row of the grid is: a band's totals, one of its lines, or a balance row beneath the bands. */
export type GridRowKind = 'band' | 'line' | 'balance';

/** One row of the stored grid as the page draws it. */
export type GridRow = { key: string; kind: GridRowKind; label: string; amounts: number[]; atRisk: number[]; isAtRisk: boolean };

/** One column of figures: a week, or a later month. */
export type GridCell = { key: string; heading: string; isFirstMonth: boolean };

const atRiskHighlight = 'AtRisk';

/** The grid's columns of figures, the weeks then the later months. */
export function gridCellsOf(snapshot: WeeklyCashflowSnapshot): GridCell[] {
	const { cellStarts, laterIndex } = snapshot;
	return cellStarts.map((start, index) => {
		const isMonth = index >= laterIndex;
		return { key: `cell-${index}`, heading: cellHeadingOf(start, isMonth), isFirstMonth: index === laterIndex };
	});
}

/** The grid's rows in the portal's order: each band and its lines, then net movement, the closing balance and what is at risk. */
export function gridRowsOf(snapshot: WeeklyCashflowSnapshot): GridRow[] {
	const bandRows = snapshot.bands.flatMap(bandRowsOf);
	return [...bandRows, ...balanceRowsOf(snapshot)];
}

function bandRowsOf(band: SnapshotBand, bandIndex: number): GridRow[] {
	const { label, totalsByCell, lines } = band;
	const heading = { key: `band-${bandIndex}`, kind: 'band' as const, label, amounts: totalsByCell, atRisk: [], isAtRisk: false };
	const lineRows = lines.map((line, lineIndex) => {
		const isAtRisk = line.highlight === atRiskHighlight || line.atRiskByCell.some((amount) => amount !== 0);
		const key = `band-${bandIndex}-line-${lineIndex}`;
		return { key, kind: 'line' as const, label: line.label, amounts: line.amountsByCell, atRisk: line.atRiskByCell, isAtRisk };
	});
	return [heading, ...lineRows];
}

function balanceRowsOf(snapshot: WeeklyCashflowSnapshot): GridRow[] {
	const { netByCell, closingByCell, atRiskByCell, closingIncludingAtRiskByCell } = snapshot;
	const atRiskRows = hasAtRisk(snapshot) ? [balanceRow('At risk', atRiskByCell), balanceRow('Closing balance with at risk', closingIncludingAtRiskByCell)] : [];
	const rows = [balanceRow('Net movement', netByCell), balanceRow('Closing balance', closingByCell), ...atRiskRows];
	return rows.filter((row): row is GridRow => row !== null);
}

function balanceRow(label: string, amounts: number[] | null): GridRow | null {
	if (amounts === null) return null;
	return { key: label, kind: 'balance', label, amounts, atRisk: [], isAtRisk: false };
}
