import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpSnapshotId } from '../madeUp/madeUpBooksSchedules';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

export const booksCashflowSnapshotAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/cashflow/snapshots/[snapshotId=uuid]',
	agreed: 'The thirteen weeks of the cash forecast as they stood when a snapshot was taken, never rewritten.',
	visits: [
		{
			name: 'of last week',
			address: `${madeUpBooksAddress}/cashflow/snapshots/${madeUpSnapshotId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Thirteen weeks as they stood', 'never rewritten'],
			mustOffer: [],
			rowsAreOnlyRead: 'A snapshot is the forecast as it stood, kept to set against the bank; nothing in it is changed.'
		}
	]
};
