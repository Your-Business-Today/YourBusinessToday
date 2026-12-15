import { describe, expect, it } from 'vitest';
import { keptOrDash, movedAtOf, reconciliationMovesOf } from './reconciliationMoves';

const auditRow = (id: string, eventType: string, occurredAt: string) => ({
	AuditEventId: id,
	EventType: eventType,
	OccurredAt: occurredAt,
	ActorEmail: 'someone@example.test',
	RecordReference: `LINE-${id}`,
	Detail: `Moved line ${id}`
});

describe('reconciliation moves', () => {
	it('keeps only the cost centre moves, newest first', () => {
		const moves = reconciliationMovesOf([
			auditRow('a', '12', '2026-11-01T10:00:00.0000000+00:00'),
			auditRow('b', '3', '2026-11-05T10:00:00.0000000+00:00'),
			auditRow('c', '12', '2026-11-03T10:00:00.0000000+00:00')
		]);
		expect(moves.map(({ moveId }) => moveId)).toEqual(['c', 'a']);
		expect(moves[0]).toMatchObject({ line: 'LINE-c', move: 'Moved line c', movedBy: 'someone@example.test' });
	});

	it('reads the moment on the UK clock and dashes what was not kept', () => {
		const [move] = reconciliationMovesOf([auditRow('a', '12', '2026-07-01T09:30:00.0000000+00:00')]);
		expect(movedAtOf(move)).toBe('1 Jul 2026, 10:30');
		expect(movedAtOf({ ...move, occurredAt: '' })).toBe('—');
		expect(keptOrDash(' ')).toBe('—');
		expect(keptOrDash('LINE-a')).toBe('LINE-a');
	});
});
