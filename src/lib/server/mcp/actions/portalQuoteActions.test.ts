import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clientQuoteWords } from '$lib/data/quotes/clientQuote';
import { noQuoteSentYet, portalQuoteActions } from './portalQuoteActions';
import { notAClientContact } from '../clientContactAccess';
import type { McpCaller } from '../resolveMcpCaller';

const acmeId = '11111111-1111-4111-8111-111111111111';
const contact = { accountId: 'contact-1', supabase: {} } as unknown as McpCaller;
const signingPage = 'https://yourbusiness.today/sign/fresh-token';
const standing = `For Acme Ltd (clientId ${acmeId}).`;

const { portal, quotes, opening } = vi.hoisted(() => ({
	portal: { visitor: null as Record<string, unknown> | null },
	quotes: { quote: null as Record<string, unknown> | null },
	opening: vi.fn()
}));

vi.mock('$lib/server/portal/getPortalVisitor', () => ({ getPortalVisitor: async () => portal.visitor }));
vi.mock('$lib/server/portal/leadView/readClientQuote', () => ({ readClientQuote: async () => quotes.quote }));
vi.mock('$lib/server/portal/leadView/openClientQuote', () => ({ openClientQuote: opening }));

const visitor = { clientId: acmeId, organisationName: 'Acme Ltd', organisations: [{ clientId: acmeId, name: 'Acme Ltd' }] };
const waiting = {
	title: 'AI-first build', version: 2, standing: 'sent', sentAt: '2026-12-10T09:00:00Z', expiresOn: '2026-12-31', answeredAt: null,
	isForThisSigner: true
};

function run(name: string, input: Record<string, unknown> = {}) {
	const action = portalQuoteActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(contact, input);
}

describe("a client contact's quote through the connector", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		portal.visitor = visitor;
		quotes.quote = waiting;
		opening.mockResolvedValue(signingPage);
	});

	it('reads the quote as the portal shows it, and says how to answer it', async () => {
		expect(await run('read_my_quote')).toBe(
			[
				standing,
				'**AI-first build**, version 2',
				'Your quote is waiting on your answer. Accepting it is how you go ahead.',
				'Sent 10 Dec 2026.',
				'Open until 31 Dec 2026.',
				'open_my_quote opens the page where you read it and accept or decline it.'
			].join('\n')
		);
	});

	it('says who answers when it was sent to a colleague, and offers no opening once answered', async () => {
		quotes.quote = { ...waiting, isForThisSigner: false };
		expect(await run('read_my_quote')).toContain(clientQuoteWords.sentToAnother);
		quotes.quote = { ...waiting, standing: 'accepted', isForThisSigner: false };
		const accepted = await run('read_my_quote');
		expect(accepted).toContain('You accepted this quote.');
		expect(accepted).not.toContain('open_my_quote');
	});

	it('says plainly when no quote has been sent', async () => {
		quotes.quote = null;
		expect(await run('read_my_quote')).toBe(`${standing} ${noQuoteSentYet}`);
	});

	it('gives the signer the link to their own signing page', async () => {
		expect(await run('open_my_quote')).toBe(`Your quote opens at ${signingPage}. ${clientQuoteWords.linkNote}`);
		expect(opening).toHaveBeenCalledWith(visitor);
	});

	it('answers the refusal when the quote does not wait on them', async () => {
		opening.mockResolvedValue({ refusal: clientQuoteWords.notYours });
		expect(await run('open_my_quote')).toBe(clientQuoteWords.notYours);
	});

	it('lets in nobody who is not a contact, and nobody at another organisation', async () => {
		portal.visitor = null;
		expect(await run('read_my_quote')).toBe(notAClientContact);
		expect(await run('open_my_quote')).toBe(notAClientContact);
		expect(opening).not.toHaveBeenCalled();
	});
});
