import type { LedgerEntry } from '../ledgerEntry';
import { ExpenseJournalKinds, InvoiceJournalKinds, type JournalKind } from '../journalKinds';

/** One posted journal line in a VAT period, with the kind of the journal that posted it. */
export type VatEntry = LedgerEntry & { journalKind: JournalKind };

/** The journals that charge or take back VAT on a sale: an invoice issued, voided or refunded. */
export const vatSaleKinds: readonly JournalKind[] = [InvoiceJournalKinds.issue, InvoiceJournalKinds.void, InvoiceJournalKinds.refund];

/** The journals that reclaim VAT on a purchase: a supplier's bill or expense recorded. */
export const vatPurchaseKinds: readonly JournalKind[] = [ExpenseJournalKinds.record];

/** Every kind of journal a VAT return reads; a payment to or from HMRC, a manual journal or month end is not one. */
export const vatReturnKinds: readonly JournalKind[] = [...vatSaleKinds, ...vatPurchaseKinds];
