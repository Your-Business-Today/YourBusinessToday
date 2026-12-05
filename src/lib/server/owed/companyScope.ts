/** The organisation a list is narrowed to; an id of null stands for the projects under no organisation. */
export type ScopedOrganisation = { id: string | null; name: string };

/**
 * Whose work a list shows: the projects it reads over, and the one organisation they belong to, or
 * null when the list runs across every organisation the person works for.
 */
export type CompanyScope = { projectIds: string[]; organisation: ScopedOrganisation | null };

type OnAProject = { projectId: string | null };

/** Whether something sits on one of the projects the list reads over. */
export function isOnScopeProjects(record: OnAProject, scope: CompanyScope): boolean {
	return scope.projectIds.includes(record.projectId ?? '');
}

/** A to-do follows its project's organisation; one on no project shows only when no organisation narrows the list. */
export function isTodoInScope(todo: OnAProject, scope: CompanyScope): boolean {
	if (scope.organisation === null) return true;
	return isOnScopeProjects(todo, scope);
}

/** Whether a project's work belongs in the list: every project's does when no organisation narrows it. */
export function isProjectWithinScope(projectId: string, scope: CompanyScope): boolean {
	if (scope.organisation === null) return true;
	return scope.projectIds.includes(projectId);
}
