import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

export const morningBriefAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/brief',
	agreed: "An organisation's morning brief, read from its own records: cash at bank, money due in and out this week, approvals waiting, deadlines and renewals, who is off and unread chat, each only where its module is on, and the press that has it emailed each morning.",
	visits: [
		{
			name: 'with the books in use',
			address: `/organisations/${madeUpOrganisationId}/brief`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Morning brief', 'Cash at bank', 'Due in this week', 'Due out this week', 'Approvals waiting'],
			mustOffer: ['Email me this each morning'],
			rowsAreOnlyRead: 'The brief is a reading: each line opens the page where it is worked, and nothing is changed here but the choice to get it by email.'
		}
	]
};
