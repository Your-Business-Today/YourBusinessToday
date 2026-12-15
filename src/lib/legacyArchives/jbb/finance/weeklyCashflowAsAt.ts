import { formatUkDayAndTime } from '$lib/data/britishDate';
import { accuracySummaryOf, accuracyWeeksOf, type AccuracyWeek } from './weeklyCashflowAccuracy';
import { balanceOf, weekDayOf } from './weeklyCashflowFigures';
import { gridCellsOf, gridRowsOf, type GridCell, type GridRow } from './weeklyCashflowGrid';
import { snapshotAsAt, snapshotOf, type WeeklyCashflowSnapshot } from './weeklyCashflowSnapshot';

/** The page as a chosen day reads it: the stored grid of its week and how its forecast turned out; no grid when none was stored by then. */
export type WeeklyCashflowAsAt = {
	asAtDay: string;
	weeksOut: number;
	notice: string | null;
	nothingStored: string;
	cells: GridCell[];
	rows: GridRow[];
	accuracy: AccuracyWeek[];
	accuracySummary: string;
};

/** A stored snapshot read from its row of the export, the row's own week, time and opening balance over its grid's. */
export function storedSnapshotOf(fields: Record<string, string>): WeeklyCashflowSnapshot | null {
	const snapshot = snapshotOf(fields.GridJson ?? '');
	if (snapshot === null) return null;
	const { WeekStart, TakenAt, OpeningBalance } = fields;
	const openingBalance = OpeningBalance === undefined || OpeningBalance === '' ? snapshot.openingBalance : Number(OpeningBalance);
	return { ...snapshot, weekStart: WeekStart || snapshot.weekStart, takenAt: TakenAt || snapshot.takenAt, openingBalance };
}

/** The Weekly Cashflow as at a chosen day, compared with the bank the chosen weeks out. */
export function weeklyCashflowAsAtOf(snapshots: WeeklyCashflowSnapshot[], asAtDay: string, weeksOut: number): WeeklyCashflowAsAt {
	const snapshot = snapshotAsAt(snapshots, asAtDay);
	const nothingStored = `No snapshot was stored by ${weekDayOf(asAtDay)}. One is stored every Monday from 6am, the first on 19 Oct 2026.`;
	const asAt = { asAtDay, weeksOut, nothingStored };
	if (snapshot === null) return { ...asAt, notice: null, cells: [], rows: [], accuracy: [], accuracySummary: '' };
	const accuracy = accuracyWeeksOf(snapshot, snapshots, weeksOut);
	const accuracySummary = accuracySummaryOf(accuracy, weeksOut);
	return { ...asAt, notice: noticeOf(snapshot), cells: gridCellsOf(snapshot), rows: gridRowsOf(snapshot), accuracy, accuracySummary };
}

function noticeOf({ weekStart, takenAt, openingBalance }: WeeklyCashflowSnapshot): string {
	const opening = openingBalance === null ? 'not read' : balanceOf(openingBalance);
	const stored = formatUkDayAndTime(takenAt);
	return `The grid as it stood for the week of ${weekDayOf(weekStart)}, stored ${stored}. Opening bank balance ${opening}.`;
}
