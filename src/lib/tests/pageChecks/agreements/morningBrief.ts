import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const briefAddress = `/organisations/${madeUpOrganisationId}/brief`;
const onlyRead = 'The brief is a reading: each line opens the page where it is worked, and nothing is changed here but the choice to get it by email.';

const viewerOnTheBoard = {
	id: '44444444-4444-4444-8444-888888888888',
	organisation_id: madeUpOrganisationId,
	account_id: madeUpViewer.id,
	director_name: 'Sam Carter',
	named_at: '2026-01-05T09:00:00Z',
	stood_down_at: null
};

const booksInUseWithTheViewerOnTheBoard = () => madeUpTogether(booksInUse(), { tables: { boardroom_directors: [viewerOnTheBoard] } });

export const morningBriefAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/brief',
	agreed: "An organisation's morning brief, read from its own records: cash at bank, money due in and out this week, approvals waiting, deadlines and renewals, who is off and unread chat, each only where its module is on, and, to a sitting director, the press that has it emailed each morning.",
	visits: [
		{
			name: 'by a director with the books in use',
			address: briefAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUseWithTheViewerOnTheBoard,
			mustShow: ['Morning brief', 'Cash at bank', 'Due in this week', 'Due out this week', 'Approvals waiting'],
			mustOffer: ['Email me this each morning'],
			rowsAreOnlyRead: onlyRead
		},
		{
			name: 'by someone not on the board',
			address: briefAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Morning brief', 'Cash at bank', 'Approvals waiting'],
			mustOffer: [],
			rowsAreOnlyRead: onlyRead
		}
	]
};
