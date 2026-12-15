import { clientIdField, describeVisitorStanding, withPortalVisitor } from '../portalVisitorAccess';
import { clientQuoteSentence, clientQuoteWords, isAwaitingAnswer, type ClientQuote } from '$lib/data/quotes/clientQuote';
import { formatBritishDate } from '$lib/data/britishDate';
import { objectSchema } from '../actionTypes';
import { openClientQuote } from '$lib/server/portal/leadView/openClientQuote';
import { readClientQuote } from '$lib/server/portal/leadView/readClientQuote';
import type { McpAction } from '../actionTypes';
import type { PortalVisitor } from '$lib/portal/portalVisitor';

export const noQuoteSentYet = 'No quote has been sent to your business yet.';
const openGuidance =
	'Give the person the link as it is answered: reading the quote and accepting or declining it is theirs to do on the page. ' +
	'It is their own signing page, and the link emailed to them stops working once this one is made, so open one only when they ask to answer the quote.';

/** A client contact's own quote, read and opened as their portal does beside the workflow map. */
export const portalQuoteActions: McpAction[] = [
	{
		name: 'read_my_quote',
		area: 'support',
		audience: 'everyone',
		isWrite: false,
		summary: 'for a client contact: the quote Your Business Today sent your business, where it stands and whether it waits on your answer',
		inputSchema: objectSchema({ clientId: clientIdField }),
		run: async (caller, input) => withPortalVisitor(caller, input, readMyQuote)
	},
	{
		name: 'open_my_quote',
		area: 'support',
		audience: 'everyone',
		isWrite: true,
		summary: 'for a client contact: open your own signing page for the quote that waits on your answer, and give the person its link',
		guidance: openGuidance,
		inputSchema: objectSchema({ clientId: clientIdField }),
		run: async (caller, input) => withPortalVisitor(caller, input, openMyQuote)
	}
];

async function readMyQuote(visitor: PortalVisitor): Promise<string> {
	const standing = describeVisitorStanding(visitor);
	const quote = await readClientQuote(visitor);
	if (quote === null) return `${standing} ${noQuoteSentYet}`;
	return [standing, ...quoteLines(quote)].join('\n');
}

function quoteLines(quote: ClientQuote): string[] {
	const sent = quote.sentAt === null ? [] : [`Sent ${formatBritishDate(quote.sentAt)}.`];
	const openUntil = quote.expiresOn === null ? [] : [`Open until ${formatBritishDate(quote.expiresOn)}.`];
	return [`**${quote.title}**, version ${quote.version}`, clientQuoteSentence(quote), ...sent, ...openUntil, ...whoAnswers(quote)];
}

function whoAnswers(quote: ClientQuote): string[] {
	if (!isAwaitingAnswer(quote)) return [];
	if (quote.isForThisSigner) return ['open_my_quote opens the page where you read it and accept or decline it.'];
	return [clientQuoteWords.sentToAnother];
}

async function openMyQuote(visitor: PortalVisitor): Promise<string> {
	const signingPage = await openClientQuote(visitor);
	if (typeof signingPage !== 'string') return signingPage.refusal;
	return `Your quote opens at ${signingPage}. ${clientQuoteWords.linkNote}`;
}
