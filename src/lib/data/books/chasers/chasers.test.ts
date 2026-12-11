import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';
import type { ChaserBrief } from './chaserBrief';
import { readChaserDraftInput } from './chaserDraftInput';
import { chaserLimits, chaserRefusals, chaserStatuses } from './chaserRules';
import { describeChaserBrief } from './describeChasers';

const customerId = '11111111-1111-4111-8111-111111111111';
const invoiceId = '22222222-2222-4222-8222-222222222222';
const given = { customerId, invoiceIds: [invoiceId], subject: 'Payment due on INV-7', body: 'Please pay INV-7.' };

describe('a chaser is read against its columns', () => {
	it('reads a chaser going to the customer’s own email when no address is given', () => {
		expect(readChaserDraftInput(given)).toEqual({ ...given, sendTo: null, nextChaseOn: null });
	});

	it('refuses no subject, words too long, an address that is not one and a day that is not a day', () => {
		expect(readChaserDraftInput({ ...given, subject: ' ' })).toBe(chaserRefusals.noSubject);
		expect(readChaserDraftInput({ ...given, body: 'x'.repeat(chaserLimits.longestBody + 1) })).toBe(chaserRefusals.bodyTooLong);
		expect(readChaserDraftInput({ ...given, sendTo: 'not an address' })).toBe(chaserRefusals.sendToNotAnAddress);
		expect(readChaserDraftInput({ ...given, nextChaseOn: '2026-13-01' })).toContain('nextChaseOn');
	});
});

const standing = (isDueToChase: boolean, hold: InvoiceChaseStanding['hold']): InvoiceChaseStanding => ({
	invoiceId, customerId, printedNumber: 'INV-7', issueDate: '2026-10-01', dueDate: '2026-11-01', owed: 250, band: 'days31to60',
	lastChasedOn: null, nextChaseOn: null, hold, isDueToChase
});

const brief = (standings: InvoiceChaseStanding[]): ChaserBrief => ({
	asAt: '2026-12-11', sellerName: 'Harbour Ltd', customerId, customerName: 'Acme', contactName: 'Jo', sendTo: 'jo@acme.example', standings, chases: [],
	howToPay: { instructions: '', bankFacts: [{ label: 'Sort code', value: '12-34-56' }], quote: 'INV-7' }, statementAddress: 'https://example/statement.pdf'
});

describe('the brief a Claude writes a chaser from', () => {
	it('names the invoice, how late it is, how to pay, the subject and the wording rules', () => {
		const words = describeChaserBrief(brief([standing(true, null)]));
		expect(words).toContain('INV-7');
		expect(words).toContain('40 days late');
		expect(words).toContain('Sort code: 12-34-56');
		expect(words).toContain('Harbour Ltd: payment due on INV-7');
		expect(words).toContain('Wording rules:');
	});

	it('leaves out an invoice held off chase', () => {
		const held = { id: 'h', invoiceId, reason: 'Disputed', heldByName: 'Jo', heldAt: '2026-12-01' };
		expect(describeChaserBrief(brief([standing(false, held)]))).not.toContain('[invoiceId');
	});
});

describe('0347 holds the same lists and limits as the door', () => {
	const migration = readFileSync('migrations/0347_books_chaser_drafts.sql', 'utf8');

	it('allows the same statuses and the same longest subject, words and address', () => {
		expect(migration).toContain(`status in (${chaserStatuses.map((status) => `'${status}'`).join(', ')})`);
		expect(migration).toContain(`char_length(subject) between 1 and ${chaserLimits.longestSubject}`);
		expect(migration).toContain(`char_length(body) between 1 and ${chaserLimits.longestBody}`);
		expect(migration).toContain(`char_length(send_to) between 3 and ${chaserLimits.longestSendTo}`);
	});
});
