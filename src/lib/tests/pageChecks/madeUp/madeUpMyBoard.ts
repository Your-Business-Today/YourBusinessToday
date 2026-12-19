import { madeUpColleagueId, madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const project = { owner_id: madeUpViewer.id, organisation_id: madeUpOrganisationId, repository_url: '', created_at: '2026-06-01T09:00:00Z' };

const portal = { ...project, id: '77777777-7777-4777-8777-000000000031', name: 'Harbour Lane Portal', status: 'building', priority: 1 };
const swapShop = { ...project, id: '77777777-7777-4777-8777-000000000032', name: 'Allotment Swap Shop', status: 'closed', priority: 2 };
const dogRota = { ...project, id: '77777777-7777-4777-8777-000000000033', name: 'Dog Walking Rota', status: 'on_hold', priority: 3 };
const ferry = { ...project, owner_id: madeUpColleagueId, id: '77777777-7777-4777-8777-000000000034', name: 'Quayside Ferry Bookings', status: 'scoping', priority: 1 };

const openTask = { kind: 'work', department: 'development', status: 'backlog', created_at: '2026-11-01T09:00:00Z', staged_at: null, resolved_at: null };

/** An open bug on the portal, a task left open on the shop after it closed, and one on the ferry that has not moved in weeks. */
const madeUpBoardTasks: MadeUpRow[] = [
	{ ...openTask, id: '88888888-8888-4888-8888-000000000031', project_id: portal.id, title: 'FIX: the yard map does not load', priority: 1 },
	{ ...openTask, id: '88888888-8888-4888-8888-000000000032', project_id: swapShop.id, title: 'Add a swap history', priority: 1 },
	{ ...openTask, id: '88888888-8888-4888-8888-000000000034', project_id: ferry.id, title: 'Take a booking deposit', priority: 1 }
];

const golfIdea = {
	id: '99999999-9999-4999-8999-000000000031',
	summary: 'A golf game, tee to flag',
	details: 'Play a hole from the tee to the flag.',
	category: 'game',
	had_by: madeUpViewer.id,
	had_by_name: 'Sam Carter',
	project_id: null,
	promoted_at: null,
	created_at: '2026-12-10T09:00:00Z'
};

const ferryMembership = { project_id: ferry.id, account_id: madeUpViewer.id, priority: 1 };

/** The board of a person who owns three projects, is on a colleague's fourth, and had one idea that was never a project. */
export function myBoardHolding(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, {
		tables: { projects: [portal, swapShop, dogRota, ferry], project_members: [ferryMembership], tasks: madeUpBoardTasks, goals: [], ideas: [golfIdea] },
		functions: { project_people: [], conversation_turns_on_tasks: [] }
	});
}

/** The board of a person on no project and with no idea. */
export function emptyBoardHolding(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: { projects: [], tasks: [], ideas: [] }, functions: { project_people: [] } });
}
