import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpMailboxes, madeUpOfficeMailbox } from '../madeUp/madeUpMailboxes';
import { madeUpCompanyAddress, madeUpMailHandle } from '../madeUp/madeUpCompanyMail';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/mailboxes`;
const nameMailbox = 'Name mailbox';

export const organisationMailboxesAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/mailboxes',
	agreed:
		"The organisation's own email address made from its handle, how many emails left from it today against the daily limit, with the form a manager chooses the handle on once and staff change it on; the mailboxes its Claude triages, each with the day it was named, and for a manager the form that names another.",
	visits: [
		{
			name: 'one mailbox named',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding({ ...madeUpMailboxes, ...madeUpMailHandle }),
			mustShow: ['Mailboxes', madeUpCompanyAddress, madeUpOfficeMailbox, '1 Dec 2026', 'emails sent from it today'],
			mustOffer: ['Change handle', 'Open the Inbox', nameMailbox],
			rowsAreOnlyRead: 'A named mailbox is read here; its Claude works it from the triage command.'
		},
		{
			name: 'no mailbox named yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => deadlinesHolding({}),
			mustShow: ['has not chosen a handle yet', 'No mailbox is named for triage yet.'],
			mustOffer: ['Choose handle', nameMailbox]
		}
	]
};
