import { dayAfter } from '../contractorsReports/reportDates';
import type { ArchivedRequest } from '../requests/archivedRequest';
import type { ProgrammeMovement } from './programmeMovement';

/** An Extension of Time as the programme drew it: from the completion it extends, out by the days claimed, the days granted inside. */
export type ProgrammeExtensionRow = {
	eot: ArchivedRequest;
	daysClaimed: number | null;
	daysGranted: number | null;
	from: string | null;
	claimedTo: string | null;
	grantedTo: string | null;
};

/** The request kind the portal kept an Extension of Time as. */
export const extensionOfTimeKind = '6';

const keptDaysOf = (kept: string | undefined): number | null => ((kept ?? '').trim() === '' ? null : Number(kept));

/** The project's Extensions of Time in the order they were issued, each hung on the baselined completion, else the current one. */
export function extensionRowsOf(requests: ArchivedRequest[], movement: ProgrammeMovement): ProgrammeExtensionRow[] {
	const from = movement.baselineCompletion ?? movement.currentCompletion;
	const extensions = requests.filter((request) => request.kind === extensionOfTimeKind);
	const inIssueOrder = [...extensions].sort((first, second) => first.issuedOn.localeCompare(second.issuedOn));
	return inIssueOrder.map((eot) => extensionRowOf(eot, from));
}

function extensionRowOf(eot: ArchivedRequest, from: string | null): ProgrammeExtensionRow {
	const { fields } = eot;
	const daysClaimed = keptDaysOf(fields.EotDaysClaimed);
	const daysGranted = keptDaysOf(fields.EotDaysGranted);
	if (from === null || daysClaimed === null) return { eot, daysClaimed, daysGranted, from, claimedTo: null, grantedTo: null };
	const grantedTo = daysGranted === null ? null : dayAfter(from, daysGranted);
	return { eot, daysClaimed, daysGranted, from, claimedTo: dayAfter(from, daysClaimed), grantedTo };
}

/** The days line under an Extension of Time, as the programme wrote it. */
export function extensionDaysTextOf(row: ProgrammeExtensionRow): string {
	if (row.daysClaimed === null) return 'No days recorded yet';
	const granted = row.daysGranted === null ? 'not yet answered' : `${row.daysGranted} d granted`;
	const completion = row.from === null ? ' · no programme to extend yet' : '';
	return `${row.daysClaimed} d claimed · ${granted}${completion}`;
}

