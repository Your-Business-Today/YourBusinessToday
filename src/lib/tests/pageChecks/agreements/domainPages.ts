import { quotedCompanyId, quotesKept } from '../madeUp/madeUpQuotes';
import { madeUpDomainTables } from '../madeUp/madeUpDomain';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { workflowMapTables } from '../madeUp/madeUpWorkflowMap';
import { organisationWith, withClientMaps } from './workflowMaps';
import type { PageAgreement } from './pageAgreement';

export const organisationDomainAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/domain',
	agreed: "An organisation's Domain: the things its business is made of, read beside its workflow map, opening on a word cloud of everything it keeps, and a plain word while no domain page is filed yet.",
	visits: [
		{
			name: 'opening on the word cloud of a filed domain',
			address: `/organisations/${madeUpOrganisationId}/domain`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => organisationWith({ ...workflowMapTables(), ...madeUpDomainTables() }),
			mustShow: ['Cloud', 'Job', 'Site visit', 'Invoice', '4 things across 3 areas.'],
			mustOffer: ['Job', 'Site visit', 'Invoice']
		},
		{
			name: 'with a workflow map filed and no domain page yet',
			address: `/organisations/${madeUpOrganisationId}/domain`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => organisationWith(workflowMapTables()),
			mustShow: ['Domain', 'No domain has been filed for Harbour Lane Consulting yet'],
			mustOffer: []
		}
	]
};

export const companyDomainAgreement: PageAgreement = {
	route: '/[register=salesRegister]/[clientId]/domain',
	agreed: "A company's Domain tab on YBT's register, as its own organisation holds it, and a plain word while no domain page is filed yet.",
	visits: [
		{
			name: 'a client with a workflow map filed and no domain page yet',
			address: `/clients/${quotedCompanyId}/domain`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => withClientMaps(quotesKept(), quotedCompanyId),
			mustShow: ['Elm Row Property Care'],
			mustOffer: ['Workflow map']
		}
	]
};
