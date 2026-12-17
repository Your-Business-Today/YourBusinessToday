import { describe, expect, it } from 'vitest';
import { vatReceiptFromHmrc, vatReturnDeclarationOf } from './vatSubmission';
import { vatLiabilityFromHmrc, vatPaymentFromHmrc } from './vatBalance';

const boxes = {
	vatDueSales: 1200.5,
	vatDueAcquisitions: 0,
	totalVatDue: 1200.5,
	vatReclaimedCurrPeriod: 300.25,
	netVatDue: 900.25,
	totalValueSalesExVat: 6002,
	totalValuePurchasesExVat: 1501,
	totalValueGoodsSuppliedExVat: 0,
	totalAcquisitionsExVat: 0,
	isRefundDue: false
};

describe('a VAT return as HMRC takes it', () => {
	it("names each box as HMRC's API does and declares the return finalised", () => {
		const declaration = vatReturnDeclarationOf('26A2', boxes);
		expect(declaration).toMatchObject({ periodKey: '26A2', netVatDue: 900.25, totalValueSalesExVAT: 6002, finalised: true });
		expect(Object.keys(declaration)).not.toContain('isRefundDue');
	});
});

describe("HMRC's receipt for a return", () => {
	const receipt = { processingDate: '2026-12-17T09:30:47Z', formBundleNumber: '123456789012', chargeRefNumber: 'XM002610011594', paymentIndicator: 'DD' };

	it('is kept as HMRC gives it', () => {
		expect(vatReceiptFromHmrc(receipt)).toEqual(receipt);
	});

	it.each([
		['no processing date', { ...receipt, processingDate: undefined }, 'processing date'],
		['no form bundle number', { ...receipt, formBundleNumber: '' }, 'form bundle number'],
		['a charge reference beyond its length', { ...receipt, chargeRefNumber: 'X'.repeat(17) }, 'charge reference']
	])('is refused with %s', (_case, given, named) => {
		expect(vatReceiptFromHmrc(given)).toContain(named);
	});
});

describe('what HMRC says is owed and paid', () => {
	it('keeps a liability with its period and what is still outstanding', () => {
		const given = { taxPeriod: { from: '2026-04-01', to: '2026-06-30' }, type: 'VAT Return Debit Charge', originalAmount: 900.25, outstandingAmount: 0, due: '2026-08-07' };
		const kept = { periodFrom: '2026-04-01', periodTo: '2026-06-30', chargeType: 'VAT Return Debit Charge', originalAmount: 900.25, outstandingAmount: 0, dueOn: '2026-08-07' };
		expect(vatLiabilityFromHmrc(given)).toEqual(kept);
	});

	it.each([
		['a liability with no period', vatLiabilityFromHmrc({ type: 'VAT', originalAmount: 1 }), 'tax period'],
		['a liability with no amount', vatLiabilityFromHmrc({ taxPeriod: { from: '2026-04-01', to: '2026-06-30' }, type: 'VAT' }), 'amount'],
		['a payment with no amount', vatPaymentFromHmrc({ received: '2026-08-01' }), 'amount']
	])('refuses %s', (_case, refusal, named) => {
		expect(refusal).toContain(named);
	});
});
