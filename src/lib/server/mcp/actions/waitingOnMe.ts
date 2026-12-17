import { getOwedTasks, type OwedTasks } from './owedTasks';
import { getTasklessGoalsRaisedBy, type TasklessGoal } from '$lib/server/goals/getTasklessGoalsRaisedBy';
import { getWhatCallerOwes } from '$lib/server/owed/callerOwes';
import { inputWaitingWithin, readInputWaiting, type InputWaiting } from './describeInputWaiting';
import { isAskOnScopeProjects, isOnScopeProjects, isTodoInScope, type CompanyScope } from '$lib/server/owed/companyScope';
import { countOwedTasks, owedTasksWithin } from '$lib/server/owed/owesWithin';
import { withAskers, type WaitingQuestions } from './waitingQuestionsFor';
import type { McpCaller } from '../resolveMcpCaller';
import type { Todo } from '$lib/server/todos/todoRecord';

/** Everything that needs the caller, as list_waiting_on_me lists it. */
export type WaitingOnMe = {
	waiting: WaitingQuestions;
	todos: Todo[];
	owed: OwedTasks;
	goals: TasklessGoal[];
	documentInput: InputWaiting[];
};

export async function readWaitingOnMe(caller: McpCaller, titleName: string | null, scope: CompanyScope): Promise<WaitingOnMe> {
	const owes = await getWhatCallerOwes(caller, titleName, scope);
	const [waiting, owed, goals, documentInput] = await Promise.all([
		withAskers(caller.supabase, owes.questions),
		getOwedTasks(caller, owes),
		getTasklessGoalsRaisedBy(caller.supabase, scope.projectIds, caller.accountId),
		readInputWaiting(caller)
	]);
	return { waiting, todos: owes.todos, owed, goals, documentInput: inputWaitingWithin(documentInput, scope) };
}

/** The part of it that is one scope's work. */
export function waitingOnMeWithin(whole: WaitingOnMe, scope: CompanyScope): WaitingOnMe {
	const isHere = (record: { projectId: string | null }) => isOnScopeProjects(record, scope);
	const { waiting } = whole;
	return {
		waiting: { ...waiting, questions: waiting.questions.filter((question) => isAskOnScopeProjects(question, scope)) },
		todos: whole.todos.filter((todo) => isTodoInScope(todo, scope)),
		owed: owedTasksWithin(whole.owed, scope),
		goals: whole.goals.filter(isHere),
		documentInput: inputWaitingWithin(whole.documentInput, scope)
	};
}

export function countWaitingOnMe(share: WaitingOnMe): number {
	const { waiting, todos, owed, goals, documentInput } = share;
	const { questions } = waiting;
	return questions.length + todos.length + countOwedTasks(owed) + goals.length + documentInput.length;
}
