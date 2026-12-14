import { LedgerAccountTypes, type LedgerAccountType } from './ledgerAccountTypes';

/** An account the books post to by themselves, by the code and name yourbooks.today gave it. */
export type SystemAccount = { code: string; name: string; accountType: LedgerAccountType };

/**
 * What customers owe on issued invoices, where money arrives and leaves, what is paid up front for months to come,
 * what is owed to suppliers for costs not yet paid, costs incurred but not yet billed, the VAT charged on invoices
 * that is owed to HMRC, the VAT paid on suppliers' bills that HMRC pays back, and the CIS taken off subcontractors'
 * pay until it is paid over to HMRC.
 */
export const SystemAccounts = {
	tradeDebtors: { code: '1100', name: 'Trade debtors', accountType: LedgerAccountTypes.asset },
	bank: { code: '1200', name: 'Bank', accountType: LedgerAccountTypes.asset },
	prepayments: { code: '1300', name: 'Prepayments', accountType: LedgerAccountTypes.asset },
	vatReclaimable: { code: '1400', name: 'VAT reclaimable from HMRC', accountType: LedgerAccountTypes.asset },
	tradeCreditors: { code: '2100', name: 'Trade creditors', accountType: LedgerAccountTypes.liability },
	accruals: { code: '2200', name: 'Accruals', accountType: LedgerAccountTypes.liability },
	vatOwed: { code: '2250', name: 'VAT owed to HMRC', accountType: LedgerAccountTypes.liability },
	cisOwed: { code: '2260', name: 'CIS owed to HMRC', accountType: LedgerAccountTypes.liability }
} as const satisfies Record<string, SystemAccount>;
