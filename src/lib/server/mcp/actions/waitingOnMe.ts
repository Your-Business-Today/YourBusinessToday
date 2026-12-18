import { getOwedTasks, type OwedTasks } from './owedTasks';
import { getTasklessGoalsRaisedBy, type TasklessGoal } from '$lib/server/goals/getTasklessGoalsRaisedBy';
import { getWhatCallerOwes } from '$lib/server/owed/callerOwes';
import { inputWaitingWithin, readInputWaiting, type InputWaiting } from './describeInputWaiting';
import { isAskOnScopeProjects, isOnScopeProjects, isTodoInScope, type CompanyScope } from '$lib/server/owed/companyScope';
import { countOwedTasks, owedTasksWithin } from '$lib/server/owed/owesWithin';
import { withAskers, type WaitingQuestions } from './waitingQuestionsFor';
import { getSaidToPerson } from '$lib/server/saidToYou/getSaidToPerson';
import type { SaidToYou } from '$lib/server/saidToYou/saidToYouRecord';
import type { McpCaller } from '../resolveMcpCaller';
import type { Todo } from '$lib/server/todos/todoRecord';

/** Everything that needs the caller, as list_waiting_on_me lists it. */
export type WaitingOnMe = {
	waiting: WaitingQuestions;
	todos: Todo[];
	owed: OwedTasks;
	goals: TasklessGoal[];
	documentInput: InputWaiting[];
	saidToYou: SaidToYou[];
};

export async function readWaitingOnMe(caller: McpCaller, titleName: string | null, scope: CompanyScope): Promise<WaitingOnMe> {
	const owes = await getWhatCallerOwes(caller, titleName, scope);
	const { person } = owes;
	const [waiting, owed, goals, documentInput, saidToYou] = await Promise.all([
		withAskers(caller.supabase, owes.questions),
		getOwedTasks(caller, owes),
		getTasklessGoalsRaisedBy(caller.supabase, scope.projectIds, caller.accountId),
		readInputWaiting(caller),
		getSaidToPerson(caller.supabase, { person, projectIds: scope.projectIds, isStaff: caller.isStaff })
	]);
	return { waiting, todos: owes.todos, owed, goals, documentInput: inputWaitingWithin(documentInput, scope), saidToYou };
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
		documentInput: inputWaitingWithin(whole.documentInput, scope),
		saidToYou: whole.saidToYou.filter(isHere)
	};
}

export function countWaitingOnMe(share: WaitingOnMe): number {
	const { waiting, todos, owed, goals, documentInput, saidToYou } = share;
	const { questions } = waiting;
	return questions.length + todos.length + countOwedTasks(owed) + goals.length + documentInput.length + saidToYou.length;
}
