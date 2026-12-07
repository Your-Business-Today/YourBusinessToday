import '$lib/server/mcp/actions/booksYourBusinessTodayMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { ledgerTables } from '$lib/server/mcp/actions/booksLedgerDatabase.fixture';
import {
	accountIdOfCode,
	heldInvoice,
	holdDraftInvoice,
	invoiceId,
	journalsOfKind,
	postedLines,
	runOnTheLedger
} from '$lib/server/mcp/actions/booksInvoicePostingWorld.fixture';
import { keptStripeEvents, poster, receive, receiveThrough, startStripeEvents, theInvoice, wholeInvoicePence } from './stripeBooksWorld.fixture';
import { paidCheckout } from './stripeDeliveries.fixture';

describe('a payment made through Stripe', () => {
	beforeEach(async () => {
		holdDraftInvoice();
		await runOnTheLedger('issue_invoice', { invoiceId });
		startStripeEvents();
	});

	it('posts into the bank and off trade debtors on the day it was paid, and marks the invoice paid', async () => {
		expect(await receive(paidCheckout('evt_paid', theInvoice, wholeInvoicePence))).toEqual({ outcome: 'posted' });
		const [payment] = journalsOfKind('invoice_payment');
		expect(payment).toEqual(
			expect.objectContaining({
				journal_date: '2026-11-20',
				description: 'Payment for invoice INV-6 from Jewel Bespoke Build'
			})
		);
		expect(postedLines(payment.id)).toEqual([
			{
				accountId: accountIdOfCode('1200'),
				costCentreId: null,
				debit: 1020.5,
				credit: 0
			},
			{
				accountId: accountIdOfCode('1100'),
				costCentreId: null,
				debit: 0,
				credit: 1020.5
			}
		]);
		expect(heldInvoice().status).toBe('paid');
		expect(keptStripeEvents()).toEqual([
			expect.objectContaining({
				eventId: 'evt_paid',
				outcome: 'posted',
				invoiceId,
				journalId: payment.id,
				amountPence: wholeInvoicePence
			})
		]);
	});

	it('posts once when Stripe sends the same event twice, or a second event for the same payment', async () => {
		await receive(paidCheckout('evt_paid', theInvoice, wholeInvoicePence));
		expect(await receive(paidCheckout('evt_paid', theInvoice, wholeInvoicePence))).toEqual({ outcome: 'already_received' });
		expect(await receive(paidCheckout('evt_paid_again', theInvoice, wholeInvoicePence))).toEqual({ outcome: 'ignored' });
		expect(journalsOfKind('invoice_payment')).toHaveLength(1);
		expect(ledgerTables.books_invoice_payments).toHaveLength(1);
	});

	it('keeps an event whose posting stopped on an error as failed, and posts it when Stripe sends it again', async () => {
		const failingPoster = {
			...poster,
			recordPayment: async () => Promise.reject(new Error('connection lost'))
		};
		const delivery = paidCheckout('evt_paid', theInvoice, wholeInvoicePence);
		await expect(receiveThrough(failingPoster, delivery)).rejects.toThrow('connection lost');
		expect(keptStripeEvents()).toEqual([
			expect.objectContaining({
				outcome: 'failed',
				amountPence: wholeInvoicePence
			})
		]);
		expect(await receive(paidCheckout('evt_paid', theInvoice, wholeInvoicePence))).toEqual({ outcome: 'posted' });
		expect(journalsOfKind('invoice_payment')).toHaveLength(1);
	});
});
