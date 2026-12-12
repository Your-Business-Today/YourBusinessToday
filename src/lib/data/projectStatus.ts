export type ProjectStatus =
	| 'scoping'
	| 'building'
	| 'testing'
	| 'maintenance'
	| 'complete'
	| 'closed'
	| 'on_hold';

export const projectStatusLabels: Record<ProjectStatus, string> = {
	scoping: 'Scoping',
	building: 'Building',
	testing: 'Testing',
	maintenance: 'Maintenance',
	complete: 'Complete',
	closed: 'Closed',
	on_hold: 'On hold'
};

export const projectStatusOrder: ProjectStatus[] = [
	'scoping',
	'building',
	'testing',
	'maintenance',
	'complete',
	'closed',
	'on_hold'
];

export const onHoldProjectStatus: ProjectStatus = 'on_hold';

/** A project whose system has been shut down and whose service has ended: kept on record, never worked or deployed. */
export const closedProjectStatus: ProjectStatus = 'closed';

/** The statuses whose open tasks no AI builds: put on hold for now, or closed for good. */
export const unworkedProjectStatuses: readonly ProjectStatus[] = [onHoldProjectStatus, closedProjectStatus];

export function isProjectClosed(project: { status: ProjectStatus }): boolean {
	return project.status === closedProjectStatus;
}

export const statusForNewProject: ProjectStatus = 'scoping';

export function parseProjectStatus(value: unknown): ProjectStatus {
	const knownStatus = projectStatusOrder.find((status) => status === value);
	return knownStatus ?? statusForNewProject;
}

export function isProjectStatus(value: unknown): value is ProjectStatus {
	return projectStatusOrder.some((status) => status === value);
}
