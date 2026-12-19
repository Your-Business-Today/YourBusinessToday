import { askKindOrder, type AskKind } from '$lib/data/askKind';
import { asksOfKind } from './describeAskSections';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { InputWaiting } from './describeInputWaiting';
import type { OwedTasks } from './owedTasks';
import type { SaidToYou } from '$lib/server/saidToYou/saidToYouRecord';
import type { TasklessGoal } from '$lib/server/goals/getTasklessGoalsRaisedBy';
import type { Todo } from '$lib/server/todos/todoRecord';
import type { WaitingOnMe } from './waitingOnMe';
import type { WaitingQuestions } from './waitingQuestionsFor';

export const waitingSectionKinds = {
	tasklessGoals: 'tasklessGoals',
	asks: 'asks',
	nothingAsked: 'nothingAsked',
	saidToYou: 'saidToYou',
	documentInput: 'documentInput',
	todos: 'todos',
	assigned: 'assigned',
	followUps: 'followUps',
	named: 'named',
	unnamedAccount: 'unnamedAccount'
} as const;

export type OwedTaskKind = 'assigned' | 'followUps' | 'named';

/** One section of what waits on a person, as the connector lists it and the site shows it. */
export type WaitingSection =
	| { kind: 'tasklessGoals'; goals: TasklessGoal[] }
	| { kind: 'asks'; askKind: AskKind; waiting: WaitingQuestions }
	| { kind: 'nothingAsked' }
	| { kind: 'saidToYou'; said: SaidToYou[] }
	| { kind: 'documentInput'; inputs: InputWaiting[] }
	| { kind: 'todos'; todos: Todo[] }
	| { kind: OwedTaskKind; owed: OwedTasks; tasks: GlobalTask[] }
	| { kind: 'unnamedAccount' };

/**
 * The sections of one share of what waits on a person, in the one order both the connector and the site
 * keep: goals raised with no task, the asks by kind, what was said to them and not yet seen, input asked on
 * documents, to-dos, then the tasks.
 */
export function waitingSectionsOf(share: WaitingOnMe): WaitingSection[] {
	return [
		...tasklessGoalSections(share.goals),
		...askingSections(share.waiting),
		...saidToYouSections(share.saidToYou),
		...documentInputSections(share.documentInput),
		{ kind: waitingSectionKinds.todos, todos: share.todos },
		...owedTaskSections(share.owed)
	];
}

function tasklessGoalSections(goals: TasklessGoal[]): WaitingSection[] {
	if (goals.length === 0) return [];
	return [{ kind: waitingSectionKinds.tasklessGoals, goals }];
}

function askingSections(waiting: WaitingQuestions): WaitingSection[] {
	const { questions: everyAsk } = waiting;
	if (everyAsk.length === 0) return [{ kind: waitingSectionKinds.nothingAsked }];
	return askKindOrder.flatMap((askKind) => {
		const questions = asksOfKind(waiting, askKind);
		if (questions.length === 0) return [];
		return [{ kind: waitingSectionKinds.asks, askKind, waiting: { ...waiting, questions } }];
	});
}

function saidToYouSections(said: SaidToYou[]): WaitingSection[] {
	if (said.length === 0) return [];
	return [{ kind: waitingSectionKinds.saidToYou, said }];
}

function documentInputSections(inputs: InputWaiting[]): WaitingSection[] {
	if (inputs.length === 0) return [];
	return [{ kind: waitingSectionKinds.documentInput, inputs }];
}

function owedTaskSections(owed: OwedTasks): WaitingSection[] {
	const assigned: WaitingSection = { kind: waitingSectionKinds.assigned, owed, tasks: owed.assigned };
	const { followUps: tasksBack } = owed;
	const followUps: WaitingSection[] = tasksBack.length === 0 ? [] : [{ kind: waitingSectionKinds.followUps, owed, tasks: tasksBack }];
	return [assigned, ...followUps, namedTaskSection(owed)];
}

function namedTaskSection(owed: OwedTasks): WaitingSection {
	if (owed.name === null) return { kind: waitingSectionKinds.unnamedAccount };
	return { kind: waitingSectionKinds.named, owed, tasks: owed.named };
}
