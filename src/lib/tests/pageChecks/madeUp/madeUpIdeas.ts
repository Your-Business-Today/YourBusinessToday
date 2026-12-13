import { madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const projectOnHoldId = '77777777-7777-4777-8777-000000000001';
const projectMovedId = '77777777-7777-4777-8777-000000000002';

const projectOnHold = { id: projectOnHoldId, name: 'Allotment Swap Shop', description: 'Neighbours trade what they grow.', owner_id: madeUpViewer.id, status: 'on_hold' };

const idea = { had_by: madeUpViewer.id, had_by_name: 'Sam Carter', promoted_at: null };

/** Two ideas waiting, ranked: one had as an idea, and one that was a project and still holds it. */
export const madeUpIdeaRows: MadeUpRow[] = [
	{
		...idea,
		id: '99999999-9999-4999-8999-000000000001',
		summary: 'A racing game for bait boats',
		details: 'Two players race bait boats round a lake, dropping feed on the marks as they go.',
		category: 'game',
		project_id: null,
		priority: 1,
		created_at: '2026-12-10T09:00:00Z'
	},
	{
		...idea,
		id: '99999999-9999-4999-8999-000000000002',
		summary: 'Dog Walking Rota',
		details: 'Neighbours share the walks.',
		category: 'service',
		project_id: projectMovedId,
		priority: 2,
		created_at: '2026-12-08T09:00:00Z'
	}
];

/** What the Ideas page reads: the staff member's frame, the ideas waiting and a project on hold that could move there. */
export function ideasHolding(ideas: MadeUpRow[]): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: { ideas, projects: [projectOnHold] } });
}
