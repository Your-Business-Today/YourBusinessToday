import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { keptMessage } from '$lib/data/phoneLines/receptionist/callerMessage.fixture';

const world = vi.hoisted(() => ({ project: null as object | null, create: vi.fn(), assign: vi.fn(), reachable: vi.fn() }));
vi.mock('$lib/server/projects/createTask', () => ({ createTask: world.create }));
vi.mock('$lib/server/projects/setTaskAssignees', () => ({ setTaskAssignees: world.assign }));
vi.mock('$lib/server/projects/getReachableProjectIds', () => ({ getReachableProjectIds: world.reachable }));

const { raisePhoneRequest } = await import('./raisePhoneRequest');

const heldProject = { eq: () => ({ eq: () => ({ maybeSingle: async () => ({ data: world.project, error: null }) }) }) };
const service = { from: () => ({ select: () => heldProject }) } as unknown as SupabaseClient;
const receptionist = { lineId: 'line', organisationId: 'company', chatbotId: 'chatbot', agentId: 'agent', isAnswering: true };
const raise = () => raisePhoneRequest(service, receptionist, keptMessage, { recipientId: 'dana', lineName: 'Reception' });

beforeEach(() => {
	vi.clearAllMocks();
	world.project = { project: { id: 'project' } };
	world.reachable.mockResolvedValue(['project']);
});

describe('a request made on the phone', () => {
	it('is a support task for the person, never open to an AI to build', async () => {
		expect(await raise()).toBe('message');
		expect(world.create).toHaveBeenCalledWith(service, 'project', expect.objectContaining({ id: 'message', kind: 'support', autocomplete: false }), 'dana');
		expect(world.assign).toHaveBeenCalledWith(service, 'message', ['dana']);
	});

	it('is raised once when it is landed twice', async () => {
		world.create.mockRejectedValue({ code: '23505' });
		expect(await raise()).toBe('message');
	});

	it.each([
		["the line has no project of its company's", () => void (world.project = null)],
		['the person cannot open the project', () => world.reachable.mockResolvedValue([])]
	])('is not raised when %s', async (_, arrange) => {
		arrange();
		expect(await raise()).toBeNull();
		expect(world.create).not.toHaveBeenCalled();
	});
});
