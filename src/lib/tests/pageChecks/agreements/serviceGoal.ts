import { enquiryToInvoiceRow } from '../madeUp/madeUpMapWorkflows';
import { madeUpProjectId, projectHolding } from '../madeUp/madeUpProject';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpAfterVersionId } from '../madeUp/madeUpWorkflowMap';
import { madeUpTogether } from '../standIn/madeUpData';
import { madeUpViewer } from '../standIn/madeUpViewer';
import type { PageAgreement } from './pageAgreement';

const serviceGoalId = '57575757-5757-4757-8757-000000000020';

const serviceGoal = {
	id: serviceGoalId,
	project_id: madeUpProjectId,
	title: 'Quotes are written and sent from the portal',
	measure: 'Met when the office writes a quote in the portal and the customer accepts it there.',
	status: 'open',
	horizon: 'current',
	department: 'development',
	priority: 1,
	is_autocomplete: false,
	created_by: madeUpViewer.id,
	created_at: '2026-12-11T09:00:00Z',
	workflow_map_version_id: madeUpAfterVersionId,
	workflow_key: 'enquiry-to-invoice'
};

const confirmedAfter = {
	version_id: madeUpAfterVersionId,
	confirmed_at: '2026-12-11T08:00:00Z',
	workflow_map_versions: { organisation_id: madeUpOrganisationId, stage: 'after', version_number: 1 }
};

const mapTables = { workflow_map_confirmations: [confirmedAfter], workflow_map_workflows: [enquiryToInvoiceRow(madeUpAfterVersionId)] };

export const serviceGoalAgreement: PageAgreement = {
	route: '/projects/[projectId]/goals/[goalId]',
	agreed: "One goal of a project: its measure, its tasks and its conversation, and for a service raised from a client's confirmed workflow map, the link back to that AI-first version, naming the workflow it delivers.",
	visits: [
		{
			name: 'a service goal raised from a confirmed AI-first map',
			address: `/projects/${madeUpProjectId}/goals/${serviceGoalId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(projectHolding([]), { tables: { goals: [serviceGoal], ...mapTables } }),
			mustShow: ['Quotes are written and sent from the portal', 'Met when the office writes a quote in the portal'],
			mustOffer: ["Raised from the client's confirmed workflow map, AI-first version 1, to deliver its workflow Enquiry to invoice", 'Edit goal', 'Post'],
			rowsAreOnlyRead: 'The facts under the title are read there; the goal is changed with Edit goal.'
		}
	]
};
