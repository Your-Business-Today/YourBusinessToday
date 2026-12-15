import { quoteStandings, type QuoteStanding } from './quoteStanding';
import type { QuoteSendingShown } from './quoteSending';

/** A client's own quote as their login shows it: what it is called, where it stands, and whether this person can open it to answer. */
export type ClientQuote = {
	title: string;
	version: number;
	standing: QuoteStanding;
	sentAt: string | null;
	expiresOn: string | null;
	answeredAt: string | null;
	isForThisSigner: boolean;
};

/** A quote is shown to the client from the moment it is sent; a draft is ours alone. */
export function isShownToClient({ standing }: QuoteSendingShown): boolean {
	return standing !== quoteStandings.draft;
}

/** Whether the quote still waits on the customer's answer. */
export function isAwaitingAnswer(quote: ClientQuote): boolean {
	return quote.standing === quoteStandings.sent;
}

export const clientQuoteWords = {
	panelTitle: 'Your quote',
	open: 'Read and answer your quote',
	opening: 'Opening…',
	sentToAnother: 'It was sent to another person at your business to sign. They answer it from the link in their email.',
	linkNote: 'This opens your own signing page. The link in the email we sent you stops working once you open it from here.',
	notYours: 'This quote is not waiting on your signature. Nothing was opened.'
} as const;

const standingSentences: Record<QuoteStanding, string> = {
	draft: 'Your quote is being written.',
	sent: 'Your quote is waiting on your answer. Accepting it is how you go ahead.',
	accepted: 'You accepted this quote.',
	declined: 'You declined this quote.',
	expired: 'This quote has expired. Ask us to send it again.',
	withdrawn: 'We withdrew this quote.'
};

export function clientQuoteSentence(quote: ClientQuote): string {
	return standingSentences[quote.standing];
}
