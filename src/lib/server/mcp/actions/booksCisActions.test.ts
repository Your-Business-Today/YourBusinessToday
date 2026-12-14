import './booksJewelStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import { accountIdOfCode, journalsOfKind, postedLines, runOnTheLedger as run } from './booksInvoicePostingWorld.fixture';
import { expenseId, holdUnpaidHosting } from './booksExpenseWorld.fixture';

const subcontractorId = '00000000-0000-4000-8000-00000000b001';
const registration = { supplierId: subcontractorId, uniqueTaxpayerReference: '1234567890', verificationNumber: 'V1234567890', deductionStatus: 'net', verifiedOn: '2026-11-02' };

function holdBrickworkBill(): void {
	holdUnpaidHosting();
	Object.assign(ledgerTables.books_expenses[0], { supplier: 'Harbour Brickwork', description: 'Garden wall', amount: 1000 });
	ledgerTables.books_suppliers = [{ id: subcontractorId, name: 'Harbour Brickwork', supplier_group: 'subcontractors', email: '' }];
	ledgerTables.books_cis_subcontractors = [];
	ledgerTables.books_cis_deductions = [];
	ledgerTables.books_bills = [];
}

describe('a subcontractor’s CIS standing on the register', () => {
	beforeEach(() => {
		booksStanding.switchedOn = ['books'];
		holdBrickworkBill();
	});

	it('is kept as HMRC gave it, and shown with the supplier', async () => {
		expect(await run('keep_cis_subcontractor', registration)).toBe(
			"Kept Harbour Brickwork's CIS Net, 20%, verified 2 Nov 2026, UTR 1234567890, verification V1234567890."
		);
		expect(await run('read_supplier', { supplierId: subcontractorId })).toContain('CIS Net, 20%, verified 2 Nov 2026');
	});

	it('is refused with the field named when the UTR is not ten digits', async () => {
		expect(await run('keep_cis_subcontractor', { ...registration, uniqueTaxpayerReference: '123' })).toBe(
			'Nothing was saved. uniqueTaxpayerReference is the 10 digits of the subcontractor’s UTR, with no spaces.'
		);
	});
});

describe('CIS taken off a subcontractor’s bill', () => {
	beforeEach(() => {
		booksStanding.switchedOn = ['books'];
		holdBrickworkBill();
	});

	it('is refused while the subcontractor has no CIS status', async () => {
		expect(await run('take_cis_on_bill', { expenseId, labour: 800 })).toBe(
			'Nothing was saved. Harbour Brickwork has no CIS status on the supplier register, so no CIS can be taken from it; keep_cis_subcontractor keeps its status first.'
		);
	});

	it('is worked on the labour alone at the status rate, and refuses more labour than the bill', async () => {
		await run('keep_cis_subcontractor', registration);
		expect(await run('take_cis_on_bill', { expenseId, labour: 800 })).toBe(
			'The £1,000.00 bill before VAT from Harbour Brickwork splits into labour £800.00, materials £200.00; £160.00 CIS at Net, 20% is taken off the labour when it is paid.'
		);
		expect(await run('take_cis_on_bill', { expenseId, labour: 1000.01 })).toBe(
			"Nothing was saved. labour is at most the bill's amount before VAT, 1000; the rest of it is the bill's materials."
		);
	});

	it('is posted to CIS owed to HMRC when the bill is paid, and the subcontractor is paid the rest', async () => {
		await run('keep_cis_subcontractor', registration);
		await run('take_cis_on_bill', { expenseId, labour: 800 });
		await run('pay_expense', { expenseId, paidOn: '2026-12-10' });
		const [payment] = journalsOfKind('expense_payment');
		expect(postedLines(payment.id)).toEqual([
			{ accountId: accountIdOfCode('2100'), costCentreId: null, debit: 1000, credit: 0 },
			{ accountId: accountIdOfCode('1200'), costCentreId: null, debit: 0, credit: 840 },
			{ accountId: accountIdOfCode('2260'), costCentreId: null, debit: 0, credit: 160 }
		]);
		expect(await run('take_cis_on_bill', { expenseId, labour: 700 })).toContain('is paid already');
	});

	it('lists the payment on the subcontractor’s statement for the tax month it was paid in', async () => {
		await run('keep_cis_subcontractor', registration);
		await run('take_cis_on_bill', { expenseId, labour: 800 });
		await run('pay_expense', { expenseId, paidOn: '2026-12-10' });
		const statement = await run('read_cis_statement', { supplierId: subcontractorId, taxMonth: '2027-01' });
		expect(statement).toContain('tax month 6 Dec 2026 to 5 Jan 2027');
		expect(statement).toContain('- Paid 10 Dec 2026 (Garden wall): gross £1,000.00, materials £200.00, labour £800.00, CIS deducted £160.00, paid £840.00');
		expect(await run('read_cis_statement', { supplierId: subcontractorId, taxMonth: '2026-12' })).toContain('No payment was made to Harbour Brickwork in the tax month.');
	});

	it('is worked on the bill before its VAT, and the subcontractor is still paid the VAT', async () => {
		Object.assign(ledgerTables.books_expenses[0], { amount: 1200, vat_rate: 'standard', vat_percent: 20, vat_amount: 200 });
		await run('keep_cis_subcontractor', registration);
		expect(await run('take_cis_on_bill', { expenseId, labour: 1000.01 })).toContain("labour is at most the bill's amount before VAT, 1000;");
		expect(await run('take_cis_on_bill', { expenseId, labour: 800 })).toContain('The £1,000.00 bill before VAT from Harbour Brickwork splits into labour £800.00, materials £200.00');
		await run('pay_expense', { expenseId, paidOn: '2026-12-10' });
		const statement = await run('read_cis_statement', { supplierId: subcontractorId, taxMonth: '2027-01' });
		expect(statement).toContain('gross £1,000.00, materials £200.00, labour £800.00, CIS deducted £160.00, paid £1,040.00');
	});

	it('is worked on the whole bill when its VAT is reverse charged, as the subcontractor is owed no VAT', async () => {
		Object.assign(ledgerTables.books_expenses[0], { amount: 1000, vat_rate: 'reverse_standard', vat_percent: 0, vat_amount: 200 });
		await run('keep_cis_subcontractor', registration);
		expect(await run('take_cis_on_bill', { expenseId, labour: 1000 })).toContain('The £1,000.00 bill before VAT from Harbour Brickwork splits into labour £1,000.00, materials £0.00');
	});
});
