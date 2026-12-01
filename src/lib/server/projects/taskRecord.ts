import { parseTaskBuildFields, type TaskBuildFields } from './taskBuildFields';
import { parseStoryPoints } from '$lib/data/storyPoints';
import { parseTaskKind, type TaskKind } from '$lib/data/taskKind';
import { parseTaskStatus, type TaskStatus } from '$lib/data/taskStatus';
import { readStoredDepartment, type Department } from '$lib/data/department';
import { parseDesignReview, type DesignReview } from '$lib/data/designReview';

export type ProjectTask = TaskBuildFields & {
	id: string;
	projectId: string;
	parentTaskId: string | null;
	waitsForTaskId: string | null;
	goalId: string | null;
	kind: TaskKind;
	department: Department;
	title: string;
	details: string;
	status: TaskStatus;
	priority: number;
	globalPriority: number | null;
	isPriority: boolean;
	storyPoints: number;
	completionPercent: number;
	isUserStory: boolean;
	storyRole: string;
	storyWant: string;
	storyBenefit: string;
	dueDate: string | null;
	resolution: string;
	resolvedAt: string | null;
	createdBy: string;
	requestedBy: string;
	createdAt: string;
	designReview?: DesignReview | null;
	causeClassId?: string | null;
};

export function parseTaskRecord(row: Record<string, unknown>): ProjectTask {
	return {
		id: row.id as string,
		projectId: row.project_id as string,
		parentTaskId: (row.parent_task_id as string) ?? null,
		waitsForTaskId: (row.waits_for_task_id as string) ?? null,
		goalId: (row.goal_id as string) ?? null,
		kind: parseTaskKind(row.kind),
		department: readStoredDepartment(row.department),
		title: row.title as string,
		details: row.details as string,
		status: parseTaskStatus(row.status),
		priority: row.priority as number,
		globalPriority: (row.global_priority as number) ?? null,
		isPriority: row.is_priority === true,
		storyPoints: parseStoryPoints(row.story_points),
		completionPercent: row.completion_percent as number,
		...parseTaskStory(row),
		dueDate: (row.due_date as string) ?? null,
		...parseTaskBuildFields(row),
		resolution: (row.resolution as string) ?? '',
		resolvedAt: (row.resolved_at as string) ?? null,
		createdBy: row.created_by as string,
		requestedBy: (row.requested_by as string) ?? (row.created_by as string),
		createdAt: row.created_at as string,
		designReview: parseDesignReview(row),
		causeClassId: (row.cause_class_id as string) ?? null
	};
}

function parseTaskStory(row: Record<string, unknown>) {
	return {
		isUserStory: row.is_user_story as boolean,
		storyRole: row.story_role as string,
		storyWant: row.story_want as string,
		storyBenefit: row.story_benefit as string
	};
}
