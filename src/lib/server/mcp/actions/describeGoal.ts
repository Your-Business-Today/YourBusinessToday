import { goalAutocompleteClause } from './autocompleteTelling';
import { goalHorizonLabels, goalHorizonOrder, goalsOnHorizon, type GoalHorizon } from '$lib/data/goalHorizon';
import { goalStatusLabels } from '$lib/data/goalStatus';
import { taskKindLabels, taskStatusLabelFor } from '$lib/data/taskKind';
import { departmentTag } from '$lib/data/department';
import { priorityMarkTag } from '$lib/data/priorityMark';
import { lifecycleLines, lifecycleMarkSuffix } from './describeLifecycle';
import { threadLines } from './describeMessages';
import type { Account } from '$lib/server/accounts/accountRecord';
import type { ConversationMessage } from '$lib/server/conversations/messageRecord';
import type { Goal } from '$lib/server/goals/goalRecord';
import type { LifecycleMark } from '$lib/server/lifecycle/getLifecycleMarks';
import type { LifecycleStep } from '$lib/server/lifecycle/lifecycleStepRecord';
import type { ProjectTask } from '$lib/server/projects/taskRecord';

export const noSuchGoal = 'No goal you can reach has that id. Call find_goals on the project first.';

export function goalLine(goal: Goal, isStaff: boolean): string {
	const measure = goal.measure === '' ? 'no measure written yet' : `measured by: ${goal.measure}`;
	const horizon = goalHorizonLabels[goal.horizon].toLowerCase();
	const place = `priority ${goal.priority} among the ${horizon} goals, id: ${goal.id}`;
	const autocomplete = goalAutocompleteClause(goal.isAutocomplete, isStaff);
	const service = serviceOrigin(goal);
	return `${goal.title} — ${goalStatusLabels[goal.status]}, ${horizon} goal${service}${autocomplete}, ${measure} (${place})`;
}

function serviceOrigin(goal: Goal): string {
	if (goal.workflowMapVersionId === null) return '';
	const delivers = goal.workflowKey === null ? '' : ` delivering its workflow \`${goal.workflowKey}\``;
	return `, a service from the client's confirmed workflow map${delivers}`;
}

/** "Current goals, in priority order:" and the lines under it, then the long term ones. */
export function goalSectionLines(goals: Goal[], isStaff: boolean): string[] {
	return goalHorizonOrder.flatMap((horizon) => [
		`${goalHorizonLabels[horizon]} goals, in priority order:`,
		...goalLinesOn(goals, horizon, isStaff),
		''
	]);
}

function goalLinesOn(goals: Goal[], horizon: GoalHorizon, isStaff: boolean): string[] {
	const goalsOnIt = goalsOnHorizon(goals, horizon);
	if (goalsOnIt.length === 0) return ['None yet.'];
	return goalsOnIt.map((goal) => goalLine(goal, isStaff));
}

export type GoalReading = {
	goal: Goal;
	tasks: ProjectTask[];
	lifecycle: GoalLifecycle;
	messages: ConversationMessage[];
	accounts: Account[];
	isStaff: boolean;
};

export type GoalLifecycle = { steps: LifecycleStep[]; marksByTask: Map<string, LifecycleMark> };

export function describeGoal(reading: GoalReading): string {
	const { goal, tasks, lifecycle, messages, accounts, isStaff } = reading;
	return [
		goalLine(goal, isStaff),
		...lifecycleLines(lifecycle.steps),
		'',
		...taskLines(tasks, lifecycle.marksByTask),
		'',
		...threadLines(messages, accounts)
	].join('\n');
}

function taskLines(tasks: ProjectTask[], marksByTask: Map<string, LifecycleMark>): string[] {
	if (tasks.length === 0) return ['Tasks under this goal: none yet.'];
	return ['Tasks under this goal:', ...tasks.map((task) => taskLine(task, marksByTask.get(task.id)))];
}

export function taskLine(task: ProjectTask, mark?: LifecycleMark): string {
	const kind = taskKindLabels[task.kind];
	const status = taskStatusLabelFor(task.kind, task.status);
	const place = `priority ${task.priority}, id: ${task.id}`;
	return `- ${task.title}${departmentTag(task.department)}${priorityMarkTag(task.isPriority)} — ${kind} task, ${status}${lifecycleMarkSuffix(mark)} (${place})`;
}
