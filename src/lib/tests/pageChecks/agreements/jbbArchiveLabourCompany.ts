import { jbbArchiveLabourMonthHolding } from '../madeUp/madeUpJbbArchiveLabourMonth';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const figuresAreOnlyRead = 'Every figure is worked from the records the portal kept; nothing is planned, signed off or sent back here.';

const awaitingVisit = (address: string) => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

const companyVisit = (name: string, address: string, mustShow: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveLabourMonthHolding,
	mustShow,
	mustOffer: ['‹ Prev', 'Next ›'],
	rowsAreOnlyRead: figuresAreOnlyRead
});

export const jbbArchiveLabourOverviewAgreement: PageAgreement = {
	route: '/archive/jbb/labour/overview',
	agreed:
		"The labour overview as the portal showed it, a month at a time: the projected spend and time off, each active worker's contracted, " +
		'worked and off days, the days and cost by site and by cost code, and the weeks signed off.',
	visits: [
		companyVisit("the newest month's labour", '/archive/jbb/labour/overview', [
			'November 2026',
			'£5,612',
			'−£228',
			'4.94',
			'Made-up Morgan Lee',
			'£2,812',
			'Alder Row',
			'£754',
			'uncoded',
			'w/c 09/11/2026'
		]),
		awaitingVisit('/archive/jbb/labour/overview')
	]
};

export const jbbArchiveWeekPlannerAgreement: PageAgreement = {
	route: '/archive/jbb/labour/planner',
	agreed:
		'The week planner as the portal showed it: every active operative Monday to Friday, in unless an absence was recorded, ' +
		'their planned days and forecast at their day rate, and what was logged against it.',
	visits: [
		companyVisit("the newest week's plan", '/archive/jbb/labour/planner', [
			'w/c 16/11/2026',
			'£1,312',
			'2 not in',
			'£606',
			'4 logged · −£706 against forecast',
			'8 h',
			'7.5 h',
			'Half day',
			'Holiday'
		]),
		awaitingVisit('/archive/jbb/labour/planner')
	]
};
