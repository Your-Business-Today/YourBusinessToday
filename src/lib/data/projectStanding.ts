import { closedProjectStatus, onHoldProjectStatus, type ProjectStatus } from './projectStatus';

/** Whether a project's work is shown as a matter of course: active, set aside on hold, or closed for good. */
export type ProjectStanding = 'active' | 'on_hold' | 'closed';

export const projectStandings = { active: 'active', onHold: 'on_hold', closed: 'closed' } as const satisfies Record<string, ProjectStanding>;

export const projectStandingOrder: ProjectStanding[] = [projectStandings.active, projectStandings.onHold, projectStandings.closed];

export const projectStandingLabels: Record<ProjectStanding, string> = { active: 'Active', on_hold: 'On hold', closed: 'Closed' };

const standingsSetAside: Partial<Record<ProjectStatus, ProjectStanding>> = {
	[onHoldProjectStatus]: projectStandings.onHold,
	[closedProjectStatus]: projectStandings.closed
};

/** A project on hold or closed stands that way; every other status is active. */
export function standingOf(status: ProjectStatus): ProjectStanding {
	return standingsSetAside[status] ?? projectStandings.active;
}
