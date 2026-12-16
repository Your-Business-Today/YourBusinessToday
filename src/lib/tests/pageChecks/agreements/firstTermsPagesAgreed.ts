import { currentFirstTermsVersion } from '$lib/data/leadFirstTerms/firstTermsVersion';
import { companyRow, madeUpClients, madeUpLeads } from '../madeUp/madeUpCompanies';
import { quotesKept, unquotedCompanyId } from '../madeUp/madeUpQuotes';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';
import { leadNoVisits } from './leadNoVisits';
import type { PageAgreement } from './pageAgreement';

const [alderAndFinch] = madeUpLeads;
const [elmRow] = madeUpClients;
const leadUnderElmRow: MadeUpRow = { ...companyRow(alderAndFinch), parent_client_id: elmRow.id };

const linkToken = '74747474-7474-4474-8474-000000000001';
const termsAddress = `/first-terms/${linkToken}`;
const versionShown = `Version ${currentFirstTermsVersion}`;
const termsAreRead = 'The page shows the terms to read and one form to accept them, not a list of records.';

const waitingLink: MadeUpRow = {
	id: '74747474-7474-4474-8474-000000000002',
	client_id: unquotedCompanyId,
	terms_version: currentFirstTermsVersion,
	token: linkToken,
	made_at: '2026-12-15T10:00:00Z',
	accepted_name: null,
	accepted_role: null,
	accepted_at: null
};

const acceptedLink: MadeUpRow = { ...waitingLink, accepted_name: 'Morgan Alder', accepted_role: 'Director', accepted_at: '2026-12-15T11:30:00Z' };

function leadWithLinks(links: MadeUpRow[]): MadeUpData {
	return madeUpTogether(quotesKept(), { tables: { lead_first_terms_links: links } });
}

function groupedLeadWithLinks(links: MadeUpRow[]): MadeUpData {
	return madeUpTogether(leadWithLinks(links), { tables: { clients: [leadUnderElmRow, companyRow(elmRow)] } });
}

const firstTermsAgreement: PageAgreement = {
	route: '/first-terms/[token]',
	agreed:
		'A lead, with no login, reads the first terms in force for its business, with what is kept before it accepts and what waits until it does, then accepts with a name and a role; once accepted, the page says who accepted and when.',
	visits: [
		{
			name: 'a lead reading the terms before accepting',
			address: termsAddress,
			isSignedIn: false,
			isEmpty: false,
			madeUp: () => leadWithLinks([waitingLink]),
			mustShow: [versionShown, 'Alder & Finch Joinery', 'What we read', 'Before you accept these terms we keep only what is public about your business', 'Your name', 'Your role'],
			mustOffer: ['I accept these terms'],
			rowsAreOnlyRead: termsAreRead
		},
		{
			name: 'after the lead has accepted',
			address: termsAddress,
			isSignedIn: false,
			isEmpty: false,
			madeUp: () => leadWithLinks([acceptedLink]),
			mustShow: [versionShown, 'Accepted on YBT\'s link by Morgan Alder, Director', 'Nothing more is needed from you on these terms.'],
			mustOffer: [],
			rowsAreOnlyRead: 'Once accepted there is nothing left for the lead to do here.'
		}
	]
};

const companyPageAgreement: PageAgreement = {
	route: '/[register=salesRegister]/[clientId]',
	agreed:
		"One company on YBT's register: who it is, its people, its conversations and what is kept about it, and for a lead where its first terms stand, who accepted them once someone has, and if it does not go ahead, its No, the certificate of deletion to read and the Delete a person presses.",
	visits: [
		{
			name: 'a lead under a group that has accepted the first terms in force',
			address: `/leads/${unquotedCompanyId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => groupedLeadWithLinks([acceptedLink]),
			mustShow: ['Alder & Finch Joinery', 'First terms', `Version ${currentFirstTermsVersion} of the first terms accepted by Morgan Alder, Director`, 'One of the companies under'],
			mustOffer: [],
			rowsAreOnlyRead: 'The first terms section states where the terms stand; the lead accepts on its own link.'
		},
		...leadNoVisits
	]
};

export const firstTermsAgreements: PageAgreement[] = [firstTermsAgreement, companyPageAgreement];
