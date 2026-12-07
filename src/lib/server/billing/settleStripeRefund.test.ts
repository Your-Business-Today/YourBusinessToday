import '$lib/server/mcp/actions/booksYourBusinessTodayMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import {
	accountIdOfCode,
	heldInvoice,
	holdDraftInvoice,
	invoiceId,
	journalsOfKind,
	postedLines,
	projectsId,
	runOnTheLedger,
	salesId,
} from '$lib/server/mcp/actions/booksInvoicePostingWorld.fixture';
import { databaseStepStanding, standDatabaseStepsDown } from '$lib/server/mcp/actions/booksLedgerCalls.fixture';
import { keptStripeEvents, receive, startStripeEvents, theInvoice, wholeInvoicePence } from './stripeBooksWorld.fixture';
import { paidCheckout, refundedCharge } from './stripeDeliveries.fixture';

describe('a refund made through Stripe', () => {
	beforeEach(async () => {
		standDatabaseStepsDown();
		holdDraftInvoice();
		await runOnTheLedger('issue_invoice', { invoiceId });
		startStripeEvents();
		await receive(paidCheckout('evt_paid', theInvoice, wholeInvoicePence));
	});

	it('posts its own entry: out of the bank, and the sale taken back off its income lines in proportion', async () => {
		expect(await receive(refundedCharge('evt_refund_1', 'pi_test_paid', 10205))).toEqual({ outcome: 'posted' });
		const [refund] = journalsOfKind('invoice_refund');
		expect(refund).toEqual(
			expect.objectContaining({ journal_date: '2026-11-20', description: 'Refund on invoice INV-6 to Jewel Bespoke Build' })
		);
		expect(postedLines(refund.id)).toEqual([
			{ accountId: salesId, costCentreId: null, debit: 100, credit: 0 },
			{ accountId: salesId, costCentreId: projectsId, debit: 2.05, credit: 0 },
			{ accountId: accountIdOfCode('1200'), costCentreId: null, debit: 0, credit: 102.05 }
		]);
		expect(heldInvoice().status).toBe('paid');
	});

	it('posts only what is refunded beyond the refunds already posted, and nothing for the same total again', async () => {
		await receive(refundedCharge('evt_refund_1', 'pi_test_paid', 10205));
		expect(await receive(refundedCharge('evt_refund_2', 'pi_test_paid', 30000))).toEqual({ outcome: 'posted' });
		expect(await receive(refundedCharge('evt_refund_3', 'pi_test_paid', 30000))).toEqual({ outcome: 'ignored' });
		const [, second] = journalsOfKind('invoice_refund');
		expect(postedLines(second.id).at(-1)).toEqual({ accountId: accountIdOfCode('1200'), costCentreId: null, debit: 0, credit: 197.95 });
		expect(journalsOfKind('invoice_refund')).toHaveLength(2);
	});

	it('keeps a refund on a payment the books never posted as unmatched, and posts nothing', async () => {
		expect(await receive(refundedCharge('evt_refund_stray', 'pi_test_other', 5000))).toEqual({ outcome: 'unmatched' });
		expect(keptStripeEvents().at(-1)?.reason).toBe('Charge ch_test_paid was refunded, but the books never posted its payment.');
		expect(journalsOfKind('invoice_refund')).toEqual([]);
	});

	it('keeps a refund whose posting could not be told as unmatched, for an administrator, so it is never posted twice', async () => {
		databaseStepStanding.refusal = { message: 'TypeError: fetch failed' };
		expect(await receive(refundedCharge('evt_refund_lost', 'pi_test_paid', 10205))).toEqual({ outcome: 'unmatched' });
		const reason = keptStripeEvents().at(-1)?.reason;
		expect(reason).toContain('Charge ch_test_paid refunded: It could not be told whether invoice INV-6 was refunded £102.05 (TypeError: fetch failed).');
		expect(journalsOfKind('invoice_refund')).toEqual([]);
	});

	it('posts a refund once when its step happened though the answer was lost', async () => {
		databaseStepStanding.isAnswerLost = true;
		expect(await receive(refundedCharge('evt_refund_1', 'pi_test_paid', 10205))).toEqual({ outcome: 'posted' });
		const [refund] = journalsOfKind('invoice_refund');
		expect(keptStripeEvents().at(-1)?.journalId).toBe(refund.id);
		expect(journalsOfKind('invoice_refund')).toHaveLength(1);
	});
});
