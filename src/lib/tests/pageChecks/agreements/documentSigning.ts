import { documentHolding, madeUpDocumentId, organisationOwned, projectOwned, signerRow, signingRequestRow } from '../madeUp/madeUpDocuments';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpProjectId, projectHolding } from '../madeUp/madeUpProject';
import { madeUpTogether } from '../standIn/madeUpData';
import type { AgreedVisit, PageAgreement } from './pageAgreement';

const signedAt = '2026-12-11T14:30:00Z';
const evidence = {
	signed_at: signedAt,
	opened_at: signedAt,
	signed_name: 'Alex Morgan',
	signed_position: 'Director',
	signing_for: 'Morgan Builders Ltd',
	agreed_to_sign_electronically_at: signedAt,
	answered_from_address: '203.0.113.7',
	answered_in_browser: 'Mozilla/5.0',
	signed_fingerprint: 'a'.repeat(64)
};

const halfSigned = signingRequestRow([signerRow(1, 'Alex Morgan', evidence), signerRow(2, 'Jo Patel', { invited_at: null })]);

const agreed =
	'A kept document: its text, its versions, its reviews, and its signing: each request with every signer, where they stand and how each one signed, with a way to send it for signature.';

function visitsOn(address: string, holding: typeof documentHolding): AgreedVisit[] {
	return [
		{
			name: 'with one signer signed and one waiting',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => holding(organisationOwned, [halfSigned]),
			mustShow: ['Terms of business', 'Signing', 'Signed as Alex Morgan, Director, for Morgan Builders Ltd, from 203.0.113.7', 'Jo Patel'],
			mustOffer: ['Withdraw', 'Send link'],
			rowsAreOnlyRead: 'A signer who has signed is a record with nothing left to do; the signer still waiting offers Send link.'
		},
		{
			name: 'never sent for signature',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => holding(organisationOwned, []),
			mustShow: ['Terms of business', 'Signing'],
			mustOffer: ['Send for signature']
		}
	];
}

export const organisationDocumentAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/documents/[documentId=uuid]',
	agreed,
	visits: visitsOn(`/organisations/${madeUpOrganisationId}/documents/${madeUpDocumentId}`, documentHolding)
};

const projectDocumentHolding: typeof documentHolding = (_owner, requests) => madeUpTogether(documentHolding(projectOwned, requests), projectHolding([]));

export const projectDocumentAgreement: PageAgreement = {
	route: '/projects/[projectId]/documents/[documentId=uuid]',
	agreed,
	visits: visitsOn(`/projects/${madeUpProjectId}/documents/${madeUpDocumentId}`, projectDocumentHolding)
};
