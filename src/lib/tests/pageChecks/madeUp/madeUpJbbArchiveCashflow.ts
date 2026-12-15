import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { madeUpFinancialsTables } from './madeUpJbbArchiveFinancials';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const madeUpCashflowTables: MadeUpExport = {
	XeroLedgerLines: [
		{
			XeroLedgerLineId: 'mu-fin-ledger-1',
			ProjectId: alderRowId,
			CostCenterCode: 'MU-BRK',
			Net: '300.0000',
			Tax: '60.0000',
			AllocationStatus: '1',
			Type: 'ACCPAY',
			ContactName: 'Made-up Timber Merchants',
			InvoiceNumber: 'MU-INV-7',
			Date: '2026-09-08',
			InvoiceTotal: '360.0000',
			AmountDue: '360.0000',
			InvoiceStatus: 'AUTHORISED'
		}
	],
	ValuationInvoices: [{ ValuationInvoiceId: 'mu-cash-invoice-1', ProjectId: alderRowId, Status: '2', Number: '1', Amount: '5000.0000', AmountPaid: '5000.0000', DepositCredited: '0.0000' }],
	ProjectRetentions: [
		{ ProjectId: alderRowId, RetentionPercent: '5', CompletionReleasePercent: '2.5', DefectsPeriodMonths: '12', PracticalCompletionAt: '2027-03-31' }
	],
	VariationOrderQuotes: [
		{ VariationOrderQuoteId: 'mu-cash-variation-1', ProjectId: alderRowId, Status: '1', Number: '3', Title: 'Made-up porch canopy', EstimatedValue: '1800.0000' }
	]
};

/** A made-up export of Alder Row with one invoice paid, a supplier bill unpaid, retention terms set and one variation with the client. */
export function jbbArchiveCashflowHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpFinancialsTables, ...madeUpCashflowTables }, []);
}
