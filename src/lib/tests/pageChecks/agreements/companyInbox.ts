import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpCompanyAddress, madeUpHeldSender } from '../madeUp/madeUpCompanyMail';
import {
	companyInboxHolding,
	emptyCompanyInboxHolding,
	madeUpAttachmentName,
	madeUpInboxEmailId,
	madeUpInboxSubject,
	madeUpInboxWords
} from '../madeUp/madeUpCompanyInbox';
import type { PageAgreement } from './pageAgreement';

const inboxAddress = `/organisations/${madeUpOrganisationId}/inbox`;

export const companyInboxAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/inbox',
	agreed: "The mail sent to the company's own address, newest first: when it came, who sent it, its subject and how many files it carried, each opening the email in full.",
	visits: [
		{
			name: 'one email with an invoice',
			address: inboxAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: companyInboxHolding,
			mustShow: ['Inbox', madeUpCompanyAddress, madeUpHeldSender, madeUpInboxSubject, '1 file'],
			mustOffer: ['Mailboxes']
		},
		{
			name: 'nothing arrived yet',
			address: inboxAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: emptyCompanyInboxHolding,
			mustShow: ['Inbox', 'No mail has arrived yet.'],
			mustOffer: ['Mailboxes']
		}
	]
};

export const companyEmailAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/inbox/[emailId=uuid]',
	agreed: 'One email to the company in full: when it came, who sent it to whom, its words as plain text and each file it carried to open, with the button that deletes it and its files.',
	visits: [
		{
			name: 'an invoice from a supplier',
			address: `${inboxAddress}/${madeUpInboxEmailId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: companyInboxHolding,
			mustShow: [madeUpInboxSubject, `From ${madeUpHeldSender}`, madeUpInboxWords, madeUpAttachmentName, '47.1 KB'],
			mustOffer: ['Inbox', 'Delete email', madeUpAttachmentName],
			rowsAreOnlyRead: "An arrived email is the sender's words: it is read here, and only ever deleted, never changed."
		}
	]
};
