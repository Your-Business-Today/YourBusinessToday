import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpMailboxes, madeUpOfficeMailbox } from '../madeUp/madeUpMailboxes';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/mailboxes`;
const nameMailbox = 'Name mailbox';

export const organisationMailboxesAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/mailboxes',
	agreed: "The mailboxes an organisation's Claude triages, each with the day it was named, and for a manager the form that names another.",
	visits: [
		{
			name: 'one mailbox named',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding(madeUpMailboxes),
			mustShow: ['Mailboxes', madeUpOfficeMailbox, '1 Dec 2026'],
			mustOffer: [nameMailbox],
			rowsAreOnlyRead: 'A named mailbox is read here; its Claude works it from the triage command.'
		},
		{
			name: 'no mailbox named yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => deadlinesHolding({}),
			mustShow: ['No mailbox is named for triage yet.'],
			mustOffer: [nameMailbox]
		}
	]
};
