import '$lib/server/mcp/actions/booksYourBusinessTodayMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import {
	heldInvoice,
	holdDraftInvoice,
	invoiceId,
	journalsOfKind,
	runOnTheLedger
} from '$lib/server/mcp/actions/booksInvoicePostingWorld.fixture';
import { databaseStepStanding, standDatabaseStepsDown } from '$lib/server/mcp/actions/booksLedgerCalls.fixture';
import { keptStripeEvents, receive, startStripeEvents, theInvoice, wholeInvoicePence } from './stripeBooksWorld.fixture';
import { paidCheckout } from './stripeDeliveries.fixture';

describe('a payment made through Stripe that the books cannot post', () => {
	beforeEach(async () => {
		standDatabaseStepsDown();
		holdDraftInvoice();
		await runOnTheLedger('issue_invoice', { invoiceId });
		startStripeEvents();
	});

	it('keeps a payment naming no invoice as unmatched, for an administrator, and posts nothing', async () => {
		expect(await receive(paidCheckout('evt_stray', null, 5000))).toEqual({
			outcome: 'unmatched'
		});
		expect(keptStripeEvents()).toEqual([
			expect.objectContaining({
				outcome: 'unmatched',
				amountPence: 5000,
				payerEmail: 'accounts@jewel.example',
				reason: "Checkout cs_test_paid names no invoice in Your Business Today's books."
			})
		]);
		expect(journalsOfKind('invoice_payment')).toEqual([]);
	});

	it('keeps a payment the invoice cannot take as unmatched, with the reason the books gave', async () => {
		expect(await receive(paidCheckout('evt_too_much', theInvoice, wholeInvoicePence + 100))).toEqual({ outcome: 'unmatched' });
		const [kept] = keptStripeEvents();
		expect(kept.reason).toBe(
			'Checkout cs_test_paid paid, but the books refused it: Invoice INV-6 owes £1,020.50, and £1,021.50 is more than that.'
		);
		expect(heldInvoice().status).toBe('issued');
	});

	it('keeps a payment whose posting could not be told as unmatched, for an administrator, so it is never posted twice', async () => {
		databaseStepStanding.refusal = { message: 'TypeError: fetch failed' };
		expect(await receive(paidCheckout('evt_lost', theInvoice, 5000))).toEqual({ outcome: 'unmatched' });
		const [kept] = keptStripeEvents();
		expect(kept.reason).toContain('Checkout cs_test_paid paid: It could not be told whether invoice INV-6 was paid £50.00 (TypeError: fetch failed).');
		expect(journalsOfKind('invoice_payment')).toEqual([]);
	});
});
