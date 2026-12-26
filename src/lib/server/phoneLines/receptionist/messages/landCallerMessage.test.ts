import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { keptMessage } from '$lib/data/phoneLines/receptionist/callerMessage.fixture';

const world = vi.hoisted(() => ({
	recipient: vi.fn(), request: vi.fn(), lead: vi.fn(), todos: vi.fn(), recorded: vi.fn(), failed: vi.fn()
}));
vi.mock('./findMessageRecipient', () => ({ findMessageRecipient: world.recipient }));
vi.mock('./raisePhoneRequest', () => ({ raisePhoneRequest: world.request }));
vi.mock('./recordPhoneLead', () => ({ recordPhoneLead: world.lead }));
vi.mock('$lib/server/todos/raiseCompanyTodo', () => ({ insertRaisedTodos: world.todos, companyColumnFor: async () => ({ organisation_id: 'company' }) }));
vi.mock('$lib/server/projectErrors/ownErrorLog', () => ({ recordOwnError: world.failed }));
vi.mock('./callerMessageRecord', () => ({ recordLanding: world.recorded }));

const { landOrRecordFailure } = await import('./landCallerMessage');

const line = { select: () => ({ eq: () => ({ single: async () => ({ data: { name: 'Reception' }, error: null }) }) }) };
const service = { from: () => line } as unknown as SupabaseClient;
const receptionist = { lineId: 'line', organisationId: 'company', chatbotId: 'chatbot', agentId: 'agent', isAnswering: true };
const land = (change = {}) => landOrRecordFailure(service, receptionist, { ...keptMessage, ...change });
const landedAs = (landing: object) => expect(world.recorded).toHaveBeenCalledWith(service, 'message', { landedFor: 'dana', todoId: null, clientId: null, taskId: null, ...landing });

beforeEach(() => {
	vi.clearAllMocks();
	world.recipient.mockResolvedValue('dana');
	world.request.mockResolvedValue('message');
	world.lead.mockResolvedValue('client');
	world.todos.mockResolvedValue({ error: null });
	world.recorded.mockResolvedValue(undefined);
});

describe('where a message lands', () => {
	it("is on the person's own to-do list, raised under the message's own id", async () => {
		await land();
		expect(world.todos).toHaveBeenCalledWith(service, [
			expect.objectContaining({ id: 'message', owner_account_id: 'dana', created_by: 'dana', organisation_id: 'company' })
		]);
		landedAs({ todoId: 'message' });
	});

	it('is the register for a new customer, with a to-do to ring them', async () => {
		await land({ kind: 'lead' });
		landedAs({ clientId: 'client', todoId: 'message' });
	});

	it('is the requests project for a request, or a to-do where there is none', async () => {
		await land({ kind: 'request' });
		landedAs({ taskId: 'message' });
		expect(world.todos).not.toHaveBeenCalled();
		world.request.mockResolvedValue(null);
		await land({ kind: 'request' });
		landedAs({ todoId: 'message' });
	});

	it('is recorded when its to-do was made by an earlier try', async () => {
		world.todos.mockResolvedValue({ error: { code: '23505' } });
		await land();
		landedAs({ todoId: 'message' });
	});

	it('is nowhere when it landed already or nobody can be given it', async () => {
		await land({ landedAt: '2026-12-26T09:01:00Z' });
		world.recipient.mockResolvedValue(null);
		await land();
		expect(world.recorded).not.toHaveBeenCalled();
	});

	it("is left for later when the store fails, and the failure never holds the caller's words", async () => {
		world.todos.mockResolvedValue({ error: new Error(keptMessage.message) });
		await land();
		expect(world.recorded).not.toHaveBeenCalled();
		const { mock: failures } = world.failed;
		const [[said]] = failures.calls;
		expect(said).not.toContain(keptMessage.message);
	});
});
