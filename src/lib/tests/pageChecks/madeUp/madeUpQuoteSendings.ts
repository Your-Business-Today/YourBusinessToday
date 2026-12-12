import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';
import { quotesKept } from './madeUpQuotes';

const latestQuoteId = '73737373-7373-4373-8373-000000000002';
const sentAt = '2026-12-02T09:00:00Z';

const signer = (answer: Partial<MadeUpRow>): MadeUpRow => ({
	id: '74747474-7474-4474-8474-000000000001',
	request_id: '74747474-7474-4474-8474-000000000002',
	position: 1,
	name: 'Jane Doe',
	email: 'jane@elmrow.example',
	invited_at: sentAt,
	last_reminded_at: null,
	reminder_count: 0,
	opened_at: '2026-12-03T10:00:00Z',
	signed_at: null,
	declined_at: null,
	decline_reason: null,
	...answer
});

const sendingOf = (answer: Partial<MadeUpRow>): MadeUpRow => ({
	lead_quote_id: latestQuoteId,
	document_id: '74747474-7474-4474-8474-000000000003',
	document_signing_requests: {
		id: '74747474-7474-4474-8474-000000000002',
		document_id: '74747474-7474-4474-8474-000000000003',
		version_number: 1,
		signing_order: 'all_at_once',
		message: null,
		expires_on: '2099-12-31',
		sent_by: null,
		sent_at: sentAt,
		withdrawn_at: null,
		completed_at: answer.signed_at ?? null,
		signed_version_number: null,
		document_signers: [signer(answer)]
	}
});

function quoteAnswered(answer: Partial<MadeUpRow>): MadeUpData {
	return madeUpTogether(quotesKept(), { tables: { lead_quote_sendings: [sendingOf(answer)] } });
}

/** Elm Row's latest version, sent to Jane Doe and signed by her. */
export const quoteAccepted = (): MadeUpData => quoteAnswered({ signed_at: '2026-12-04T11:00:00Z' });

/** Elm Row's latest version, sent to Jane Doe and declined by her with a reason. */
export const quoteDeclined = (): MadeUpData => quoteAnswered({ declined_at: '2026-12-04T11:00:00Z', decline_reason: 'We will start in the spring instead.' });
