import { beforeEach, describe, expect, it, vi } from 'vitest';
import { neverApproachReasonRefusal } from '$lib/data/neverApproachRules';
import { noSuchPerson } from './describePerson';
import { neverApproachActions } from './neverApproachActions';
import type { McpCaller } from '../resolveMcpCaller';

const samId = '11111111-1111-4111-8111-111111111111';
const unknownId = '22222222-2222-4222-8222-222222222222';

const { forgotten } = vi.hoisted(() => ({ forgotten: vi.fn() }));

vi.mock('$lib/server/people/getPerson', () => ({
	getPerson: async (_supabase: unknown, personId: string) => (personId === samId ? { id: samId, name: 'Sam Rivers' } : null)
}));
vi.mock('$lib/server/network/forgetPersonNetwork', () => ({ forgetPersonNetwork: forgotten }));
vi.mock('$lib/server/network/exportPersonNetwork', () => ({
	exportPersonNetwork: async () => ({
		person: { id: samId, name: 'Sam Rivers' },
		positions: [{ kind: 'job', title: 'Managing Director', captureId: 'capture-1' }]
	})
}));

const staff = { accountId: 'staff-1', supabase: {} } as unknown as McpCaller;

function run(name: string, input: Record<string, unknown>) {
	const action = neverApproachActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(staff, input);
}

describe('what is held about a person, exported or deleted through the connector', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		forgotten.mockResolvedValue({ captures: 2, positions: 5, credentials: 3, connections: 4 });
	});

	it('exports every fact with the capture it came from', async () => {
		const answer = await run('export_person_network', { personId: samId });
		expect(answer).toContain('Everything the prospect network holds about Sam Rivers:');
		expect(answer).toContain('"captureId": "capture-1"');
	});

	it('deletes what the network holds and says they will never be approached', async () => {
		expect(await run('forget_person_network', { personId: samId, reason: 'said_no' })).toBe(
			'Deleted 2 screenshot(s), 5 position(s), 3 credential(s) and 4 connection(s) held about Sam Rivers. They are marked never to be approached: they said no to an approach.'
		);
		expect(forgotten).toHaveBeenCalledWith(staff.supabase, samId, 'said_no');
	});

	it('refuses a reason it does not know, or a person nobody has, before deleting', async () => {
		expect(await run('forget_person_network', { personId: samId, reason: 'bored' })).toBe(neverApproachReasonRefusal);
		expect(await run('forget_person_network', { personId: unknownId, reason: 'said_no' })).toBe(noSuchPerson);
		expect(forgotten).not.toHaveBeenCalled();
	});
});
