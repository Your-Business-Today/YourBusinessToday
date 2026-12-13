import { errorLogOrder, type ErrorReport, type ProjectError } from '$lib/data/projectErrors/projectError';
import type { SupabaseClient } from '@supabase/supabase-js';

export const projectErrorsTable = 'project_errors';

type ProjectErrorRow = {
	id: string;
	project_id: string;
	what_failed: string;
	where_failed: string;
	release: string;
	signed_in_role: string;
	occurrence_count: number;
	first_seen_at: string;
	last_seen_at: string;
	status: ProjectError['status'];
	resolved_at: string | null;
};

function fromProjectErrorRow(row: ProjectErrorRow): ProjectError {
	return {
		id: row.id,
		projectId: row.project_id,
		whatFailed: row.what_failed,
		whereFailed: row.where_failed,
		release: row.release,
		signedInRole: row.signed_in_role,
		occurrenceCount: Number(row.occurrence_count),
		firstSeenAt: row.first_seen_at,
		lastSeenAt: row.last_seen_at,
		status: row.status,
		resolvedAt: row.resolved_at
	};
}

/** A project's error log, the open errors first and each the most recently seen first. */
export async function findProjectErrors(supabase: SupabaseClient, projectId: string): Promise<ProjectError[]> {
	const { data, error } = await supabase.from(projectErrorsTable).select('*').eq('project_id', projectId);
	if (error !== null) throw error;
	return errorLogOrder((data ?? []).map(fromProjectErrorRow));
}

/** Counts a checked report into its project's log: a new line, or one more time on the line of the same error. */
export async function recordProjectError(service: SupabaseClient, projectId: string, report: ErrorReport): Promise<string> {
	const { data, error } = await service.rpc('record_project_error', {
		project: projectId,
		what: report.whatFailed,
		at_where: report.whereFailed,
		seen_at: report.occurredAt,
		release_name: report.release,
		role_name: report.signedInRole
	});
	if (error !== null) throw error;
	return String(data);
}
