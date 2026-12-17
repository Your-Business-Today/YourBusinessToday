import { describeFit } from '../prospectSummary/prospectSummary';
import { formatPounds } from '../filedFigures';
import { formatUkDateTime } from '../britishDate';

/** What a firm's row at Ready to send is ranked on: its place among the emails ready, and the points that set it beside the others. */
export type ReadyRanking = {
	place: number;
	outOf: number;
	kindOfBusiness: string | null;
	cash: number | null;
	averageEmployees: number | null;
	fit: number | null;
	hasNoteWaiting: boolean;
	isLinedUp: boolean;
	sendOn: string | null;
};

/** How an email at Ready to send stands, as its row and its card say it: lined up to go in the hourly sending, or a draft waiting for a person. */
export const sendingStatuses = {
	linedUp: { label: 'Lined up', tone: 'positive' },
	drafted: { label: 'Drafted', tone: 'neutral' }
} as const;

export type SendingStatus = (typeof sendingStatuses)[keyof typeof sendingStatuses];

export function sendingStatusOf({ isLinedUp }: ReadyRanking): SendingStatus {
	return isLinedUp ? sendingStatuses.linedUp : sendingStatuses.drafted;
}

export const linedUpToGo = 'lined up to go';

export const noteWaiting = 'a note waits for an answer';

const noSummaryYet = 'No summary yet';

/** The kind of business its summary gives, or that no summary is kept yet. */
export function describeKind({ kindOfBusiness }: ReadyRanking): string {
	return kindOfBusiness ?? noSummaryYet;
}

/** "£786k cash · 26 staff · Fit 4 of 5", leaving out what is not known. */
export function describeFiguresAndFit({ cash, averageEmployees, fit }: ReadyRanking): string {
	const points = [cash === null ? null : `${formatPounds(cash)} cash`, averageEmployees === null ? null : `${averageEmployees} staff`, fit === null ? null : describeFit(fit)];
	return points.filter((point): point is string => point !== null).join(' · ');
}

/** "lined up to go", with the UK day and time it waits until when it was given one. */
function describeLinedUp(sendOn: string | null): string {
	if (sendOn === null) return linedUpToGo;
	return `${linedUpToGo} from ${formatUkDateTime(sendOn)}`;
}

/** A firm's ranking as a Claude reads it at the end of its line. */
export function describeRanking(ranking: ReadyRanking): string {
	const note = ranking.hasNoteWaiting ? noteWaiting : '';
	const linedUp = ranking.isLinedUp ? describeLinedUp(ranking.sendOn) : '';
	return [`place ${ranking.place} of ${ranking.outOf}`, describeKind(ranking), describeFiguresAndFit(ranking), linedUp, note].filter((part) => part !== '').join(' · ');
}

/** How many of the emails ready can still go today, said under the last one that can. */
export function describeTodaysLine(roomToday: number): string {
	if (roomToday === 0) return 'Today\'s limit is reached: everything below goes on a later day.';
	return `Today's limit: the ${roomToday} above can still go today.`;
}
