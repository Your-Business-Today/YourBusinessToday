import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const madeUpCellStarts = ['2026-10-19', '2026-10-26', '2026-11-02', '2026-11-09'].map((day) => `${day}T00:00:00Z`);

const madeUpGrid = (weekStart: string, cellStarts: string[], opening: number) =>
	JSON.stringify({
		WeekStart: `${weekStart}T00:00:00Z`,
		TakenAt: `${weekStart}T06:20:00Z`,
		OpeningBalance: opening,
		CellStarts: cellStarts,
		LaterIndex: cellStarts.length,
		Bands: [
			{ Label: 'Client invoices', IsCashIn: true, TotalsByCell: [500, 0, 250, 0], Lines: [{ Label: 'Made-up client', Highlight: 'None', AmountsByCell: [500, 0, 250, 0], AtRiskByCell: [0, 0, 0, 0] }] },
			{ Label: 'Suppliers', IsCashIn: false, TotalsByCell: [200, 100, 0, 0], Lines: [{ Label: 'Made-up timber merchant', Highlight: 'None', AmountsByCell: [200, 100, 0, 0], AtRiskByCell: [0, 0, 0, 0] }] }
		],
		NetByCell: [300, -100, 250, 0],
		ClosingByCell: [opening + 300, opening + 200, opening + 450, opening + 450],
		AtRiskByCell: [0, 0, 0, 0],
		ClosingIncludingAtRiskByCell: [opening + 300, opening + 200, opening + 450, opening + 450]
	});

const madeUpSnapshot = (id: string, weekStart: string, cellStarts: string[], opening: number) => ({
	WeeklyCashflowSnapshotId: id,
	WeekStart: `${weekStart}T00:00:00Z`,
	TakenAt: `${weekStart}T06:20:00Z`,
	OpeningBalance: String(opening),
	GridJson: madeUpGrid(weekStart, cellStarts, opening)
});

const madeUpSnapshotTables: MadeUpExport = {
	WeeklyCashflowSnapshots: [
		madeUpSnapshot('mu-snapshot-1', '2026-10-19', madeUpCellStarts, 1000),
		madeUpSnapshot('mu-snapshot-2', '2026-10-26', madeUpCellStarts.slice(1), 1250)
	]
};

/** A made-up export holding two Mondays of the Weekly Cashflow as it stood. */
export function jbbArchiveWeeklyCashflowHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpSnapshotTables }, []);
}
