import { getChaseList, type ChaseList } from './chaseList';
import { getOwedTasks, type OwedTasks } from './owedTasks';
import { getWhatCallerOwes } from '$lib/server/owed/callerOwes';
import { isAskOnScopeProjects, isTodoInScope, type CompanyScope } from '$lib/server/owed/companyScope';
import { countOwedTasks, owedTasksWithin } from '$lib/server/owed/owesWithin';
import { withAskers, type WaitingQuestions } from './waitingQuestionsFor';
import type { McpCaller } from '../resolveMcpCaller';
import type { Todo } from '$lib/server/todos/todoRecord';

/** Everything the whole YBT summary is made from: what the caller owes, and who they chase. */
export type YbtSummary = { waiting: WaitingQuestions; todos: Todo[]; owed: OwedTasks; chase: ChaseList };

/** How the summary was asked for: whose titles name the caller, its scope, and whether who to chase is only their own asks. */
export type SummaryRequest = { titleName: string | null; scope: CompanyScope; isOnlyAskedByViewer: boolean };

export async function readYbtSummary(caller: McpCaller, request: SummaryRequest): Promise<YbtSummary> {
	const { scope } = request;
	const owes = await getWhatCallerOwes(caller, request.titleName, scope);
	const [waiting, owed, chase] = await Promise.all([
		withAskers(caller.supabase, owes.questions),
		getOwedTasks(caller, owes),
		getChaseList(caller, request.isOnlyAskedByViewer, scope)
	]);
	return { waiting, todos: owes.todos, owed, chase };
}

/** The part of the summary that is one scope's work. */
export function ybtSummaryWithin(whole: YbtSummary, scope: CompanyScope): YbtSummary {
	const isHere = (record: { projectId: string | null }) => isAskOnScopeProjects(record, scope);
	const { waiting, chase } = whole;
	return {
		waiting: { ...waiting, questions: waiting.questions.filter(isHere) },
		todos: whole.todos.filter((todo) => isTodoInScope(todo, scope)),
		owed: owedTasksWithin(whole.owed, scope),
		chase: { ...chase, items: chase.items.filter(isHere) }
	};
}

export function countYbtSummary(share: YbtSummary): number {
	const { waiting, todos, owed, chase } = share;
	const { questions } = waiting;
	const { items } = chase;
	return questions.length + todos.length + countOwedTasks(owed) + items.length;
}
