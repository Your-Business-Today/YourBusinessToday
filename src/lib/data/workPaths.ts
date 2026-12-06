const projectsPath = '/projects';

/** Where a project's board opens on the site. */
export function projectPathOf(projectId: string): string {
	return `${projectsPath}/${projectId}`;
}

/** Where a task's page opens on the site. */
export function taskPathOf(projectId: string, taskId: string): string {
	return `${projectPathOf(projectId)}/tasks/${taskId}`;
}

/** Where a goal's page opens on the site. */
export function goalPathOf(projectId: string, goalId: string): string {
	return `${projectPathOf(projectId)}/goals/${goalId}`;
}

/** Where an organisation's home opens on the site. */
export function organisationPathOf(organisationId: string): string {
	return `/organisations/${organisationId}`;
}
