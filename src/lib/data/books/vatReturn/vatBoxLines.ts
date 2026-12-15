import { formatPoundsAndPence } from '../money';
import type { VatReturnBoxes } from './vatReturnBoxes';

/** One box of the return as HMRC numbers and names it, with its figure as the books show it. */
export type VatBoxLine = { box: number; label: string; figure: string };

const wholePounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

/** The nine boxes in HMRC's order, VAT to the penny and values before VAT in whole pounds; box 5 says who pays whom. */
export function vatBoxLinesOf(boxes: VatReturnBoxes): VatBoxLine[] {
	const balance = boxes.isRefundDue ? 'HMRC owes the refund' : 'payable to HMRC';
	const labelled: [string, string][] = [
		['VAT due on sales and other outputs', formatPoundsAndPence(boxes.vatDueSales)],
		['VAT due on acquisitions from the EU', formatPoundsAndPence(boxes.vatDueAcquisitions)],
		['Total VAT due', formatPoundsAndPence(boxes.totalVatDue)],
		['VAT reclaimed on purchases', formatPoundsAndPence(boxes.vatReclaimedCurrPeriod)],
		['Net VAT', `${formatPoundsAndPence(boxes.netVatDue)}, ${balance}`],
		['Total sales before VAT', wholePounds.format(boxes.totalValueSalesExVat)],
		['Total purchases before VAT', wholePounds.format(boxes.totalValuePurchasesExVat)],
		['Goods supplied to the EU', wholePounds.format(boxes.totalValueGoodsSuppliedExVat)],
		['Goods acquired from the EU', wholePounds.format(boxes.totalAcquisitionsExVat)]
	];
	return labelled.map(([label, figure], index) => ({ box: index + 1, label, figure }));
}

/** What the return comes to in a few words: the net VAT and which way it goes. */
export function vatNetWords(boxes: VatReturnBoxes): string {
	const net = formatPoundsAndPence(boxes.netVatDue);
	return boxes.isRefundDue ? `${net} refund due from HMRC` : `${net} paid to HMRC`;
}
