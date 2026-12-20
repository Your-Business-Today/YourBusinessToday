import { accountNameLookup } from '$lib/data/accountNames';
import { goalAutocomplete, isTaskAutocomplete } from '$lib/data/autocomplete';
import { readTurn, type TurnReading } from '$lib/data/turnLabels';
import type { ConversationTurn } from '$lib/data/conversationTurn';
import type { LifecycleBadge } from '$lib/data/lifecycleBadge';
import { modelNeededFor } from '$lib/data/taskModel';
import type { BuildModel } from '$lib/data/buildModels';
import type { SequenceStanding } from '$lib/data/taskSequenceStanding';
import type { Goal } from '$lib/server/goals/goalRecord';
import type { ProjectPerson } from '$lib/server/members/projectPersonRecord';
import type { TaskTreeNode } from '$lib/server/projects/buildTaskTree';

export type TaskTurn = TurnReading & { since: string };

export type TaskAssignee = { id: string; name: string; isViewer: boolean };

export type TaskRowHandlers = {
	onAddSubtask: (parentTask: TaskTreeNode) => void;
	onChangeStatus: (task: TaskTreeNode) => void;
	onChangeGoal: (task: TaskTreeNode) => void;
	onSetPriority: (task: TaskTreeNode) => void;
	onChangeStoryPoints: (task: TaskTreeNode) => void;
	onChangeAutocomplete: (task: TaskTreeNode) => void;
};

export type TaskRowActions = TaskRowHandlers & {
	assigneesFor: (taskId: string) => TaskAssignee[];
	goalTitleFor: (goalId: string | null) => string | null;
	isAutocomplete: (task: TaskTreeNode) => boolean;
	turnFor: (taskId: string) => TaskTurn | null;
	standingFor: (taskId: string) => SequenceStanding | null;
	lifecycleFor: (taskId: string) => LifecycleBadge | null;
	buildModelFor: (task: TaskTreeNode) => BuildModel | null;
	canSeeAutocomplete: boolean;
};

export type TaskRowSources = {
	goals: Goal[];
	people: ProjectPerson[];
	assigneeIdsByTask: Record<string, string[]>;
	nextActionIdsByTask: Record<string, string[]>;
	turnsByTask: Record<string, ConversationTurn>;
	sequenceByTask: Record<string, SequenceStanding>;
	lifecycleByTask: Record<string, LifecycleBadge>;
	buildModels: BuildModel[];
	viewerId: string;
	canSeeAutocomplete: boolean;
};

export function createTaskRowActions(
	sources: TaskRowSources,
	handlers: TaskRowHandlers
): TaskRowActions {
	const nameOf = accountNameLookup(sources.people);
	return {
		...handlers,
		canSeeAutocomplete: sources.canSeeAutocomplete,
		goalTitleFor: (goalId) => sources.goals.find((goal) => goal.id === goalId)?.title ?? null,
		isAutocomplete: (task) => isTaskAutocomplete(task.autocompleteSetting, goalAutocomplete(sources.goals, task.goalId)),
		assigneesFor: (taskId) => {
			const assigneeIds = sources.assigneeIdsByTask[taskId] ?? [];
			return sources.people
				.filter((person) => assigneeIds.includes(person.id))
				.map((person) => ({
					id: person.id,
					name: person.name,
					isViewer: person.id === sources.viewerId
				}));
		},
		turnFor: (taskId) => {
			const turn = sources.turnsByTask[taskId];
			if (turn === undefined || turn.awaiting === null) return null;
			return { ...readTurn(turn, nameOf, sources.viewerId), since: turn.since };
		},
		standingFor: (taskId) => sources.sequenceByTask[taskId] ?? null,
		lifecycleFor: (taskId) => sources.lifecycleByTask[taskId] ?? null,
		buildModelFor: (task) => (task.isBuildable ? modelNeededFor(task, sources.buildModels) : null)
	};
}
