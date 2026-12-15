import { tabNamedIn } from '$lib/components/workspace/tabOfAddress';
import { TodoStates } from './todoWords';
import type { ArchivedTodo } from './archivedTodos';

/** The status tabs of a to-do list, as the portal named them. */
export const todoPaneKeys = ['open', 'done', 'notRequired', 'all'] as const;

/** One of a to-do list's status tabs. */
export type TodoPane = (typeof todoPaneKeys)[number];

const { notRequired } = TodoStates;
const statusQuery = 'status';
const defaultPane: TodoPane = 'open';
const paneLabels: Record<TodoPane, string> = { open: 'Open', done: 'Done', notRequired: notRequired.label, all: 'All' };

const isOnPane: Record<TodoPane, (todo: ArchivedTodo) => boolean> = {
	open: ({ isClosed }) => !isClosed,
	done: ({ state }) => state === TodoStates.done,
	notRequired: ({ state }) => state === notRequired,
	all: () => true
};

/** The tab the address asks for, Open when it names none the list has. */
export const todoPaneAskedFor = (url: URL): TodoPane => tabNamedIn(url, statusQuery, todoPaneKeys, defaultPane);

/** The to-dos a tab lists. */
export function todosOnPane(todos: ArchivedTodo[], pane: TodoPane): ArchivedTodo[] {
	return todos.filter(isOnPane[pane]);
}

/** The status tabs of the list at an address, each with how many to-dos it holds. */
export function todoPaneTabsOf(listHref: string, todos: ArchivedTodo[]) {
	return todoPaneKeys.map((key) => ({
		key,
		label: paneLabels[key],
		count: todosOnPane(todos, key).length,
		href: key === defaultPane ? listHref : `${listHref}?${statusQuery}=${key}`
	}));
}
