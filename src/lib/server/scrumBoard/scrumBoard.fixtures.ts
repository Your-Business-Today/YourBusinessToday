import { lifecycleSteps } from '$lib/data/lifecycleStep';
import type { Department } from '$lib/data/department';
import type { LifecycleMark } from '$lib/server/lifecycle/getLifecycleMarks';
import type { ProjectTask } from '$lib/server/projects/taskRecord';

export const now = new Date('2026-11-11T15:00:00Z');
export const opus = { modelId: 'claude-opus', label: 'Claude Opus', runsOn: '', leastPoints: 1, mostPoints: 13 };

export function taskOf(id: string, title: string, department: Department, fields: Partial<ProjectTask> = {}): ProjectTask {
	return {
		id,
		projectId: 'project',
		parentTaskId: null,
		title,
		department,
		status: 'backlog',
		storyPoints: 3,
		isBuildable: false,
		modelNeeded: null,
		stagedAt: null,
		liveAt: null,
		pullRequestUrl: '',
		...fields
	} as ProjectTask;
}

export function markOf(taskId: string, step: LifecycleMark['latest']['step']): LifecycleMark {
	return { latest: { taskId, step, agent: 'Local model' }, claim: null } as unknown as LifecycleMark;
}

export function consideredAs(taskId: string, outcome: LifecycleMark['latest']['outcome']): LifecycleMark {
	return { latest: { taskId, step: lifecycleSteps.considered, outcome, agent: 'Cloud session' }, claim: null } as unknown as LifecycleMark;
}
