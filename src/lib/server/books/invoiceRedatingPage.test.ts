import '$lib/server/mcp/actions/booksJewelMocks';
import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it } from 'vitest';
import { ledgerTables } from '$lib/server/mcp/actions/booksLedgerDatabase.fixture';
import { nigelAccountId } from '$lib/server/mcp/actions/booksLedgerCalls.fixture';
import { heldInvoice, holdDraftInvoice, invoiceId, ledgerSupabase, organisationId, runOnTheLedger as run } from '$lib/server/mcp/actions/booksInvoicePostingWorld.fixture';
import { readInvoiceRedating, redateInvoiceFromForm } from './invoiceRedatingPage';

const supabase = ledgerSupabase as unknown as SupabaseClient;

function formWith(newIssueDate: string): FormData {
	const form = new FormData();
	form.set('newIssueDate', newIssueDate);
	return form;
}

describe('the invoice page’s Change date and history', () => {
	beforeEach(() => holdDraftInvoice());

	it('offers no Change date on a draft, and offers it once the invoice is issued, from the month after the close', async () => {
		expect(await readInvoiceRedating(supabase, organisationId, invoiceId)).toEqual({ canChangeDate: false, earliestNewDate: '', dateChanges: [] });
		await run('issue_invoice', { invoiceId });
		ledgerTables.books_month_closes = [{ closed_to_month: '2026-09-01', closed_by_name: 'James', closed_at: '2026-10-01T09:00:00Z' }];
		expect(await readInvoiceRedating(supabase, organisationId, invoiceId)).toEqual(expect.objectContaining({ canChangeDate: true, earliestNewDate: '2026-10-01' }));
	});

	it('changes the date in the person’s name and lists the change, then offers no Change date once it has been emailed', async () => {
		await run('issue_invoice', { invoiceId });
		expect(await redateInvoiceFromForm(supabase, organisationId, invoiceId, formWith('2026-10-30'), nigelAccountId)).toEqual({
			redateMessage: 'Invoice INV-6 is now dated 30 Oct 2026 and due 29 Nov 2026.'
		});
		ledgerTables.books_invoice_sendings = [{ id: 'sent-1', invoice_id: invoiceId, sent_to: 'a@example.com', delivery: 'sent', sent_by: null, sent_at: '2026-11-01T09:00:00Z' }];
		const redating = await readInvoiceRedating(supabase, organisationId, invoiceId);
		expect(redating.canChangeDate).toBe(false);
		expect(redating.dateChanges).toEqual([expect.objectContaining({ previousIssueDate: '2026-11-01', newIssueDate: '2026-10-30', changedByName: 'Nigel' })]);
	});

	it('shows the refusal beside the form, changing nothing', async () => {
		const refused = await redateInvoiceFromForm(supabase, organisationId, invoiceId, formWith('2026-10-30'), nigelAccountId);
		expect(refused).toEqual(expect.objectContaining({ status: 400, data: { message: 'Invoice INV-6 is draft; only an issued invoice is given a new date.' } }));
		expect(heldInvoice().issue_date).toBe('2026-11-01');
	});
});
