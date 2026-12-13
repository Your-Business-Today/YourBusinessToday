import { madeUpColleagueId, madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const project = { owner_id: madeUpViewer.id, organisation_id: madeUpOrganisationId, organisations: { name: 'Harbour Lane Consulting' }, repository_url: '', created_at: '2026-06-01T09:00:00Z' };

/** Three projects the viewer owns: one being built, one on hold, and one on hold that was moved to Ideas. */
export const madeUpListedProjects: MadeUpRow[] = [
	{ ...project, id: '77777777-7777-4777-8777-000000000011', name: 'Harbour Lane Portal', description: 'The back office for the yard.', status: 'building', priority: 1 },
	{ ...project, id: '77777777-7777-4777-8777-000000000012', name: 'Allotment Swap Shop', description: 'Neighbours trade what they grow.', status: 'on_hold', priority: 2 },
	{ ...project, id: '77777777-7777-4777-8777-000000000013', name: 'Dog Walking Rota', description: 'Neighbours share the walks.', status: 'on_hold', priority: 3 }
];

const [, , projectMovedToIdeas] = madeUpListedProjects;

const ideaHoldingProject = { id: '99999999-9999-4999-8999-000000000011', project_id: projectMovedToIdeas.id, promoted_at: null };

/** What the Projects page reads: the staff member's frame, the projects they own, and the idea one of them waits as. */
export function projectsListHolding(projects: MadeUpRow[]): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: { projects, ideas: [ideaHoldingProject] }, functions: { team_projects: [], assigned_current_task_counts: [], owned_project_tallies: [] } });
}

const colleagueProfile = { id: madeUpColleagueId, is_admin: false, is_staff: true, is_restricted: false, display_name: 'Priya Nair', email: 'priya.nair@example.test' };

/** A project a colleague owns that the viewer, an administrator, is not on. */
export const madeUpProjectViewerIsNotOn: MadeUpRow = {
	...project,
	owner_id: madeUpColleagueId,
	id: '77777777-7777-4777-8777-000000000021',
	name: 'Quayside Ferry Bookings',
	description: 'Passengers book the crossing.',
	status: 'scoping',
	priority: 1
};

/** The Projects page for an administrator, with their own projects and one a colleague owns that they are not on. */
export function projectsListWithOneNotOn(): MadeUpData {
	const profiles = [...(madeUpStaffMember.tables.profiles ?? []), colleagueProfile];
	return madeUpTogether(projectsListHolding([...madeUpListedProjects, madeUpProjectViewerIsNotOn]), { tables: { profiles } });
}
