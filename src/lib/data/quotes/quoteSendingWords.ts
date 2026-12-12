import { formatBritishDate } from '$lib/data/britishDate';
import type { QuoteSendingShown } from './quoteSending';
import { quoteStandings, type QuoteStanding } from './quoteStanding';

type Sentence = (shown: QuoteSendingShown) => string;

const dayOf = (moment: string | null) => (moment === null ? '' : formatBritishDate(moment));

const sentences: Record<QuoteStanding, Sentence> = {
	[quoteStandings.draft]: () => 'Not sent yet.',
	[quoteStandings.sent]: ({ sentTo, sentAt, expiresOn }) => `Sent to ${sentTo} on ${dayOf(sentAt)}. The link stays open until ${dayOf(expiresOn)}.`,
	[quoteStandings.accepted]: ({ sentTo, answeredAt }) => `Accepted: signed by ${sentTo} on ${dayOf(answeredAt)}. The signed copy is kept on the documents.`,
	[quoteStandings.declined]: ({ sentTo, answeredAt, declineReason }) => `Declined by ${sentTo} on ${dayOf(answeredAt)}: ${declineReason}`,
	[quoteStandings.expired]: ({ sentTo, expiresOn }) => `Sent to ${sentTo} and never answered: the link closed after ${dayOf(expiresOn)}.`,
	[quoteStandings.withdrawn]: ({ sentTo }) => `Withdrawn: the link sent to ${sentTo} no longer opens, because a later version replaced it or it was withdrawn.`
};

/** Where a version stands with the customer, in one sentence the page and the connector both give. */
export function quoteSendingSentence(shown: QuoteSendingShown): string {
	return sentences[shown.standing](shown);
}
