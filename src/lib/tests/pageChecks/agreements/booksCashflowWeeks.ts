import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import { forecastWeeksFrom } from '$lib/data/books/cashflow/weeks/forecastWeeks';
import { ukClockAt } from '$lib/data/ukClock';
import type { PageAgreement } from './pageAgreement';

const [thisWeek] = forecastWeeksFrom(ukClockAt(new Date()).date);

export const booksCashflowWeekAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/cashflow/weeks/[weekOf]',
	agreed: 'One week of the cash forecast opened: every sum it expects, which way, how much and the record behind it.',
	visits: [
		{
			name: 'this week',
			address: `${madeUpBooksAddress}/cashflow/weeks/${thisWeek}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Week of', 'What lands this week'],
			mustOffer: [],
			rowsAreOnlyRead: 'Each sum is a figure of the forecast to read; what changes it is the record behind it, on its own page.'
		}
	]
};

export const booksCashflowSnapshotsAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/cashflow/snapshots',
	agreed: 'Each finished week set against what the forecast expected of it, and the snapshots the forecast was kept in.',
	visits: [
		{
			name: 'with a snapshot kept',
			address: `${madeUpBooksAddress}/cashflow/snapshots`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Forecast against actual', 'Finished weeks', 'Snapshots'],
			mustOffer: [],
			rowsAreOnlyRead: 'The finished weeks and the snapshots are kept to be read against the bank; nothing in them is changed here.'
		}
	]
};
