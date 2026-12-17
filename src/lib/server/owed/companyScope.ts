/** The organisation a list is narrowed to; an id of null stands for the projects under no organisation. */
export type ScopedOrganisation = { id: string | null; name: string };

/** One company by its organisation id and name, such as the one a connector address is fixed to. */
export type NamedCompany = { id: string; name: string };

/**
 * Whose work a list shows: the projects it reads over, and the one organisation they belong to, or
 * null when the list runs across every organisation the person works for. The projects on hold or
 * closed that were left out of it, when any were, are named so nothing on them slips back in, and
 * those on hold are named again, since an ask still waiting on someone there stays in the list.
 */
export type CompanyScope = {
	projectIds: string[];
	organisation: ScopedOrganisation | null;
	setAsideProjectIds?: string[];
	onHoldProjectIds?: string[];
};

type OnAProject = { projectId: string | null };

/** Where a to-do belongs: its project, or, on no project, the company it carries itself. */
export type TodoCompanyPlace = OnAProject & { organisationId: string | null };

/** Whether something sits on one of the projects the list reads over. */
export function isOnScopeProjects(record: OnAProject, scope: CompanyScope): boolean {
	return scope.projectIds.includes(record.projectId ?? '');
}

/** The projects whose asks the list reads: its own, and those on hold, where an ask still waits on someone. */
export function projectsAsksAreReadOn(scope: CompanyScope): string[] {
	const { projectIds, onHoldProjectIds = [] } = scope;
	return [...projectIds, ...onHoldProjectIds];
}

/** Whether an ask belongs in the list: one on its projects, or on one of its projects on hold. */
export function isAskOnScopeProjects(record: OnAProject, scope: CompanyScope): boolean {
	return projectsAsksAreReadOn(scope).includes(record.projectId ?? '');
}

/**
 * Whether a to-do is the scope's company's: one on a project when the project is one of the scope's,
 * one on no project when the company it carries is the scope's. One on neither is no company's.
 */
export function isTodoOfScopeCompany(todo: TodoCompanyPlace, scope: CompanyScope): boolean {
	if (todo.projectId !== null) return isOnScopeProjects(todo, scope);
	const { organisation } = scope;
	const companyId = organisation?.id ?? null;
	return companyId !== null && todo.organisationId === companyId;
}

/** A to-do shows in every list no organisation narrows, and in a narrowed one only when it is that company's. */
export function isTodoInScope(todo: TodoCompanyPlace, scope: CompanyScope): boolean {
	if (isSetAside(todo.projectId, scope)) return false;
	if (scope.organisation === null) return true;
	return isTodoOfScopeCompany(todo, scope);
}

/** Whether a project's work belongs in the list: every project's does when no organisation narrows it. */
export function isProjectWithinScope(projectId: string, scope: CompanyScope): boolean {
	if (isSetAside(projectId, scope)) return false;
	if (scope.organisation === null) return true;
	return scope.projectIds.includes(projectId);
}

/** Whether a project is one on hold or closed that the list left out. */
function isSetAside(projectId: string | null, scope: CompanyScope): boolean {
	const setAsideProjectIds = scope.setAsideProjectIds ?? [];
	return projectId !== null && setAsideProjectIds.includes(projectId);
}
