import { describe, expect, it } from 'vitest';
import type { JournalKind } from '../journalKinds';
import type { LedgerAccountType } from '../ledgerAccountTypes';
import type { VatEntry } from './vatEntry';
import { vatReturnBoxesOf } from './vatReturnBoxes';

type Account = { code: string; type: LedgerAccountType };
const debtors: Account = { code: '1100', type: 'asset' };
const bank: Account = { code: '1200', type: 'asset' };
const reclaimable: Account = { code: '1400', type: 'asset' };
const creditors: Account = { code: '2100', type: 'liability' };
const owed: Account = { code: '2250', type: 'liability' };
const sales: Account = { code: '4000', type: 'income' };
const materials: Account = { code: '5000', type: 'expense' };

function line(journalKind: JournalKind, account: Account, debit: number, credit: number): VatEntry {
	const { code, type } = account;
	const accountFields = { accountId: `account-${code}`, accountCode: code, accountName: code, accountType: type };
	return { journalDate: '2026-11-01', journalKind, ...accountFields, costCentreId: null, debit, credit };
}

const standardSale = [line('invoice', debtors, 1200.6, 0), line('invoice', sales, 0, 1000.5), line('invoice', owed, 0, 200.1)];
const reverseChargeSale = [line('invoice', debtors, 5000, 0), line('invoice', sales, 0, 5000)];
const refundedSale = [line('invoice', debtors, 120, 0), line('invoice', sales, 0, 100), line('invoice', owed, 0, 20)];
const itsRefund = [line('invoice_refund', sales, 100, 0), line('invoice_refund', owed, 20, 0), line('invoice_refund', bank, 0, 120)];
const standardBill = [line('expense', materials, 300, 0), line('expense', reclaimable, 60, 0), line('expense', creditors, 0, 360)];
const reverseChargeBill = [
	line('expense', materials, 2000, 0),
	line('expense', reclaimable, 400, 0),
	line('expense', creditors, 0, 2000),
	line('expense', owed, 0, 400)
];
const hmrcPaid = [line('manual', owed, 500, 0), line('manual', bank, 0, 500)];
const billPaid = [line('expense_payment', creditors, 360, 0), line('expense_payment', bank, 0, 360)];

describe('the nine boxes of a quarter', () => {
	it('match the hand calculation of its sales, bills and reverse charges', () => {
		const quarter = [...standardSale, ...reverseChargeSale, ...refundedSale, ...itsRefund, ...standardBill, ...reverseChargeBill, ...hmrcPaid, ...billPaid];
		expect(vatReturnBoxesOf(quarter)).toEqual({
			vatDueSales: 600.1,
			vatDueAcquisitions: 0,
			totalVatDue: 600.1,
			vatReclaimedCurrPeriod: 460,
			netVatDue: 140.1,
			totalValueSalesExVat: 6000,
			totalValuePurchasesExVat: 2300,
			totalValueGoodsSuppliedExVat: 0,
			totalAcquisitionsExVat: 0,
			isRefundDue: false
		});
	});

	it('show HMRC owing a refund when more was reclaimed than charged', () => {
		const boxes = vatReturnBoxesOf(standardBill);
		expect(boxes.netVatDue).toBe(60);
		expect(boxes.isRefundDue).toBe(true);
	});

	it('read nought, never minus nought, when nothing was sold or bought', () => {
		expect(Object.is(vatReturnBoxesOf([]).vatReclaimedCurrPeriod, 0)).toBe(true);
	});
});
