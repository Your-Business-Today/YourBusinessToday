import './booksJewelStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import { runOnTheLedger as run } from './booksInvoicePostingWorld.fixture';
import { expenseId, holdUnpaidHosting } from './booksExpenseWorld.fixture';

const subcontractorId = '00000000-0000-4000-8000-00000000b001';
const registration = { supplierId: subcontractorId, uniqueTaxpayerReference: '1234567890', verificationNumber: 'V1234567890', deductionStatus: 'net', verifiedOn: '2026-10-02' };

async function payBrickworkBillOn(paidOn: string): Promise<string> {
	holdUnpaidHosting();
	Object.assign(ledgerTables.books_expenses[0], { supplier: 'Harbour Brickwork', description: 'Garden wall', amount: 1000 });
	ledgerTables.books_suppliers = [{ id: subcontractorId, name: 'Harbour Brickwork', supplier_group: 'subcontractors', email: '' }];
	Object.assign(ledgerTables, { books_cis_subcontractors: [], books_cis_deductions: [], books_bills: [], books_cis_returns: [], books_cis_contractors: [] });
	ledgerTables.profiles = [{ display_name: 'Nigel Ward' }];
	await run('keep_cis_subcontractor', registration);
	await run('take_cis_on_bill', { expenseId, labour: 800 });
	return run('pay_expense', { expenseId, paidOn });
}

describe('the CIS300 for a tax month', () => {
	beforeEach(() => {
		booksStanding.switchedOn = ['books'];
	});

	it('lists each subcontractor paid in the month with its totals, and what is due to HMRC by the 22nd', async () => {
		await payBrickworkBillOn('2026-11-03');
		const cisReturn = await run('read_cis_return', { taxMonth: '2026-11' });
		expect(cisReturn).toContain("CIS300 return for the tax month 6 Oct 2026 to 5 Nov 2026.");
		expect(cisReturn).toContain('- Harbour Brickwork (CIS Net, 20%, verified 2 Oct 2026, UTR 1234567890, verification V1234567890): gross £1,000.00, materials £200.00, CIS deducted £160.00');
		expect(cisReturn).toContain('CIS due to HMRC: £160.00, by 22 Nov 2026 when paid electronically.');
		expect(cisReturn).toContain('Not yet marked filed; due with HMRC by 19 Nov 2026.');
	});

	it('is a nil return in a month nobody was paid', async () => {
		await payBrickworkBillOn('2026-11-03');
		expect(await run('read_cis_return', { taxMonth: '2026-10' })).toContain('A nil return: no subcontractor was paid in the month.');
		expect(await run('list_cis_returns', {})).toContain('- 6 Oct 2026 to 5 Nov 2026 (2026-11): 1 paid, £160.00 CIS deducted, not marked filed');
	});

	it('is marked filed once the month is over, keeping its totals and locking the month to further CIS payments', async () => {
		await payBrickworkBillOn('2026-11-03');
		expect(await run('mark_cis_return_filed', { taxMonth: '2027-01' })).toBe(
			'Nothing was saved. The tax month 6 Dec 2026 to 5 Jan 2027 has not ended yet, so its return cannot be filed.'
		);
		expect(await run('mark_cis_return_filed', { taxMonth: '2026-11' })).toContain('Marked filed by Nigel Ward');
		expect(ledgerTables.books_cis_returns).toEqual([expect.objectContaining({ tax_month: '2026-11', subcontractor_count: 1, gross: 1000, materials: 200, deduction: 160 })]);
		expect(await run('mark_cis_return_filed', { taxMonth: '2026-11' })).toContain('is marked filed already');
	});

	it('refuses a bill with CIS taken paid into a month marked filed', async () => {
		await payBrickworkBillOn('2026-11-03');
		await run('mark_cis_return_filed', { taxMonth: '2026-10' });
		Object.assign(ledgerTables.books_expenses[0], { paid_on: null, payment_journal_id: null });
		expect(await run('pay_expense', { expenseId, paidOn: '2026-10-03' })).toContain('5 Oct 2026 is marked filed, so no bill with CIS taken can be paid into it');
	});

	it('keeps the contractor’s own references, refusing one HMRC would not write', async () => {
		await payBrickworkBillOn('2026-11-03');
		expect(await run('keep_cis_contractor', { employerReference: '123/ab45678', uniqueTaxpayerReference: '9876543210' })).toBe(
			"Kept Jewel Enterprises's CIS references. Employer's reference 123/AB45678; Accounts Office reference not kept yet; UTR 9876543210."
		);
		expect(await run('keep_cis_contractor', { accountsOfficeReference: '123' })).toContain('accountsOfficeReference is 13 characters');
	});
});
