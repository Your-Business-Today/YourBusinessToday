import type { VatReturnBoxes } from '../vatReturn/vatReturnBoxes';

/** The words HMRC requires the person to agree to before a return is sent, shown beside the box they tick. */
export const vatDeclarationWording =
	'When you submit this VAT information you are making a legal declaration that the information is true and complete. ' +
	'A false declaration can result in prosecution.';

/** The name of the box the person ticks to agree the declaration, as the page's form and the connector action both call it. */
export const declarationFieldName = 'isDeclarationAgreed';

/** How HMRC says the balance will move: by its Direct Debit, or into the bank account it holds for a refund. */
export const VatPaymentIndicator = { directDebit: 'DD', bank: 'BANK' } as const;
export type VatPaymentIndicator = (typeof VatPaymentIndicator)[keyof typeof VatPaymentIndicator];

/** HMRC's receipt for a return it accepted, as books_vat_submissions keeps it beside the filed return (migration 0500). */
export type VatSubmissionReceipt = {
	processingDate: string;
	formBundleNumber: string;
	chargeRefNumber: string | null;
	paymentIndicator: VatPaymentIndicator | null;
};

export const vatReceiptLimits = { longestFormBundleNumber: 20, longestChargeRefNumber: 16 } as const;

/** The return as HMRC's VAT API takes it: the period key of the open obligation, the nine boxes, and the declaration agreed. */
export function vatReturnDeclarationOf(periodKey: string, boxes: VatReturnBoxes): Record<string, string | number | boolean> {
	return {
		periodKey,
		vatDueSales: boxes.vatDueSales,
		vatDueAcquisitions: boxes.vatDueAcquisitions,
		totalVatDue: boxes.totalVatDue,
		vatReclaimedCurrPeriod: boxes.vatReclaimedCurrPeriod,
		netVatDue: boxes.netVatDue,
		totalValueSalesExVAT: boxes.totalValueSalesExVat,
		totalValuePurchasesExVAT: boxes.totalValuePurchasesExVat,
		totalValueGoodsSuppliedExVAT: boxes.totalValueGoodsSuppliedExVat,
		totalAcquisitionsExVAT: boxes.totalAcquisitionsExVat,
		finalised: true
	};
}

export type HmrcReceipt = { processingDate?: unknown; formBundleNumber?: unknown; chargeRefNumber?: unknown; paymentIndicator?: unknown };
const paymentIndicators: string[] = Object.values(VatPaymentIndicator);

/** HMRC's receipt, or why it cannot be kept: HMRC's answer is checked like any other input before it is stored. */
export function vatReceiptFromHmrc(given: HmrcReceipt): VatSubmissionReceipt | string {
	const { processingDate, formBundleNumber, chargeRefNumber, paymentIndicator } = given;
	const isDated = typeof processingDate === 'string' && !Number.isNaN(Date.parse(processingDate));
	if (!isDated) return 'HMRC gave no processing date with its receipt.';
	const { longestFormBundleNumber, longestChargeRefNumber } = vatReceiptLimits;
	const isBundleKept = typeof formBundleNumber === 'string' && formBundleNumber.length > 0 && formBundleNumber.length <= longestFormBundleNumber;
	if (!isBundleKept) return `HMRC gave a form bundle number that is not 1 to ${longestFormBundleNumber} characters.`;
	const charge = typeof chargeRefNumber === 'string' ? chargeRefNumber : null;
	if (charge !== null && charge.length > longestChargeRefNumber) return `HMRC gave a charge reference longer than ${longestChargeRefNumber} characters.`;
	const indicator = typeof paymentIndicator === 'string' && paymentIndicators.includes(paymentIndicator) ? (paymentIndicator as VatPaymentIndicator) : null;
	return { processingDate, formBundleNumber, chargeRefNumber: charge, paymentIndicator: indicator };
}

const notSentFromYbt = 'Not sent from YBT';

/** Where a filed return stands with HMRC, in words: its form bundle number when YBT sent it, or that YBT did not. */
export function receiptWordsOf(receipt: VatSubmissionReceipt | null): string {
	if (receipt === null) return notSentFromYbt;
	const { formBundleNumber, chargeRefNumber } = receipt;
	const charge = chargeRefNumber === null ? '' : `, charge reference ${chargeRefNumber}`;
	return `Sent to HMRC, form bundle ${formBundleNumber}${charge}`;
}
