/** One line of a stored band, its amount in each cell and the part of it at risk. */
export type SnapshotLine = {
	label: string;
	highlight: string;
	amountsByCell: number[];
	atRiskByCell: number[];
};

/** One stored band of the grid: its agreed totals per cell and its lines. */
export type SnapshotBand = {
	label: string;
	isCashIn: boolean;
	totalsByCell: number[];
	lines: SnapshotLine[];
};

/** The Weekly Cashflow as the portal stored it one Monday morning, its figures exactly as kept. */
export type WeeklyCashflowSnapshot = {
	weekStart: string;
	takenAt: string;
	openingBalance: number | null;
	cellStarts: string[];
	laterIndex: number;
	bands: SnapshotBand[];
	netByCell: number[];
	closingByCell: number[] | null;
	atRiskByCell: number[];
	closingIncludingAtRiskByCell: number[] | null;
};

type KeptGrid = Record<string, unknown>;

/** A snapshot read from the grid the portal stored as JSON; none when the stored text is not a grid. */
export function snapshotOf(gridJson: string): WeeklyCashflowSnapshot | null {
	const grid = keptGridOf(gridJson);
	if (grid === null) return null;
	const bands = listOf(grid.Bands).map((band) => bandOf(band as KeptGrid));
	return {
		weekStart: String(grid.WeekStart ?? ''),
		takenAt: String(grid.TakenAt ?? ''),
		openingBalance: amountOrNone(grid.OpeningBalance),
		cellStarts: listOf(grid.CellStarts).map(String),
		laterIndex: Number(grid.LaterIndex ?? 0),
		bands,
		netByCell: amountsOf(grid.NetByCell),
		closingByCell: amountsOrNone(grid.ClosingByCell),
		atRiskByCell: amountsOf(grid.AtRiskByCell),
		closingIncludingAtRiskByCell: amountsOrNone(grid.ClosingIncludingAtRiskByCell)
	};
}

/** The snapshot a chosen day reads: its own week's, else the latest stored before it; none when none was stored by then. */
export function snapshotAsAt(snapshots: WeeklyCashflowSnapshot[], asAtDay: string): WeeklyCashflowSnapshot | null {
	const storedBy = snapshots.filter(({ weekStart }) => weekStart.slice(0, 10) <= asAtDay);
	const newestFirst = storedBy.sort((first, second) => second.weekStart.localeCompare(first.weekStart));
	return newestFirst[0] ?? null;
}

/** Whether any line of the snapshot carried money at risk. */
export function hasAtRisk(snapshot: WeeklyCashflowSnapshot): boolean {
	return snapshot.atRiskByCell.some((amount) => amount !== 0);
}

function keptGridOf(gridJson: string): KeptGrid | null {
	try {
		const parsed: unknown = JSON.parse(gridJson);
		const isGrid = typeof parsed === 'object' && parsed !== null;
		return isGrid ? (parsed as KeptGrid) : null;
	} catch {
		return null;
	}
}

function bandOf(band: KeptGrid): SnapshotBand {
	const lines = listOf(band.Lines).map((line) => lineOf(line as KeptGrid));
	return { label: String(band.Label ?? ''), isCashIn: band.IsCashIn === true, totalsByCell: amountsOf(band.TotalsByCell), lines };
}

function lineOf(line: KeptGrid): SnapshotLine {
	const label = String(line.Label ?? '');
	return { label, highlight: String(line.Highlight ?? 'None'), amountsByCell: amountsOf(line.AmountsByCell), atRiskByCell: amountsOf(line.AtRiskByCell) };
}

function listOf(kept: unknown): unknown[] {
	return Array.isArray(kept) ? kept : [];
}

function amountsOf(kept: unknown): number[] {
	return listOf(kept).map(Number);
}

function amountsOrNone(kept: unknown): number[] | null {
	return Array.isArray(kept) ? amountsOf(kept) : null;
}

function amountOrNone(kept: unknown): number | null {
	return kept === null || kept === undefined ? null : Number(kept);
}
