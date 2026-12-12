import { describe, expect, it } from 'vitest';
import { quoteSendingShownOf } from './quoteSending';
import { quoteSendingSentence } from './quoteSendingWords';
import { isSendable, quoteStandingOf, quoteStandings } from './quoteStanding';
import { quoteRequestWith } from './quoteSentRequest.fixture';

const today = '2026-12-12';
const answered = '2026-12-10T15:00:00Z';

describe('where a version of a quote stands with the customer', () => {
	it('is a draft until it is sent, and only a draft can be sent', () => {
		expect(quoteStandingOf(null, today)).toBe(quoteStandings.draft);
		expect(isSendable(quoteStandings.draft)).toBe(true);
		expect(isSendable(quoteStandings.sent)).toBe(false);
	});

	it('is sent while the link is open, accepted once signed and declined once declined', () => {
		expect(quoteStandingOf(quoteRequestWith(), today)).toBe(quoteStandings.sent);
		expect(quoteStandingOf(quoteRequestWith({ signedAt: answered }), today)).toBe(quoteStandings.accepted);
		expect(quoteStandingOf(quoteRequestWith({ declinedAt: answered, declineReason: 'Too dear' }), today)).toBe(quoteStandings.declined);
	});

	it('is expired once the link has closed unanswered, and withdrawn once a later version replaced it', () => {
		expect(quoteStandingOf(quoteRequestWith(), '2027-01-01')).toBe(quoteStandings.expired);
		expect(quoteStandingOf(quoteRequestWith({}, { withdrawnAt: answered }), today)).toBe(quoteStandings.withdrawn);
	});

	it('says in one sentence who it went to and how they answered', () => {
		const sendingOf = (request: ReturnType<typeof quoteRequestWith>) => ({ leadQuoteId: 'quote', documentId: 'document', request });
		const declined = quoteSendingShownOf(sendingOf(quoteRequestWith({ declinedAt: answered, declineReason: 'Too dear' })), today);
		expect(quoteSendingSentence(declined)).toBe('Declined by Jane Doe <jane@elmrow.example> on 10 Dec 2026: Too dear');
		const sent = quoteSendingShownOf(sendingOf(quoteRequestWith()), today);
		expect(quoteSendingSentence(sent)).toBe('Sent to Jane Doe <jane@elmrow.example> on 1 Dec 2026. The link stays open until 31 Dec 2026.');
		expect(quoteSendingSentence(quoteSendingShownOf(null, today))).toBe('Not sent yet.');
	});
});
