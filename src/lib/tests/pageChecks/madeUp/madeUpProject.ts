import { madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

export const madeUpProjectId = '77777777-7777-4777-8777-777777777777';

const madeUpProject = {
	id: madeUpProjectId,
	name: 'Harbour Lane Portal',
	owner_id: madeUpViewer.id,
	organisation_id: madeUpOrganisationId,
	status: 'building',
	created_at: '2026-06-01T09:00:00Z'
};

/** What a task row must say for a project page to tell one from another. */
export type MadeUpTask = { title: string; liveAt: string | null; createdAt: string };

let tasksMadeUp = 0;

/** A development task on the made-up project, done and merged, as the tasks table answers it. */
export function taskRow(task: MadeUpTask): MadeUpRow {
	tasksMadeUp += 1;
	return {
		id: `88888888-8888-4888-8888-${String(tasksMadeUp).padStart(12, '0')}`,
		project_id: madeUpProjectId,
		title: task.title,
		status: 'done',
		kind: 'work',
		department: 'development',
		priority: tasksMadeUp,
		created_at: task.createdAt,
		staged_at: task.liveAt,
		live_at: task.liveAt
	};
}

/** What the project's board asks of the database's functions: its people, none invited yet. */
const boardFunctions = { project_people: [] };

/** What a page of the made-up project reads: the staff member's frame, the project they own and its tasks. */
export function projectHolding(tasks: MadeUpRow[]): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: { projects: [madeUpProject], tasks }, functions: boardFunctions });
}

/** The made-up project with some of its columns answered otherwise, such as how it deploys, holding these tasks. */
export function projectHoldingWith(columns: MadeUpRow, tasks: MadeUpRow[]): MadeUpData {
	const project = { ...madeUpProject, ...columns };
	return madeUpTogether(madeUpStaffMember, { tables: { projects: [project], tasks }, functions: boardFunctions });
}

const referencePortal = { id: '77777777-7777-4777-8777-000000000099', name: 'Quay Street Portal', owner_id: madeUpViewer.id, status: 'maintenance' };
const customerPortalType = { key: 'customer_portal', name: 'Customer portal', reference_project_id: referencePortal.id };

/** The made-up project as a customer portal, following another portal as the reference of its type. */
export function customerPortalHolding(tasks: MadeUpRow[]): MadeUpData {
	const typedProject = { ...madeUpProject, project_type: customerPortalType.key };
	return madeUpTogether(madeUpStaffMember, {
		tables: { projects: [typedProject, referencePortal], project_types: [customerPortalType], tasks },
		functions: boardFunctions
	});
}
