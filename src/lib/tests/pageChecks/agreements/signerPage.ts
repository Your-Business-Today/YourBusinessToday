import { documentHolding, madeUpSigningToken, organisationOwned, signerRow, signingRequestRow } from '../madeUp/madeUpDocuments';
import type { PageAgreement } from './pageAgreement';

const address = `/sign/${madeUpSigningToken}`;
const signedAt = '2026-12-11T14:30:00Z';

export const signerPageAgreement: PageAgreement = {
	route: '/sign/[token]',
	agreed:
		'A signer, with no login, reads the document they were sent, then signs with their name, position and who they sign for, agreeing to sign electronically and that they are authorised, or declines with a reason; once answered, the page says so.',
	visits: [
		{
			name: 'when it is their turn to sign',
			address,
			isSignedIn: false,
			isEmpty: false,
			madeUp: () => documentHolding(organisationOwned, [signingRequestRow([signerRow(1, 'Alex Morgan')])]),
			mustShow: ['Terms of business', 'Please sign by Friday.', 'Your full name', 'Your position', 'Signing for', 'I agree to sign electronically'],
			mustOffer: ['Sign the document', 'I do not want to sign'],
			rowsAreOnlyRead: 'The page shows one document to sign, not a list of records.'
		},
		{
			name: 'after they have signed',
			address,
			isSignedIn: false,
			isEmpty: false,
			madeUp: () => documentHolding(organisationOwned, [signingRequestRow([signerRow(1, 'Alex Morgan', { signed_at: signedAt })])]),
			mustShow: ['Terms of business', 'You have signed this document.'],
			mustOffer: [],
			rowsAreOnlyRead: 'Once signed there is nothing left for the signer to do here.'
		}
	]
};
