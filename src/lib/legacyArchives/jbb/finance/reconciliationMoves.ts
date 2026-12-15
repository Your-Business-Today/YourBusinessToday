import { formatUkDayAndTime } from '$lib/data/britishDate';

const costCentreRecoded = '12';
const noValueMark = '—';

/** One cost centre move on a valuation report line, as the portal's audit trail kept it. */
export type ReconciliationMove = {
	moveId: string;
	occurredAt: string;
	movedBy: string;
	line: string;
	move: string;
};

/** The project's cost centre moves from its audit rows, newest first, as the Reconciliation Audit listed them. */
export function reconciliationMovesOf(auditRows: Record<string, string>[]): ReconciliationMove[] {
	const moves = auditRows.filter(isCostCentreMove).map(reconciliationMoveOf);
	return moves.sort((first, second) => Date.parse(second.occurredAt) - Date.parse(first.occurredAt));
}

/** When the move was made, as the UK clock read it; a dash where none was kept. */
export function movedAtOf(move: ReconciliationMove): string {
	if (move.occurredAt === '') return noValueMark;
	return formatUkDayAndTime(move.occurredAt);
}

/** A kept value as the page showed it; a dash where none was kept. */
export function keptOrDash(value: string): string {
	return value.trim() === '' ? noValueMark : value;
}

function isCostCentreMove(fields: Record<string, string>): boolean {
	return fields.EventType === costCentreRecoded;
}

function reconciliationMoveOf(fields: Record<string, string>): ReconciliationMove {
	return {
		moveId: fields.AuditEventId ?? '',
		occurredAt: fields.OccurredAt ?? '',
		movedBy: fields.ActorEmail ?? '',
		line: fields.RecordReference ?? '',
		move: fields.Detail ?? ''
	};
}
