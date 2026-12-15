import { parseGoalAutocomplete } from '$lib/data/autocomplete';
import { parseGoalHorizon, type GoalHorizon } from '$lib/data/goalHorizon';
import { parseGoalStatus, type GoalStatus } from '$lib/data/goalStatus';
import { readStoredDepartment, type Department } from '$lib/data/department';

export type Goal = {
	id: string;
	projectId: string;
	title: string;
	measure: string;
	status: GoalStatus;
	horizon: GoalHorizon;
	department: Department;
	priority: number;
	isAutocomplete: boolean;
	createdBy: string | null;
	createdAt: string;
	workflowMapVersionId: string | null;
	workflowKey: string | null;
};

export function parseGoalRecord(row: Record<string, unknown>): Goal {
	return {
		id: row.id as string,
		projectId: row.project_id as string,
		title: row.title as string,
		measure: row.measure as string,
		status: parseGoalStatus(row.status),
		horizon: parseGoalHorizon(row.horizon),
		department: readStoredDepartment(row.department),
		priority: row.priority as number,
		isAutocomplete: parseGoalAutocomplete(row.is_autocomplete),
		createdBy: (row.created_by as string) ?? null,
		createdAt: row.created_at as string,
		workflowMapVersionId: (row.workflow_map_version_id as string) ?? null,
		workflowKey: (row.workflow_key as string) ?? null
	};
}
