import { getChaseList, type ChaseList } from './chaseList';
import { getOwedTasks, type OwedTasks } from './owedTasks';
import { getWhatCallerOwes } from '$lib/server/owed/callerOwes';
import { isAskOnScopeProjects, isTodoInScope, type CompanyScope } from '$lib/server/owed/companyScope';
import { countOwedTasks, owedTasksWithin } from '$lib/server/owed/owesWithin';
import { withAskers, type WaitingQuestions } from './waitingQuestionsFor';
import { getSaidToPerson } from '$lib/server/saidToYou/getSaidToPerson';
import type { SaidToYou } from '$lib/server/saidToYou/saidToYouRecord';
import type { McpCaller } from '../resolveMcpCaller';
import type { Todo } from '$lib/server/todos/todoRecord';

/** Everything the whole YBT summary is made from: what the caller owes, what was said to them and not seen, and who they chase. */
export type YbtSummary = { waiting: WaitingQuestions; todos: Todo[]; owed: OwedTasks; saidToYou: SaidToYou[]; chase: ChaseList };

/** How the summary was asked for: whose titles name the caller, its scope, and whether who to chase is only their own asks. */
export type SummaryRequest = { titleName: string | null; scope: CompanyScope; isOnlyAskedByViewer: boolean };

export async function readYbtSummary(caller: McpCaller, request: SummaryRequest): Promise<YbtSummary> {
	const { scope } = request;
	const owes = await getWhatCallerOwes(caller, request.titleName, scope);
	const saidReading = { person: owes.person, projectIds: scope.projectIds, isStaff: caller.isStaff };
	const [waiting, owed, saidToYou, chase] = await Promise.all([
		withAskers(caller.supabase, owes.questions),
		getOwedTasks(caller, owes),
		getSaidToPerson(caller.supabase, saidReading),
		getChaseList(caller, request.isOnlyAskedByViewer, scope)
	]);
	return { waiting, todos: owes.todos, owed, saidToYou, chase };
}

/** The part of the summary that is one scope's work. */
export function ybtSummaryWithin(whole: YbtSummary, scope: CompanyScope): YbtSummary {
	const isHere = (record: { projectId: string | null }) => isAskOnScopeProjects(record, scope);
	const { waiting, chase } = whole;
	return {
		waiting: { ...waiting, questions: waiting.questions.filter(isHere) },
		todos: whole.todos.filter((todo) => isTodoInScope(todo, scope)),
		owed: owedTasksWithin(whole.owed, scope),
		saidToYou: whole.saidToYou.filter(isHere),
		chase: { ...chase, items: chase.items.filter(isHere) }
	};
}

export function countYbtSummary(share: YbtSummary): number {
	const { waiting, todos, owed, saidToYou, chase } = share;
	const { questions } = waiting;
	const { items } = chase;
	return questions.length + todos.length + countOwedTasks(owed) + saidToYou.length + items.length;
}
