import type { VatReturnBoxes } from '$lib/data/books/vatReturn/vatReturnBoxes';
import type { FiledVatReturn } from './filedVatReturns';

type Money = number | string;

/** A row of books_vat_returns (migration 0442), its boxes named as HMRC's Making Tax Digital API names them. */
export type FiledVatReturnRow = {
	id: string;
	period_start: string;
	period_end: string;
	vat_due_sales: Money;
	vat_due_acquisitions: Money;
	total_vat_due: Money;
	vat_reclaimed_curr_period: Money;
	net_vat_due: Money;
	total_value_sales_ex_vat: Money;
	total_value_purchases_ex_vat: Money;
	total_value_goods_supplied_ex_vat: Money;
	total_acquisitions_ex_vat: Money;
	filed_by_account_id: string | null;
	filed_at: string;
};

export function fromFiledVatReturnRow(row: FiledVatReturnRow): FiledVatReturn {
	return {
		id: row.id,
		periodStart: row.period_start,
		periodEnd: row.period_end,
		boxes: boxesOfRow(row),
		filedByAccountId: row.filed_by_account_id,
		filedAt: row.filed_at
	};
}

function boxesOfRow(row: FiledVatReturnRow): VatReturnBoxes {
	const totalVatDue = Number(row.total_vat_due);
	const reclaimed = Number(row.vat_reclaimed_curr_period);
	return {
		vatDueSales: Number(row.vat_due_sales),
		vatDueAcquisitions: Number(row.vat_due_acquisitions),
		totalVatDue,
		vatReclaimedCurrPeriod: reclaimed,
		netVatDue: Number(row.net_vat_due),
		totalValueSalesExVat: Number(row.total_value_sales_ex_vat),
		totalValuePurchasesExVat: Number(row.total_value_purchases_ex_vat),
		totalValueGoodsSuppliedExVat: Number(row.total_value_goods_supplied_ex_vat),
		totalAcquisitionsExVat: Number(row.total_acquisitions_ex_vat),
		isRefundDue: reclaimed > totalVatDue
	};
}

/** The boxes as the filing function takes them, named as the table's columns. */
export function boxColumnsOf(boxes: VatReturnBoxes): Record<string, number> {
	return {
		vat_due_sales: boxes.vatDueSales,
		vat_due_acquisitions: boxes.vatDueAcquisitions,
		total_vat_due: boxes.totalVatDue,
		vat_reclaimed_curr_period: boxes.vatReclaimedCurrPeriod,
		net_vat_due: boxes.netVatDue,
		total_value_sales_ex_vat: boxes.totalValueSalesExVat,
		total_value_purchases_ex_vat: boxes.totalValuePurchasesExVat,
		total_value_goods_supplied_ex_vat: boxes.totalValueGoodsSuppliedExVat,
		total_acquisitions_ex_vat: boxes.totalAcquisitionsExVat
	};
}
