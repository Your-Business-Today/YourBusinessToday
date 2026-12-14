import type { ChecklistAnswers, Trade } from '$lib/data/tradeReady/checklistAnswers';
import type { ExpenseItemId } from '$lib/data/tradeReady/expenses/expenseItems';
import type { InvoiceDraft } from '$lib/data/tradeReady/invoice/invoiceDraft';
import type { BusinessForm, GrossReplies } from '$lib/data/tradeReady/grossStatus/grossStatusAnswers';
import type { NoWorkMonths, StatementEntry } from '$lib/data/tradeReady/statements/statementEntry';
import type { ReadinessTicks } from '$lib/data/tradeReady/makingTaxDigital/readinessSteps';
import type { ItemStatuses } from '$lib/data/tradeReady/checklistRanking';
import { deductionChoices, type DeductionChoice } from '$lib/data/tradeReady/deductionChoices';

export type RememberedRefundCheck = {
	paid: string;
	deductionChoice: DeductionChoice;
	exactDeducted: string;
	isUsingExactDeducted: boolean;
	workCosts: string;
};

export type RememberedExpenses = { trade?: Trade; amounts: Partial<Record<ExpenseItemId, string>>; miles: string };

export type RememberedGrossStatus = { form?: BusinessForm; people: string; turnover: string; replies: GrossReplies };

export type RememberedMakingTaxDigital = { turnover: string; rent: string; taxYear?: string; ticks: ReadinessTicks };

export type RememberedStatements = { entries: StatementEntry[]; noWork: NoWorkMonths };

export type RememberedTradeReady = {
	refundCheck: RememberedRefundCheck;
	expenses: RememberedExpenses;
	grossStatus: RememberedGrossStatus;
	makingTaxDigital: RememberedMakingTaxDigital;
	invoice: Partial<InvoiceDraft>;
	statements: RememberedStatements;
	answers: ChecklistAnswers;
	statuses: ItemStatuses;
};

export const tradeReadyStorageKey = 'ybt-trade-ready';

export const nothingRemembered: RememberedTradeReady = {
	refundCheck: { paid: '', deductionChoice: deductionChoices.registered, exactDeducted: '', isUsingExactDeducted: false, workCosts: '' },
	expenses: { amounts: {}, miles: '' },
	grossStatus: { people: '', turnover: '', replies: {} },
	makingTaxDigital: { turnover: '', rent: '', ticks: {} },
	invoice: {},
	statements: { entries: [], noWork: {} },
	answers: {},
	statuses: {}
};
