import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clientQuoteWords } from '$lib/data/quotes/clientQuote';
import { openClientQuote } from './openClientQuote';
import { readClientQuote } from './readClientQuote';
import type { PortalVisitor } from '$lib/portal/portalVisitor';

const acmeId = '11111111-1111-4111-8111-111111111111';
const today = '2026-12-15';
const signingPage = 'https://yourbusiness.today/sign/fresh-token';

const { quotes, minting } = vi.hoisted(() => ({
	quotes: { quote: null as unknown, sending: null as unknown },
	minting: vi.fn()
}));

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('$lib/server/leadQuotes/readLeadQuote', () => ({ readLeadQuote: async () => quotes.quote }));
vi.mock('$lib/server/leadQuotes/sending/quoteSendingRecords', () => ({ findQuoteSending: async () => quotes.sending }));
vi.mock('$lib/server/documentSigning/signingCommands', () => ({ ukToday: () => today }));
vi.mock('$lib/server/documentSigning/sendSigningLink', () => ({ mintSigningLink: minting }));

const dana = { emailAddress: 'Dana@Acme.example', clientId: acmeId } as PortalVisitor;
const sam = { emailAddress: 'sam@acme.example', clientId: acmeId } as PortalVisitor;
const danaAsSigner = {
	id: 'signer-1', requestId: 'request-1', position: 1, name: 'Dana', email: 'dana@acme.example', invitedAt: '2026-12-10T09:00:00Z',
	lastRemindedAt: null, reminderCount: 0, openedAt: null, signedAt: null, declinedAt: null, declineReason: null, evidence: null
};
const openRequest = {
	id: 'request-1', documentId: 'document-1', versionNumber: 1, signingOrder: 'all_at_once', message: null, expiresOn: '2026-12-31',
	sentBy: 'staff-1', sentAt: '2026-12-10T09:00:00Z', withdrawnAt: null, completedAt: null, signedVersionNumber: null, signers: [danaAsSigner]
};

function sendingOf(request: Record<string, unknown>) {
	return { leadQuoteId: 'quote-1', documentId: 'document-1', request };
}

describe("a client's own quote in their login", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		quotes.quote = { id: 'quote-1', title: 'AI-first build', version: 2 };
		quotes.sending = sendingOf(openRequest);
		minting.mockResolvedValue(signingPage);
	});

	it('shows nothing while the quote is a draft or there is none', async () => {
		quotes.sending = null;
		expect(await readClientQuote(dana)).toBeNull();
		quotes.quote = null;
		expect(await readClientQuote(dana)).toBeNull();
	});

	it('shows the quote sent, waiting on the person it was sent to', async () => {
		expect(await readClientQuote(dana)).toEqual({
			title: 'AI-first build', version: 2, standing: 'sent', sentAt: '2026-12-10T09:00:00Z', expiresOn: '2026-12-31',
			answeredAt: null, isForThisSigner: true
		});
		expect(await readClientQuote(sam)).toMatchObject({ standing: 'sent', isForThisSigner: false });
	});

	it('opens the same signing page for the signer, by a fresh link to their own signature', async () => {
		expect(await openClientQuote(dana)).toBe(signingPage);
		expect(minting).toHaveBeenCalledWith(expect.anything(), danaAsSigner);
	});

	it('opens nothing for a colleague the quote was not sent to', async () => {
		expect(await openClientQuote(sam)).toEqual({ refusal: clientQuoteWords.notYours });
		expect(minting).not.toHaveBeenCalled();
	});

	it('opens nothing once the quote is answered, expired, withdrawn or never sent', async () => {
		const answered = { ...openRequest, signers: [{ ...danaAsSigner, signedAt: '2026-12-12T10:00:00Z' }] };
		const expired = { ...openRequest, expiresOn: '2026-12-14' };
		const withdrawn = { ...openRequest, withdrawnAt: '2026-12-11T10:00:00Z' };
		for (const request of [answered, expired, withdrawn]) {
			quotes.sending = sendingOf(request);
			expect(await openClientQuote(dana)).toEqual({ refusal: clientQuoteWords.notYours });
		}
		quotes.sending = null;
		expect(await openClientQuote(dana)).toEqual({ refusal: clientQuoteWords.notYours });
		expect(minting).not.toHaveBeenCalled();
	});

	it('says an accepted quote was accepted, with the day', async () => {
		const signedAt = '2026-12-12T10:00:00Z';
		quotes.sending = sendingOf({ ...openRequest, completedAt: signedAt, signers: [{ ...danaAsSigner, signedAt }] });
		expect(await readClientQuote(dana)).toMatchObject({ standing: 'accepted', answeredAt: signedAt, isForThisSigner: false });
	});
});
