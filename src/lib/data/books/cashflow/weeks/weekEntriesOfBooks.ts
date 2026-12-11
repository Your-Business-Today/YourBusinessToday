import { CashflowDirections } from '../cashflowItem';
import { receiptsGroup, type CashflowGroup } from './cashflowGroups';
import { entryRecordKinds, isWithin, type WeekEntry, type WeeksSpan } from './weekEntry';

const [invoiceRecord, billRecord] = entryRecordKinds;

/** An issued invoice still owed, as the grid reads it: whose, its number, when it falls due, what is owed and its cost centre. */
export type InvoiceToWeek = { invoiceId: string; printedNumber: string; customerName: string; dueDate: string; owed: number; costCentreId: string | null };

/** An unpaid bill as the grid reads it: from whom, for what, when it falls due, how much, the supplier's group and its cost centre. */
export type BillToWeek = { expenseId: string; supplier: string; description: string; dueOn: string | null; amount: number; group: CashflowGroup; costCentreId: string | null };

/** The day money owed lands: its due day, or the grid's first day when that has passed or there is none, since it is owed now. */
function landingDay(dueOn: string | null, span: WeeksSpan): string {
	const isOwedNow = dueOn === null || dueOn < span.firstDay;
	return isOwedNow ? span.firstDay : (dueOn as string);
}

/** Every invoice still owed as receipts, in the week it falls due, or the first week when it is late. */
export function weekEntriesOfInvoices(invoices: InvoiceToWeek[], span: WeeksSpan): WeekEntry[] {
	return invoices
		.map((invoice) => ({
			day: landingDay(invoice.dueDate, span),
			source: `${invoice.customerName}: ${invoice.printedNumber}`,
			direction: CashflowDirections.moneyIn,
			amount: invoice.owed,
			group: receiptsGroup,
			costCentreId: invoice.costCentreId,
			isProposed: false,
			record: { kind: invoiceRecord, id: invoice.invoiceId }
		}))
		.filter(isWithin(span));
}

/** Every unpaid bill in its supplier's group, in the week it falls due, or the first week when it is late or has no due day. */
export function weekEntriesOfBills(bills: BillToWeek[], span: WeeksSpan): WeekEntry[] {
	return bills
		.map((bill) => ({
			day: landingDay(bill.dueOn, span),
			source: `${bill.supplier}: ${bill.description}`,
			direction: CashflowDirections.moneyOut,
			amount: bill.amount,
			group: bill.group,
			costCentreId: bill.costCentreId,
			isProposed: false,
			record: { kind: billRecord, id: bill.expenseId }
		}))
		.filter(isWithin(span));
}

/** The cost centre an invoice's money is kept against: the one every line shares, or none when lines differ or have none. */
export function sharedCostCentreOf(lineCentres: (string | null)[]): string | null {
	const centres = new Set(lineCentres);
	const isOneCentre = centres.size === 1;
	if (!isOneCentre) return null;
	const [centre] = centres;
	return centre;
}
