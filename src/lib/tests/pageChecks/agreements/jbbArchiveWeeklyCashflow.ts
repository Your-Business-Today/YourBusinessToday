import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import { jbbArchiveWeeklyCashflowHolding } from '../madeUp/madeUpJbbArchiveWeeklyCashflow';
import type { PageAgreement } from './pageAgreement';

const address = '/archive/jbb/finance/weekly-cashflow/as-at?asAt=2026-10-30';

export const jbbArchiveWeeklyCashflowAsAtAgreement: PageAgreement = {
	route: '/archive/jbb/finance/weekly-cashflow/as-at',
	agreed:
		'The Weekly Cashflow as it stood on a chosen day, as the portal stored it each Monday: every band and line with its figures per week, ' +
		'net movement and the closing balance, and how the forecast turned out against the bank 4, 8 or 12 weeks out.',
	visits: [
		{
			name: 'the grid stored for the week of a chosen day',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveWeeklyCashflowHolding,
			mustShow: ['The grid', 'Made-up client', 'Made-up timber merchant', 'Net movement', 'Forecast against the bank'],
			mustOffer: ['Show', '4 weeks out', '8 weeks out', '12 weeks out'],
			rowsAreOnlyRead: 'The grid is as the portal stored it that Monday; nothing is moved or re-dated from here.'
		},
		{
			name: 'before the export has arrived',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveAwaitingHolding,
			mustShow: ["The portal's export has not arrived yet"],
			mustOffer: ["Back to the archive's home"]
		}
	]
};
