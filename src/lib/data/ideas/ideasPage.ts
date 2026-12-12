import { onHoldProjectStatus, type ProjectStatus } from '$lib/data/projectStatus';

export const ideasPath = '/ideas';
export const ideasLabel = 'Ideas';

const projectToMoveParameter = 'move';

/** The Ideas page, opened on moving one project there. */
export function movePathOf(projectId: string): string {
	return `${ideasPath}?${projectToMoveParameter}=${projectId}`;
}

export function projectToMoveOn(url: URL): string | null {
	return url.searchParams.get(projectToMoveParameter);
}

/** Where staff move a project on hold to Ideas from; null for any other project, and for anyone else. */
export function moveToIdeasHrefFor(project: { id: string; status: ProjectStatus }, isStaff: boolean): string | null {
	if (!isStaff || project.status !== onHoldProjectStatus) return null;
	return movePathOf(project.id);
}
