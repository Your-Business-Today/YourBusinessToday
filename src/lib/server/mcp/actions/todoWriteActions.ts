import { updateTodo } from '$lib/server/todos/saveTodo';
import { addTodoFromInput } from './addTodoFromInput';
import { todoStatuses } from '$lib/data/todo';
import { validateTodoChanges } from '$lib/data/validateTodo';
import { objectSchema, readOptionalText, textField } from '../actionTypes';
import { chooseTodoOwner, type TodoOwnerChoice } from '$lib/server/todos/chooseTodoOwner';
import { noSuchTodo, reachableTodo } from './todoAccess';
import { todoCompanyFields, todoFields, todoIdField, todoPlaceFields } from '$lib/server/todos/todoConnectorFields';
import { chooseTodoCompany } from '$lib/server/todos/todoCompany';
import { todoLine } from './describeTodos';
import { dayToDayDataRule } from '../ownerDoctrine';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import type { Todo } from '$lib/server/todos/todoRecord';

const todoGuidance =
	'A to-do is a personal job on a person’s own list: one that belongs to no project. ' + dayToDayDataRule + ' A job ' +
	'done for a project — insurance, an account, a listing — is a task in its department ' +
	'(create_task with department), assigned to them, so other tasks can wait for it. What a ' +
	'person has to give before a build can go on is an ask instead (post_message with waitingOn).';

const takeItField = textField('"yes" to make a to-do nobody has taken yet yours');
const ownerField = textField(
	'Hand a to-do under a task to someone on its project: their email or account id, as ' +
		'list_project_people gives it, or the word nobody for anyone on the project to take'
);

export const todoWriteActions: McpAction[] = [
	{
		name: 'add_todo',
		area: 'tasks',
		audience: 'everyone',
		isWrite: true,
		summary: 'put a to-do on someone’s own list, or under a task for anyone to take',
		guidance: todoGuidance,
		inputSchema: objectSchema({ ...todoFields, ...todoPlaceFields, ...todoCompanyFields }, ['title']),
		run: async (caller, input) => {
			const todo = await addTodoFromInput(caller, input);
			return typeof todo === 'string' ? todo : `Added:\n${todoLine(todo)}`;
		}
	},
	{
		name: 'update_todo',
		area: 'tasks',
		audience: 'everyone',
		isWrite: true,
		summary: 'change a to-do’s title, notes, status, due date, owner or company, or take one nobody has yet',
		guidance: `${todoGuidance} Give only the fields that change.`,
		inputSchema: objectSchema({ todoId: todoIdField, ...todoFields, takeIt: takeItField, owner: ownerField, ...todoCompanyFields }, ['todoId']),
		run: async (caller, input) => {
			const todo = await reachableTodo(caller, input);
			if (todo === null) return noSuchTodo;
			const changes = validateTodoChanges(withoutIds(input));
			if (typeof changes === 'string') return changes;
			const owner = await ownerChange(caller, todo, input);
			if (typeof owner === 'string') return owner;
			const company = await chooseTodoCompany(caller.supabase, todo, input);
			if (typeof company === 'string') return company;
			const saved = await updateTodo(caller.supabase, todo.id, { ...changes, ...owner, ...company });
			return `Saved:\n${todoLine(saved)}`;
		}
	},
	{
		name: 'complete_todo',
		area: 'tasks',
		audience: 'everyone',
		isWrite: true,
		summary: 'tick a to-do off as done',
		guidance: 'Tick a to-do off when the person says it is done. The task it serves is unaffected.',
		inputSchema: objectSchema({ todoId: todoIdField }, ['todoId']),
		run: async (caller, input) => {
			const todo = await reachableTodo(caller, input);
			if (todo === null) return noSuchTodo;
			const saved = await updateTodo(caller.supabase, todo.id, { status: todoStatuses.done });
			return `Done:\n${todoLine(saved)}`;
		}
	}
];

function withoutIds(input: Record<string, unknown>): Record<string, unknown> {
	const { todoId: _todoId, takeIt: _takeIt, owner: _owner, ...fields } = input;
	return fields;
}

/** Whose the to-do becomes, if anyone's: the owner named, or the caller taking one nobody has. */
async function ownerChange(
	caller: McpCaller,
	todo: Todo,
	input: Record<string, unknown>
): Promise<TodoOwnerChoice | Record<string, never> | string> {
	const owner = readOptionalText(input, 'owner');
	if (owner !== null) return chooseTodoOwner(caller.supabase, todo, owner);
	const isTaking = input.takeIt !== undefined && todo.ownerAccountId === null;
	if (isTaking) return { ownerAccountId: caller.accountId };
	return {};
}
