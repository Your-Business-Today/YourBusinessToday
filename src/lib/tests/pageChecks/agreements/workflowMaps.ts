import { leadViewTables } from '../madeUp/madeUpLeadView';
import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpClientId, portalBillingHolding } from '../madeUp/madeUpPortalBilling';
import { quotedCompanyId, quotesKept } from '../madeUp/madeUpQuotes';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { workflowMapTables } from '../madeUp/madeUpWorkflowMap';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/workflow-map`;
const brainOn = { organisation_id: madeUpOrganisationId, module: 'business_brain', is_on: true };
const mapsAreRead = 'A map is drawn from what a Claude filed; its tables are read here and changed by filing the map again.';

export function organisationWith(tables: MadeUpData['tables']): MadeUpData {
	return madeUpTogether(deadlinesHolding({}), { tables: { organisation_modules: [brainOn], ...tables } });
}

export const organisationWorkflowMapAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/workflow-map',
	agreed:
		'Who does what at an organisation as three maps in one row of tabs: Before as we found it, Current as it runs today, worked out and never filed, and AI-first as it will run, with the named workflows and where each stands today, what changes, the products, the people in the loop and the open questions. Under each map, the kind of place it was drawn from: public, told to us and not verified, or their own systems.',
	visits: [
		{
			name: 'with a Before and an AI-first map filed',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => organisationWith(workflowMapTables()),
			mustShow: ['Workflow map', 'Before', 'Current', 'AI-first', 'Workflows', 'Write the quote', 'Raise the invoice', 'Drawn from: Told to us, not verified'],
			mustOffer: ['Before', 'Current', 'AI-first'],
			rowsAreOnlyRead: mapsAreRead
		}
	]
};

export const clientOrganisationId = '57575757-5757-4757-8757-000000000010';

/** A world with the client's own organisation beside the ones it already holds, and that organisation's two maps filed. */
export function withClientMaps(world: MadeUpData, clientId: string): MadeUpData {
	const clientOrganisation = { id: clientOrganisationId, name: 'Elm Row Property Care', client_id: clientId, created_at: '2026-06-01T09:00:00Z' };
	const { tables } = world;
	const organisations = [...(tables.organisations ?? []), clientOrganisation];
	return madeUpTogether(world, { tables: { organisations, ...workflowMapTables(clientOrganisationId) } });
}

const firstSeen = { organisation_id: clientOrganisationId, first_seen_at: '2026-12-03T09:30:00Z', seen_by: null };

export const companyWorkflowMapAgreement: PageAgreement = {
	route: '/[register=salesRegister]/[clientId]/workflow-map',
	agreed: "A company's Workflow map tab on YBT's register: its Before, Current and AI-first maps, its named workflows and what changes between the maps, as its own organisation holds them, and the day its own people first opened the AI-first map.",
	visits: [
		{
			name: 'a client with a Before and an AI-first map',
			address: `/clients/${quotedCompanyId}/workflow-map`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(withClientMaps(quotesKept(), quotedCompanyId), { tables: { ai_first_map_first_views: [firstSeen] } }),
			mustShow: ['Elm Row Property Care', 'Before', 'Current', 'AI-first', 'Workflows', 'Write the quote', 'Drawn from: Told to us, not verified', 'first opened the AI-first map on 3 Dec 2026'],
			mustOffer: ['Before', 'Current', 'AI-first'],
			rowsAreOnlyRead: mapsAreRead
		}
	]
};

export const portalWorkflowMapAgreement: PageAgreement = {
	route: '/portal/workflow-map',
	agreed:
		'A client contact\'s own workflow map: Before, Current and AI-first with the named workflows and what changes, each station of a filed map marked right or not right, and the map confirmed. The Current map is worked out, so it takes no marks. Above the map, their quote once it is sent, with the press that opens their own signing page while it waits on them. Under the map, once they have answered our questions, their savings on software, people and time, the meeting\'s own figures.',
	visits: [
		{
			name: 'a contact with a Before and an AI-first map to check',
			address: '/portal/workflow-map',
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => withClientMaps(portalBillingHolding(), madeUpClientId),
			mustShow: ['Your workflow map', 'Before', 'Current', 'AI-first', 'Workflows', 'Write the quote', 'Drawn from: Told to us, not verified'],
			mustOffer: ['Before', 'Current', 'AI-first', 'Confirm it is right'],
			rowsAreOnlyRead: mapsAreRead
		},
		{
			name: 'a contact whose quote waits on their answer, with their savings',
			address: '/portal/workflow-map',
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(withClientMaps(portalBillingHolding(), madeUpClientId), { tables: leadViewTables(madeUpClientId, clientOrganisationId) }),
			mustShow: ['Your quote', 'Portal set-up and support, version 1', 'Your quote is waiting on your answer.', 'Sent 2 Dec 2026', 'What it gives back', 'Net a year, after the fee'],
			mustOffer: ['Read and answer your quote', 'Confirm it is right'],
			rowsAreOnlyRead: mapsAreRead
		}
	]
};
