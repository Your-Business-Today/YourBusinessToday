import { beforeEach, describe, expect, it, vi } from 'vitest';
import { captureNotOfPerson, profileFactActions } from './profileFactActions';
import { noSuchClient } from './describeClient';
import type { McpCaller } from '../resolveMcpCaller';

const samId = '11111111-1111-4111-8111-111111111111';
const captureId = '22222222-2222-4222-8222-222222222222';
const othersCaptureId = '33333333-3333-4333-8333-333333333333';
const leadId = '44444444-4444-4444-8444-444444444444';
const unknownLeadId = '55555555-5555-4555-8555-555555555555';

const { factsSaved } = vi.hoisted(() => ({ factsSaved: vi.fn() }));

vi.mock('$lib/server/people/getPerson', () => ({
	getPerson: async (_supabase: unknown, personId: string) => (personId === samId ? { id: samId, name: 'Sam Rivers' } : null)
}));
vi.mock('$lib/server/captures/getCaptures', () => ({
	findCapture: async (_supabase: unknown, id: string) => ({ id, personId: id === captureId ? samId : null, filename: 'sam-linkedin.png' })
}));
vi.mock('$lib/server/clients/getClient', () => ({
	getClient: async (_supabase: unknown, clientId: string) => (clientId === leadId ? { id: leadId, name: 'Rivers Build Ltd' } : null)
}));
vi.mock('$lib/server/network/saveProfileFacts', () => ({ saveProfileFacts: factsSaved }));

const staff = { accountId: 'staff-1', supabase: {} } as unknown as McpCaller;
const job = { organisation: 'Rivers Build Ltd', clientId: leadId, kind: 'job', title: 'Managing Director' };
const facts = { captureId, personId: samId, headline: 'MD at Rivers Build', positions: [job] };

function save(input: Record<string, unknown>) {
	return profileFactActions[0].run(staff, input);
}

describe('profile facts saved from a capture through the connector', () => {
	beforeEach(() => vi.clearAllMocks());

	it('saves what was read, each fact pointing at its capture', async () => {
		expect(await save(facts)).toBe("Sam Rivers's profile is saved from sam-linkedin.png: 1 position(s) and 0 credential(s), each naming the capture.");
		expect(factsSaved).toHaveBeenCalledWith(staff.supabase, expect.objectContaining({ captureId, personId: samId }));
	});

	it('refuses a capture that is not of this person, or a lead nobody has, before writing', async () => {
		expect(await save({ ...facts, captureId: othersCaptureId })).toBe(captureNotOfPerson);
		expect(await save({ ...facts, positions: [{ ...job, clientId: unknownLeadId }] })).toBe(noSuchClient);
		expect(await save({ ...facts, headline: 'Church warden' })).toContain('about religion');
		expect(factsSaved).not.toHaveBeenCalled();
	});
});
