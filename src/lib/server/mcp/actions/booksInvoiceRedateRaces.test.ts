import './booksJewelMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import { databaseStepStanding, meanwhile, standDatabaseStepsDown } from './booksLedgerCalls.fixture';
import { heldInvoice, holdDraftInvoice, invoiceId, journalsOfKind, runOnTheLedger as run } from './booksInvoicePostingWorld.fixture';

const redate = () => run('redate_invoice', { invoiceId, newIssueDate: '2026-10-30' });

describe('a new date for an invoice whose answer is lost, or that moves meanwhile', () => {
	beforeEach(async () => {
		standDatabaseStepsDown();
		holdDraftInvoice();
		await run('issue_invoice', { invoiceId });
	});

	it('says the invoice was given its new date when the step happened, posting each journal once', async () => {
		databaseStepStanding.isAnswerLost = true;
		expect(await redate()).toContain('Invoice INV-6 is now dated 30 Oct 2026 and due 29 Nov 2026');
		expect(journalsOfKind('invoice')).toHaveLength(3);
		expect(heldInvoice()).toEqual(expect.objectContaining({ issue_date: '2026-10-30', due_date: '2026-11-29' }));
	});

	it('says it cannot be told when the step did not happen, so the person reads the invoice first', async () => {
		databaseStepStanding.refusal = { message: 'canceling statement due to lock timeout' };
		expect(await redate()).toContain('It could not be told whether invoice INV-6 was dated 30 Oct 2026');
		expect(heldInvoice().issue_date).toBe('2026-11-01');
	});

	it('changes nothing when the invoice is emailed while its date is being changed', async () => {
		meanwhile(async () => {
			ledgerTables.books_invoice_sendings = [{ id: 'sent-1', invoice_id: invoiceId, sent_to: 'a@example.com', delivery: 'sent', sent_by: null, sent_at: '2026-12-05T09:00:00Z' }];
		});
		expect(await redate()).toContain('Nothing was posted. Invoice INV-6 stopped being the issued invoice that was read');
		expect(journalsOfKind('invoice')).toHaveLength(1);
		expect(ledgerTables.books_invoice_date_changes ?? []).toEqual([]);
	});
});
