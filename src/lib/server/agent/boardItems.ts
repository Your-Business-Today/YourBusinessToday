import { agendaKey, agendaKinds, subjectKinds, type AgendaItem } from './agendaItem';
import { currentGoalHorizon, longTermGoalHorizon } from '$lib/data/goalHorizon';
import { doneTaskStatus } from '$lib/data/taskStatus';
import { openGoalStatus } from '$lib/data/goalStatus';
import type { AgendaBoard, BoardGoal, BoardTask } from './agendaBoard';

const makeCurrentAsk =
	'Every current goal on the active projects is complete. Make this long term goal current to start on it, or leave it long term.';

/** Once no active project has an open current goal left, each open long term goal on them, to be made current first. */
export function longTermGoalItems(board: AgendaBoard): AgendaItem[] {
	const openGoals = [...board.goalsById.values()].filter((goal) => goal.status === openGoalStatus);
	const isAnyCurrentGoalOpen = openGoals.some((goal) => goal.horizon === currentGoalHorizon);
	if (isAnyCurrentGoalOpen) return [];
	const longTermGoals = openGoals.filter((goal) => goal.horizon === longTermGoalHorizon);
	return longTermGoals.map((goal) => goalItem(goal, board.projectNamesById));
}

/** Whether the task follows another that is not done yet. */
export function isWaitingForAnotherTask(task: BoardTask, board: AgendaBoard): boolean {
	if (task.waitsForTaskId === null) return false;
	const awaited = board.tasksById.get(task.waitsForTaskId);
	return awaited !== undefined && awaited.status !== doneTaskStatus;
}

function goalItem(goal: BoardGoal, projectNames: Map<string, string>): AgendaItem {
	return {
		key: agendaKey(agendaKinds.goal, goal.id),
		kind: agendaKinds.goal,
		isBug: false,
		projectId: goal.projectId,
		projectName: projectNames.get(goal.projectId) ?? null,
		subjectKind: subjectKinds.goal,
		subjectId: goal.id,
		subjectTitle: goal.title,
		ask: makeCurrentAsk,
		askedById: null,
		since: null,
		goal,
		taskPriority: null,
		storyPoints: null
	};
}
