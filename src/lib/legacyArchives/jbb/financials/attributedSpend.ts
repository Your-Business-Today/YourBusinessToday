import { CodeSums } from './codeSums';
import type { FinancialsExport } from './financialsExport';
import { apportion, codeTotalsByOrder } from './workOrderApportionment';
import { workOrderSlicesOf } from './workOrderSlices';

/** Spend on each centre once linked work order spend follows its order's codes, and the spend no order accounts for. */
export interface AttributedSpend {
	actual: CodeSums;
	nonWorkOrder: CodeSums;
}

/** Moves each linked slice from the invoice's centre onto its order's codes, after taking it out of the non-work-order spend. */
export function attributedSpendOf(kept: FinancialsExport, invoicedSpend: CodeSums): AttributedSpend {
	const slices = workOrderSlicesOf(kept);
	const nonWorkOrder = invoicedSpend.copy();
	for (const slice of slices) nonWorkOrder.add(slice.invoiceCode, -slice.amount);
	const actual = invoicedSpend.copy();
	const orderCodes = codeTotalsByOrder(kept);
	for (const slice of slices) {
		const codeTotals = orderCodes.get(slice.workOrderId);
		if (codeTotals === undefined) continue;
		actual.add(slice.invoiceCode, -slice.amount);
		for (const { code, share } of apportion(slice.amount, codeTotals)) actual.add(code, share);
	}
	return { actual, nonWorkOrder };
}
