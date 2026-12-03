import { beforeEach, describe, expect, it, vi } from 'vitest';
import { connectionActions, noSuchCapture } from './connectionActions';
import type { McpCaller } from '../resolveMcpCaller';

const samId = '11111111-1111-4111-8111-111111111111';
const otherSamId = '22222222-2222-4222-8222-222222222222';
const captureId = '33333333-3333-4333-8333-333333333333';
const unknownCaptureId = '44444444-4444-4444-8444-444444444444';

const { connectionsSaved } = vi.hoisted(() => ({ connectionsSaved: vi.fn() }));
const register = [{ id: samId, name: 'Sam Rivers' }, { id: otherSamId, name: 'Sam Rivers' }];

vi.mock('$lib/server/people/getPerson', () => ({
	getPerson: async (_supabase: unknown, personId: string) => register.find((person) => person.id === personId) ?? null
}));
vi.mock('$lib/server/captures/getCaptures', () => ({
	findCapture: async (_supabase: unknown, id: string) => (id === captureId ? { id, filename: 'mutuals.png' } : null)
}));
vi.mock('$lib/server/network/networkPeople', () => ({
	findNamesakes: async (_supabase: unknown, name: string) => register.filter((person) => person.name.toLowerCase() === name.toLowerCase())
}));
vi.mock('$lib/server/network/getPlacesOfPeople', () => ({
	getPlacesOfPerson: async (_supabase: unknown, personId: string) => (personId === samId ? ['Rivers Build Ltd'] : [])
}));
vi.mock('$lib/server/network/saveConnections', () => ({ saveConnections: connectionsSaved }));

const staff = { accountId: 'staff-1', supabase: {} } as unknown as McpCaller;

function run(name: string, input: Record<string, unknown>) {
	const action = connectionActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(staff, input);
}

const toNewSam = (isConfirmedNew: boolean) => ({
	captureId,
	connections: [{ from: { isOurselves: true }, to: { newPersonName: 'Sam Rivers', isConfirmedNew }, how: 'mutual_contact' }]
});

describe('connections and people matched through the connector', () => {
	beforeEach(() => vi.clearAllMocks());

	it('offers each namesake as a choice, saying which is at the organisation the screenshot gives', async () => {
		const answer = await run('match_network_people', { names: [{ name: 'Sam Rivers', organisation: 'Rivers Build' }, { name: 'Alex Moore' }] });
		expect(answer).toContain(`- person ${samId}: Rivers Build Ltd — at Rivers Build, as the screenshot says`);
		expect(answer).toContain(`- person ${otherSamId}: no organisation known`);
		expect(answer).toContain('Alex Moore: nobody on the People register has this name, so they are new');
	});

	it('never adds a namesake as someone new without the staff member saying so', async () => {
		expect(await run('record_connections', toNewSam(false))).toContain('Sam Rivers is already on the People register');
		expect(connectionsSaved).not.toHaveBeenCalled();
		expect(await run('record_connections', toNewSam(true))).toBe('1 connection(s) saved from mutuals.png, each naming the capture.');
		expect(connectionsSaved).toHaveBeenCalledWith(staff.supabase, 'staff-1', expect.objectContaining({ captureId }));
	});

	it('refuses a capture nobody has', async () => {
		expect(await run('record_connections', { ...toNewSam(true), captureId: unknownCaptureId })).toBe(noSuchCapture);
	});
});
