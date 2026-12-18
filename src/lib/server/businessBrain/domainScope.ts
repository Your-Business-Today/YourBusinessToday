import type { PostgrestError } from '@supabase/supabase-js';

/** Whose pages a reading or a filing touches: the organisation's own when projectId is null, else one product's. */
export type DomainScope = { organisationId: string; projectId: string | null };

/** The organisation's own pages, those no product holds. */
export const organisationOwnPages: Pick<DomainScope, 'projectId'> = { projectId: null };

/** A PostgREST filter, as column, operator and value, narrowing a reading of pages to a scope's. */
export type ScopeFilter = [column: string, operator: string, value: string | null];

type Answer<Data> = { data: Data; error: PostgrestError | null };

const productColumn = 'project_id';

/** Runs a reading of the scope's pages, the reading applying the filter it is handed. */
export async function readAnswerInScope<Result extends { error: PostgrestError | null }>(
	scope: Pick<DomainScope, 'projectId'>,
	read: (filter: ScopeFilter) => PromiseLike<Result>
): Promise<Result> {
	return answerOf(await read(scopeFilterOf(scope)));
}

/** The data of a reading of the scope's pages, as readAnswerInScope runs it. */
export async function readInScope<Data>(
	scope: Pick<DomainScope, 'projectId'>,
	read: (filter: ScopeFilter) => PromiseLike<Answer<Data>>
): Promise<Data> {
	const answer = await readAnswerInScope(scope, read);
	return answer.data;
}

function scopeFilterOf({ projectId }: Pick<DomainScope, 'projectId'>): ScopeFilter {
	if (projectId === null) return [productColumn, 'is', null];
	return [productColumn, 'eq', projectId];
}

function answerOf<Result extends { error: PostgrestError | null }>(answer: Result): Result {
	if (answer.error) throw answer.error;
	return answer;
}

/** The product column of a new page in the scope: none for the organisation's own, so it files before 0203 runs. */
export function productColumnOf({ projectId }: Pick<DomainScope, 'projectId'>): { project_id?: string } {
	return projectId === null ? {} : { project_id: projectId };
}
