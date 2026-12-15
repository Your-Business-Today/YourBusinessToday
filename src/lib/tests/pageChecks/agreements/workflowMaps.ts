import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpClientId, portalBillingHolding } from '../madeUp/madeUpPortalBilling';
import { madeUpProjectId, projectHolding } from '../madeUp/madeUpProject';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { quotedCompanyId, quotesKept } from '../madeUp/madeUpQuotes';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpAfterVersionId, workflowMapTables } from '../madeUp/madeUpWorkflowMap';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/workflow-map`;
const brainOn = { organisation_id: madeUpOrganisationId, module: 'business_brain', is_on: true };
const mapsAreRead = 'A map is drawn from what a Claude filed; its tables are read here and changed by filing the map again.';

function organisationWith(tables: MadeUpData['tables']): MadeUpData {
	return madeUpTogether(deadlinesHolding({}), { tables: { organisation_modules: [brainOn], ...tables } });
}

export const organisationWorkflowMapAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/workflow-map',
	agreed:
		'Who does what at an organisation as three maps in one row of tabs: Before as we found it, Current as it runs today, worked out and never filed, and AI-first as it will run, with what changes, the products, the people in the loop and the open questions.',
	visits: [
		{
			name: 'with a Before and an AI-first map filed',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => organisationWith(workflowMapTables()),
			mustShow: ['Workflow map', 'Before', 'Current', 'AI-first', 'What changes', 'Write the quote', 'Raise the invoice'],
			mustOffer: ['Before', 'Current', 'AI-first'],
			rowsAreOnlyRead: mapsAreRead
		}
	]
};

const clientOrganisationId = '57575757-5757-4757-8757-000000000010';

/** A world with the client's own organisation beside the ones it already holds, and that organisation's two maps filed. */
function withClientMaps(world: MadeUpData, clientId: string): MadeUpData {
	const clientOrganisation = { id: clientOrganisationId, name: 'Elm Row Property Care', client_id: clientId, created_at: '2026-06-01T09:00:00Z' };
	const organisations = [...(world.tables.organisations ?? []), clientOrganisation];
	return madeUpTogether(world, { tables: { organisations, ...workflowMapTables(clientOrganisationId) } });
}

export const companyWorkflowMapAgreement: PageAgreement = {
	route: '/[register=salesRegister]/[clientId]/workflow-map',
	agreed: "A company's Workflow map tab on YBT's register: its Before, Current and AI-first maps and what changes between them, as its own organisation holds them.",
	visits: [
		{
			name: 'a client with a Before and an AI-first map',
			address: `/clients/${quotedCompanyId}/workflow-map`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => withClientMaps(quotesKept(), quotedCompanyId),
			mustShow: ['Elm Row Property Care', 'Before', 'Current', 'AI-first', 'What changes', 'Write the quote'],
			mustOffer: ['Before', 'Current', 'AI-first'],
			rowsAreOnlyRead: mapsAreRead
		}
	]
};

export const portalWorkflowMapAgreement: PageAgreement = {
	route: '/portal/workflow-map',
	agreed:
		'A client contact\'s own workflow map: Before, Current and AI-first with what changes, each station of a filed map marked right or not right, and the map confirmed. The Current map is worked out, so it takes no marks.',
	visits: [
		{
			name: 'a contact with a Before and an AI-first map to check',
			address: '/portal/workflow-map',
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => withClientMaps(portalBillingHolding(), madeUpClientId),
			mustShow: ['Your workflow map', 'Before', 'Current', 'AI-first', 'What changes', 'Write the quote'],
			mustOffer: ['Before', 'Current', 'AI-first', 'Confirm it is right'],
			rowsAreOnlyRead: mapsAreRead
		}
	]
};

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
	workflow_map_version_id: madeUpAfterVersionId
};

const confirmedAfter = {
	version_id: madeUpAfterVersionId,
	confirmed_at: '2026-12-11T08:00:00Z',
	workflow_map_versions: { organisation_id: madeUpOrganisationId, stage: 'after', version_number: 1 }
};

export const serviceGoalAgreement: PageAgreement = {
	route: '/projects/[projectId]/goals/[goalId]',
	agreed: "One goal of a project: its measure, its tasks and its conversation, and for a service raised from a client's confirmed workflow map, the link back to that AI-first version.",
	visits: [
		{
			name: 'a service goal raised from a confirmed AI-first map',
			address: `/projects/${madeUpProjectId}/goals/${serviceGoalId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(projectHolding([]), { tables: { goals: [serviceGoal], workflow_map_confirmations: [confirmedAfter] } }),
			mustShow: ['Quotes are written and sent from the portal', 'Met when the office writes a quote in the portal'],
			mustOffer: ["Raised from the client's confirmed workflow map, AI-first version 1", 'Edit goal', 'Post'],
			rowsAreOnlyRead: 'The facts under the title are read there; the goal is changed with Edit goal.'
		}
	]
};

export const workflowMapAgreements: PageAgreement[] = [
	organisationWorkflowMapAgreement,
	companyWorkflowMapAgreement,
	portalWorkflowMapAgreement,
	serviceGoalAgreement
];
