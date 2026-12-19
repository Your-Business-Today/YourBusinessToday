import { badgeOf } from '$lib/data/lifecycleBadge';
import { buildStageOf } from '$lib/data/buildStageOf';
import { departments } from '$lib/data/department';
import { developmentKindOfTask } from '$lib/data/developmentKind';
import { isInternalWork } from '$lib/data/boardSide';
import { leftAsOf } from '$lib/data/lifecycleStep';
import { longTermGoalHorizon } from '$lib/data/goalHorizon';
import { modelNeededFor } from '$lib/data/taskModel';
import { taskHorizons, type HorizonedGoal } from '$lib/data/taskHorizons';
import { taskWaitingFor } from '$lib/data/taskSequence';
import { scrumColumnsOf, workKinds, type ScrumBoard, type ScrumCard, type WorkKind } from '$lib/data/scrumBoard';
import { weeklyVelocityOf } from '$lib/data/weeklyVelocity';
import type { BuildFacts } from '$lib/server/lifecycle/buildFacts';
import type { LifecycleMark } from '$lib/server/lifecycle/getLifecycleMarks';
import type { ProjectTask } from '$lib/server/projects/taskRecord';

export type ScrumBoardSources = BuildFacts & {
	projectTasks: ProjectTask[];
	goals: HorizonedGoal[];
	doneAtByTask: Map<string, string>;
	now: Date;
};

type BoardContext = { sources: ScrumBoardSources; tasksById: Map<string, ProjectTask>; longTermTaskIds: Set<string> };

/**
 * The Development side as a scrum board: every bug, feature and infrastructure task in its build stage, with what
 * holds it back from being built, and the weekly velocity.
 */
export function scrumBoardOf(sources: ScrumBoardSources): ScrumBoard {
	const tasksById = new Map(sources.projectTasks.map((task) => [task.id, task]));
	const context = { sources, tasksById, longTermTaskIds: longTermTaskIdsOf(sources) };
	const developmentTasks = sources.projectTasks.filter((task) => !isInternalWork(task.department));
	const cards = developmentTasks.flatMap((task) => cardsFor(task, context));
	return { columns: scrumColumnsOf(cards), velocity: weeklyVelocityOf(sources.projectTasks, sources.now) };
}

function longTermTaskIdsOf({ projectTasks, goals }: ScrumBoardSources): Set<string> {
	const horizonByTask = taskHorizons(projectTasks, goals);
	const longTermTasks = projectTasks.filter((task) => horizonByTask.get(task.id) === longTermGoalHorizon);
	return new Set(longTermTasks.map((task) => task.id));
}

function cardsFor(task: ProjectTask, { sources, tasksById, longTermTaskIds }: BoardContext): ScrumCard[] {
	const mark = sources.marks.get(task.id);
	const doneAt = sources.doneAtByTask.get(task.id) ?? null;
	const stage = buildStageOf(task, { latestStep: latestStepOf(mark), doneAt, now: sources.now });
	if (stage === null) return [];
	const workKind = workKindOf(task, tasksById);
	const waitedFor = taskWaitingFor(task, sources.projectTasks);
	return [
		{
			id: task.id,
			projectId: task.projectId,
			title: task.title,
			stage,
			workKind,
			storyPoints: task.storyPoints,
			modelLabel: modelLabelFor(task, workKind, sources),
			lifecycle: mark === undefined ? null : badgeOf(mark),
			pullRequestUrl: task.pullRequestUrl,
			waitsForTitle: waitedFor === null ? null : waitedFor.title,
			isLongTerm: longTermTaskIds.has(task.id),
			leftAs: leftAsOf(mark === undefined ? null : mark.latest)
		}
	];
}

function latestStepOf(mark: LifecycleMark | undefined) {
	if (mark === undefined) return null;
	const { latest } = mark;
	return latest.step;
}

function workKindOf(task: ProjectTask, tasksById: Map<string, ProjectTask>): WorkKind {
	if (task.department === departments.infrastructure) return workKinds.infrastructure;
	return developmentKindOfTask(task, tasksById);
}

/** The model a built task needs, by name or by its points; infrastructure is set by hand and needs none. */
function modelLabelFor(task: ProjectTask, workKind: WorkKind, sources: ScrumBoardSources): string | null {
	if (workKind === workKinds.infrastructure) return null;
	const model = modelNeededFor(task, sources.buildModels);
	return model === null ? null : model.label;
}
