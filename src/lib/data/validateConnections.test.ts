import { describe, expect, it } from 'vitest';
import { validateConnections } from './validateConnections';

const captureId = '11111111-1111-4111-8111-111111111111';
const samId = '22222222-2222-4222-8222-222222222222';
const workedWith = { from: { personId: samId }, to: { newPersonName: 'Alex Moore' }, how: 'worked_together', since: '2019' };

describe('the connections read from a screenshot', () => {
	it('takes each end as someone on the register, ourselves, someone new or an organisation', () => {
		const read = validateConnections({
			captureId,
			connections: [workedWith, { from: { isOurselves: true }, to: { personId: samId }, how: 'mutual_contact' }, { from: { personId: samId }, to: { organisation: 'Federation of Master Builders', organisationKind: 'trade_body' }, how: 'same_body' }]
		});
		expect(read).toMatchObject({
			captureId,
			connections: [
				{ from: { kind: 'person', personId: samId }, to: { kind: 'newPerson', name: 'Alex Moore', isConfirmedNew: false }, how: 'worked_together', since: '2019' },
				{ from: { kind: 'ourselves' }, to: { kind: 'person' }, how: 'mutual_contact', since: null },
				{ to: { kind: 'organisation', organisation: { name: 'Federation of Master Builders', kind: 'trade_body' } } }
			]
		});
	});

	it('names the field that does not fit', () => {
		expect(validateConnections({ captureId, connections: [] })).toBe('connections holds at least one connection.');
		expect(validateConnections({ captureId, connections: [{ ...workedWith, how: 'friends' }] })).toContain('connections[0].how is one of');
		expect(validateConnections({ captureId, connections: [{ ...workedWith, to: {} }] })).toContain('connections[0].to is one of');
		expect(validateConnections({ captureId, connections: [{ ...workedWith, from: { personId: 'sam' } }] })).toContain('connections[0].from.personId is an id');
		expect(validateConnections({ captureId, connections: [{ ...workedWith, since: 'last year' }] })).toContain('connections[0].since');
	});
});
