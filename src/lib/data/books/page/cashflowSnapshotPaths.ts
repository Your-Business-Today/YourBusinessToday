import { booksCashflowPathOf } from './cashflowWeekPaths';

const snapshotsSegment = 'snapshots';

/** Every snapshot kept, with each finished week set against the bank. */
export function cashflowSnapshotsPathOf(organisationId: string): string {
	return `${booksCashflowPathOf(organisationId)}/${snapshotsSegment}`;
}

/** One snapshot's thirteen weeks as they stood. */
export function cashflowSnapshotPathOf(organisationId: string, snapshotId: string): string {
	return `${cashflowSnapshotsPathOf(organisationId)}/${snapshotId}`;
}
