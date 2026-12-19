import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { quoteRequestWith } from '$lib/data/quotes/quoteSentRequest.fixture';
import { sendQuoteForAcceptance } from './sendQuoteForAcceptance';

const world = vi.hoisted(() => ({ quote: null as unknown, isSent: false, signed: [] as unknown[], recorded: [] as unknown[], limitRefusal: null as string | null }));

vi.mock('../quoteDocument', () => ({ findQuoteDocument: async () => ({ quote: world.quote, companyName: 'Elm Row', versions: [] }) }));
vi.mock('$lib/server/companyMail/sending/sendFromCompanyAddress', () => ({ companySendingRefusal: async () => world.limitRefusal }));
vi.mock('../quotePdf/drawQuotePdf', () => ({ drawQuotePdf: async () => new Uint8Array([1, 2, 3]) }));
vi.mock('./keepQuotePdf', () => ({ keepQuotePdf: async () => ({ id: 'document', title: 'Quote v2 for Elm Row' }) }));
vi.mock('./quoteSendingRecords', () => ({
	findQuoteSending: async () => (world.isSent ? {} : null),
	recordQuoteSending: async (_: unknown, sending: unknown) => world.recorded.push(sending)
}));
vi.mock('$lib/server/documentSigning/signingCommands', () => ({
	ukToday: () => '2026-12-12',
	sendDocumentForSigning: async (_: unknown, asked: unknown) => {
		world.signed.push(asked);
		return { request: quoteRequestWith(), sendings: [{ delivery: 'sent' }] };
	}
}));

const sender = {
	service: {} as SupabaseClient,
	organisationId: 'harbour',
	organisationName: 'Harbour Ltd',
	client: { id: 'elm', name: 'Elm Row' } as never,
	account: { id: 'sam', name: 'Sam', email: 'sam@harbour.example' }
};
const jane = { signerName: 'Jane Doe', signerEmail: 'jane@elmrow.example' };

beforeEach(() => {
	world.quote = { id: 'quote-2', version: 2, validUntil: '2026-12-31' };
	world.isSent = false;
	world.signed = [];
	world.recorded = [];
	world.limitRefusal = null;
});

describe('sending a quote to be accepted', () => {
	it('keeps the version as a document, sends it to sign and records the sending', async () => {
		const sent = await sendQuoteForAcceptance(sender, jane);
		expect(sent).toMatchObject({ version: 2, delivery: 'sent' });
		expect(world.signed).toEqual([expect.objectContaining({ documentId: 'document', expiresOn: '2026-12-31' })]);
		expect(world.recorded).toEqual([expect.objectContaining({ leadQuoteId: 'quote-2', documentId: 'document' })]);
	});

	it('sends a version once: a change is a new version', async () => {
		world.isSent = true;
		expect(await sendQuoteForAcceptance(sender, jane)).toMatch(/^Version 2 was sent already/);
		expect(world.signed).toEqual([]);
	});

	it('keeps and sends nothing once the company has sent all it may from its address today', async () => {
		world.limitRefusal = 'harbour@mail.yourbusiness.today has sent 200 emails today.';
		expect(await sendQuoteForAcceptance(sender, jane)).toBe(world.limitRefusal);
		expect(world.signed).toEqual([]);
		expect(world.recorded).toEqual([]);
	});

	it('sends nothing when no quote is filed, or the person who accepts is not given', async () => {
		expect(await sendQuoteForAcceptance(sender, {})).toMatch(/^signerName and signerEmail/);
		world.quote = null;
		expect(await sendQuoteForAcceptance(sender, jane)).toMatch(/^No quote has been filed for Elm Row/);
		expect(world.recorded).toEqual([]);
	});
});
