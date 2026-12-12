import type { MadeUpData } from '../standIn/madeUpData';

/**
 * One visit to an agreed page: where it is opened, as whom, on what made-up data, and what was agreed it shows there.
 * A visit to the page with nothing in it yet is an empty one, and must offer the person what to do next. Where it
 * was agreed the page's rows are only read, as a report's are, rowsAreOnlyRead says why, and no row is asked for
 * something to do.
 */
export type AgreedVisit = {
	name: string;
	address: string;
	isSignedIn: boolean;
	isEmpty: boolean;
	madeUp: () => MadeUpData;
	mustShow: string[];
	mustOffer: string[];
	rowsAreOnlyRead?: string;
};

/** What was agreed about one page before it was built: the route it is, a line on what it is for, and its visits. */
export type PageAgreement = {
	route: string;
	agreed: string;
	visits: AgreedVisit[];
};

/** Why an agreement cannot be checked as it is written, one sentence each; none when it can. */
export function faultsInAgreement(agreement: PageAgreement): string[] {
	const { route, visits } = agreement;
	const emptyVisits = visits.filter(({ isEmpty }) => isEmpty);
	const emptyWithNothingNext = emptyVisits.filter(({ mustOffer }) => mustOffer.length === 0);
	return [
		...(visits.length === 0 ? [`The agreement for ${route} names no visit, so nothing opens the page.`] : []),
		...(agreement.agreed.trim() === '' ? [`The agreement for ${route} has no line on what the page must show.`] : []),
		...emptyWithNothingNext.map(({ name }) => `The empty visit "${name}" to ${route} agrees nothing the person can do next: name it in mustOffer.`)
	];
}
