import { beforeEach, describe, expect, it, vi } from 'vitest';
import { todoWriteActions } from './todoWriteActions';
import { todoCompanyOnAProject, todoCompanyOwnerNotOn } from '$lib/server/todos/todoCompany';
import type { McpCaller } from '../resolveMcpCaller';
import type { Todo } from '$lib/server/todos/todoRecord';

const ruth = '6f1c2d3e-0000-4000-8000-0000000000a1';
const bram = { id: '6f1c2d3e-0000-4000-8000-0000000000a2', name: 'Bram Ashdown', email: 'bram@example.com' };
const priya = { id: '6f1c2d3e-0000-4000-8000-0000000000a3', name: 'Priya Venn', email: 'priya@example.com' };
const wendell = { id: '6f1c2d3e-0000-4000-8000-0000000000a4', name: 'Wendell Roe', email: 'wendell@example.com' };
const lanternPress = '6f1c2d3e-0000-4000-8000-0000000000b1';
const quayside = '6f1c2d3e-0000-4000-8000-0000000000b2';
const signProject = '6f1c2d3e-0000-4000-8000-0000000000c1';
const signTask = '6f1c2d3e-0000-4000-8000-0000000000d1';
const ownTodoId = '6f1c2d3e-0000-4000-8000-0000000000e1';
const projectTodoId = '6f1c2d3e-0000-4000-8000-0000000000e2';

const { saved } = vi.hoisted(() => ({ saved: [] as Record<string, unknown>[] }));

const ownTodo = { id: ownTodoId, ownerAccountId: ruth, createdBy: ruth, projectId: null, taskId: null, title: 'Renew the van insurance', status: 'to_do' };
const projectTodo = { ...ownTodo, id: projectTodoId, projectId: signProject, taskId: signTask, title: 'Measure the shop sign' };
const todosById = new Map<string, unknown>([[ownTodoId, ownTodo], [projectTodoId, projectTodo]]);

const holdersOfLanternPress = [ruth, bram.id, priya.id];
vi.mock('$lib/server/todos/companyTodoHolder', () => ({
	canHoldCompanyTodo: async (accountId: string, organisationId: string) => organisationId === lanternPress && holdersOfLanternPress.includes(accountId)
}));
vi.mock('$lib/server/organisations/getOrganisation', () => ({
	getOrganisation: async (_: unknown, organisationId: string) => (organisationId === quayside ? null : { id: organisationId })
}));
vi.mock('$lib/server/members/getPeopleIWorkWith', () => ({ getPeopleIWorkWith: async () => [bram, priya, wendell] }));
vi.mock('$lib/server/projects/getTask', () => ({ getTask: async () => ({ id: signTask, projectId: signProject }) }));
vi.mock('$lib/server/todos/getTodos', () => ({ getTodo: async (_: unknown, todoId: string) => todosById.get(todoId) ?? null }));
vi.mock('$lib/server/todos/saveTodo', () => ({
	addTodo: async (_: unknown, place: Record<string, unknown>, changes: Record<string, unknown>) => {
		saved.push({ ...place, ...changes });
		return { ...ownTodo, ...place, ...changes } as unknown as Todo;
	},
	updateTodo: async (_: unknown, todoId: string, changes: Record<string, unknown>) => {
		saved.push({ todoId, ...changes });
		return { ...(todosById.get(todoId) as object), ...changes } as unknown as Todo;
	}
}));

const caller = { accountId: ruth, isStaff: false, ownedProjectIds: [signProject], memberProjectIds: [], organisationMemberships: [], supabase: {} } as unknown as McpCaller;
const [addTodo, updateTodo] = todoWriteActions;

beforeEach(() => {
	saved.length = 0;
});

describe('a company given to a to-do as it is added', () => {
	it('is kept on a to-do on no project when its owner is on the company', async () => {
		await addTodo.run(caller, { title: 'Renew the van insurance', organisationId: lanternPress });
		expect(saved).toEqual([expect.objectContaining({ projectId: null, organisationId: lanternPress })]);
	});

	it('is refused, naming the field, when the owner is not on the company', async () => {
		const answer = await addTodo.run(caller, { title: 'Renew the van insurance', organisationId: quayside });
		expect(answer).toBe(todoCompanyOwnerNotOn);
		expect(answer).toContain('organisationId');
		expect(saved).toEqual([]);
	});

	it('is kept on the to-do of a Boardroom director or a portal contact of the company, who is not one of its people', async () => {
		await addTodo.run(caller, { title: 'Read the board pack', owner: bram.email, organisationId: lanternPress });
		await addTodo.run(caller, { title: 'Send the signed order', owner: priya.email, organisationId: lanternPress });
		expect(saved).toEqual([
			expect.objectContaining({ ownerAccountId: bram.id, organisationId: lanternPress }),
			expect.objectContaining({ ownerAccountId: priya.id, organisationId: lanternPress })
		]);
	});

	it('is refused on the to-do of someone who is none of its people, directors or portal contacts', async () => {
		const answer = await addTodo.run(caller, { title: 'Read the board pack', owner: wendell.email, organisationId: lanternPress });
		expect(answer).toBe(todoCompanyOwnerNotOn);
		expect(saved).toEqual([]);
	});

	it('is refused for a to-do under a task, whose project decides its company', async () => {
		const answer = await addTodo.run(caller, { title: 'Measure the shop sign', taskId: signTask, organisationId: lanternPress });
		expect(answer).toBe(todoCompanyOnAProject);
		expect(answer).toContain('organisationId');
		expect(saved).toEqual([]);
	});
});

describe('a company given to a to-do as it is changed', () => {
	it('is kept on a to-do on no project, and cleared when given empty', async () => {
		await updateTodo.run(caller, { todoId: ownTodoId, organisationId: lanternPress });
		await updateTodo.run(caller, { todoId: ownTodoId, organisationId: '' });
		expect(saved).toEqual([{ todoId: ownTodoId, organisationId: lanternPress }, { todoId: ownTodoId, organisationId: null }]);
	});

	it('is refused on a to-do on a project, and on a company the owner is not on', async () => {
		expect(await updateTodo.run(caller, { todoId: projectTodoId, organisationId: lanternPress })).toBe(todoCompanyOnAProject);
		expect(await updateTodo.run(caller, { todoId: ownTodoId, organisationId: quayside })).toBe(todoCompanyOwnerNotOn);
		expect(saved).toEqual([]);
	});
});
