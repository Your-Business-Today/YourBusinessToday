import { SystemAccounts } from '../systemAccounts';
import { LedgerAccountTypes } from '../ledgerAccountTypes';
import { fromPence, toPence } from '../money';
import { vatPurchaseKinds, vatReturnKinds, vatSaleKinds, type VatEntry } from './vatEntry';

/** The nine boxes of a VAT return, named as HMRC's Making Tax Digital API names them, and whether HMRC owes the refund. */
export type VatReturnBoxes = {
	vatDueSales: number;
	vatDueAcquisitions: number;
	totalVatDue: number;
	vatReclaimedCurrPeriod: number;
	netVatDue: number;
	totalValueSalesExVat: number;
	totalValuePurchasesExVat: number;
	totalValueGoodsSuppliedExVat: number;
	totalAcquisitionsExVat: number;
	isRefundDue: boolean;
};

const penceInPound = 100;
const noAcquisitionsFromTheEu = 0;
const nothing = 0;
const { vatOwed, vatReclaimable } = SystemAccounts;

/**
 * The boxes worked from the period's ledger under the standard scheme: VAT owed on sales and under the reverse charge
 * (box 1), VAT reclaimed on purchases (box 4), and the sales and purchases before VAT in whole pounds (boxes 6 and 7).
 * Northern Ireland's goods with the EU (boxes 2, 8 and 9) are not traded, so they are nought. Paying HMRC, manual
 * journals and month end are not sales or purchases, so they are left out.
 */
export function vatReturnBoxesOf(periodEntries: VatEntry[]): VatReturnBoxes {
	const entries = periodEntries.filter((entry) => vatReturnKinds.includes(entry.journalKind));
	const vatDueSalesPence = creditsLessDebits(entries.filter((entry) => entry.accountCode === vatOwed.code));
	const reclaimedPence = debitsLessCredits(entries.filter((entry) => entry.accountCode === vatReclaimable.code));
	const totalVatDuePence = vatDueSalesPence + noAcquisitionsFromTheEu;
	const balancePence = totalVatDuePence - reclaimedPence;
	return {
		vatDueSales: fromPence(vatDueSalesPence),
		vatDueAcquisitions: noAcquisitionsFromTheEu,
		totalVatDue: fromPence(totalVatDuePence),
		vatReclaimedCurrPeriod: fromPence(reclaimedPence),
		netVatDue: fromPence(Math.abs(balancePence)),
		totalValueSalesExVat: wholePounds(creditsLessDebits(entries.filter(isSaleBeforeVat))),
		totalValuePurchasesExVat: wholePounds(debitsOf(entries.filter(isPurchaseBeforeVat))),
		totalValueGoodsSuppliedExVat: noAcquisitionsFromTheEu,
		totalAcquisitionsExVat: noAcquisitionsFromTheEu,
		isRefundDue: balancePence < nothing
	};
}

function isSaleBeforeVat(entry: VatEntry): boolean {
	const isIncome = entry.accountType === LedgerAccountTypes.income;
	return isIncome && vatSaleKinds.includes(entry.journalKind);
}

function isPurchaseBeforeVat(entry: VatEntry): boolean {
	const isVatAccount = entry.accountCode === vatReclaimable.code;
	return !isVatAccount && vatPurchaseKinds.includes(entry.journalKind);
}

function creditsLessDebits(entries: VatEntry[]): number {
	return entries.reduce((total, entry) => total + toPence(entry.credit) - toPence(entry.debit), nothing);
}

function debitsLessCredits(entries: VatEntry[]): number {
	return entries.reduce((total, entry) => total + toPence(entry.debit) - toPence(entry.credit), nothing);
}

function debitsOf(entries: VatEntry[]): number {
	return entries.reduce((total, entry) => total + toPence(entry.debit), nothing);
}

function wholePounds(pence: number): number {
	return Math.trunc(pence / penceInPound);
}
