import type { CashflowSnapshot } from '../cashflow/snapshots/cashflowSnapshot';
import type { WeekAgainstActual } from '../cashflow/snapshots/forecastAgainstActual';
import { cashflowSnapshotPathOf } from './cashflowSnapshotPaths';

/** A finished week as its table shows it: the forecast and the bank side by side, the score and the snapshot it came from. */
export type WeekAgainstActualRow = {
	weekOf: string;
	forecastNet: number;
	bankNet: number;
	forecastBalance: number | null;
	bankBalance: number;
	score: number;
	snapshotHref: string;
};

/** A snapshot as its list shows it, opening on its weeks. */
export type CashflowSnapshotRow = { id: string; weekOf: string; takenOn: string; openingBalance: number; href: string };

export function weekAgainstActualRowsOf(organisationId: string, weeks: WeekAgainstActual[]): WeekAgainstActualRow[] {
	return weeks.map(({ weekOf, snapshotId, forecast, actual, score }) => ({
		weekOf,
		forecastNet: forecast.net,
		bankNet: actual.net,
		forecastBalance: forecast.closingBalance,
		bankBalance: actual.closingBalance,
		score,
		snapshotHref: cashflowSnapshotPathOf(organisationId, snapshotId)
	}));
}

export function cashflowSnapshotRowsOf(organisationId: string, snapshots: CashflowSnapshot[]): CashflowSnapshotRow[] {
	return snapshots.map(({ id, weekOf, takenOn, openingBalance }) => ({ id, weekOf, takenOn, openingBalance, href: cashflowSnapshotPathOf(organisationId, id) }));
}
