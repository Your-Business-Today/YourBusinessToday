import { businessBrainHolding, businessBrainTablesOf } from '../madeUp/madeUpBusinessBrain';
import { clientOrganisationId, organisationWith } from './workflowMaps';
import { madeUpDomainTables } from '../madeUp/madeUpDomain';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import { quotedCompanyId, quotesKept } from '../madeUp/madeUpQuotes';
import type { PageAgreement } from './pageAgreement';

const whatTheCheckFinds = ['3 candidates open.', 'Thin page', 'Told and never verified', 'How a quote is written', 'How an invoice is raised'];

const keptDomainPage = { body: 'Filed from the domain run.', updated_at: '2026-12-01T09:00:00Z', owner_role: null, last_checked_on: null, retired_at: null, folded_into_page_id: null };

function organisationWithFiledDomain(): MadeUpData {
	const tables = madeUpDomainTables();
	const business_brain_pages = (tables.business_brain_pages ?? []).map((page) => ({ ...page, ...keptDomainPage }));
	return organisationWith({ ...tables, business_brain_pages });
}

function clientWithBrain(): MadeUpData {
	const world = quotesKept();
	const clientOrganisation = { id: clientOrganisationId, name: 'Elm Row Property Care', client_id: quotedCompanyId, created_at: '2026-06-01T09:00:00Z' };
	const { tables } = world;
	const organisations = [...(tables.organisations ?? []), clientOrganisation];
	return madeUpTogether(world, { tables: { organisations, ...businessBrainTablesOf(clientOrganisationId) } });
}

export const organisationBrainAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/business-brain',
	agreed:
		'Your Business Brain for an organisation: opening on a word cloud of everything its domain keeps, its pages, its kept files, and a Check tab counting what the brain check finds open across every page, each candidate with the pages it names and a press to keep it as it is with a reason.',
	visits: [
		{
			name: 'opening on the word cloud of a filed domain',
			address: `/organisations/${madeUpOrganisationId}/business-brain`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: organisationWithFiledDomain,
			mustShow: ['Your Business Brain', 'Job', 'Site visit', 'Invoice', '4 things across 3 areas.'],
			mustOffer: ['Job', 'Site visit', 'Invoice']
		},
		{
			name: 'the Check tab with two thin pages and one told and never verified',
			address: `/organisations/${madeUpOrganisationId}/business-brain?tab=check`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: businessBrainHolding,
			mustShow: ['Your Business Brain', 'Check', ...whatTheCheckFinds],
			mustOffer: ['Keep as it is']
		}
	]
};

export const companyBrainAgreement: PageAgreement = {
	route: '/[register=salesRegister]/[clientId]/brain',
	agreed: "A company's Business Brain tab on YBT's register: a word cloud of its domain, its pages, files and Check tab, as its own organisation holds them.",
	visits: [
		{
			name: 'a client whose brain check finds two thin pages and one told and never verified',
			address: `/clients/${quotedCompanyId}/brain?tab=check`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: clientWithBrain,
			mustShow: ['Elm Row Property Care', ...whatTheCheckFinds],
			mustOffer: ['Keep as it is']
		}
	]
};
