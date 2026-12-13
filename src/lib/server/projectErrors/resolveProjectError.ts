import { projectErrorStatuses } from '$lib/data/projectErrors/projectErrorRules';
import { validateRecordId } from '$lib/data/isUuid';
import { projectErrorsTable } from './keptProjectErrors';
import type { SupabaseClient } from '@supabase/supabase-js';

export const resolveWords = {
	resolved: 'The error is resolved, and its notice is cleared for everyone on the project. If it happens again it opens again and tells them.',
	unknownError: 'No error on this project has that id. list_project_errors gives each error with its errorId.',
	alreadyResolved: 'That error is already resolved.'
} as const;

/** What resolving an error came to: done, or refused with the reason in words. */
export type Resolution = { isResolved: boolean; message: string };

const refused = (message: string): Resolution => ({ isResolved: false, message });

/**
 * Marks one of a project's open errors resolved, which clears its notice for everyone (0391). Written by the
 * service role once the caller is known to be on the project.
 */
export async function resolveProjectError(service: SupabaseClient, projectId: string, errorId: string, resolvedBy: string): Promise<Resolution> {
	const idRefusal = validateRecordId('errorId', errorId);
	if (idRefusal !== null) return refused(idRefusal);
	const { data, error } = await service.from(projectErrorsTable).select('status').eq('id', errorId).eq('project_id', projectId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return refused(resolveWords.unknownError);
	if (data.status === projectErrorStatuses.resolved) return refused(resolveWords.alreadyResolved);
	const resolution = { status: projectErrorStatuses.resolved, resolved_at: new Date().toISOString(), resolved_by: resolvedBy };
	const { error: updateFailure } = await service.from(projectErrorsTable).update(resolution).eq('id', errorId).eq('project_id', projectId);
	if (updateFailure !== null) throw updateFailure;
	return { isResolved: true, message: resolveWords.resolved };
}
