import type { ChecklistWording, QuestionsWording } from './checklistWordingType';
import type { ExpensesWording } from './expensesWordingType';
import type { GrossStatusWording } from './grossStatusWordingType';
import type { InvoiceWording } from './invoiceWordingType';
import type { ItemsWording } from './itemWordingType';
import type { MakingTaxDigitalWording } from './makingTaxDigitalWordingType';
import type { RefundWording } from './refundWordingType';
import type { ShellWording } from './shellWordingType';
import type { StatementsWording } from './statementsWordingType';

export type TradeReadyWording = {
	shell: ShellWording;
	refund: RefundWording;
	questions: QuestionsWording;
	checklist: ChecklistWording;
	items: ItemsWording;
	expenses: ExpensesWording;
	grossStatus: GrossStatusWording;
	makingTaxDigital: MakingTaxDigitalWording;
	invoice: InvoiceWording;
	statements: StatementsWording;
};
