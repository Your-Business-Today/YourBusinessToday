import type { ChecklistWording, QuestionsWording } from './checklistWordingType';
import type { ExpensesWording } from './expensesWordingType';
import type { GrossStatusWording } from './grossStatusWordingType';
import type { InvoiceWording } from './invoiceWordingType';
import type { ItemsWording } from './itemWordingType';
import type { MakingTaxDigitalWording } from './makingTaxDigitalWordingType';
import type { RefundWording } from './refundWordingType';
import type { KeyDatesWording } from './keyDatesWordingType';
import type { SetUpWording } from './setUpWordingType';
import type { ShellWording } from './shellWordingType';
import type { StatementsWording } from './statementsWordingType';
import type { WhoToCallWording } from './whoToCallWordingType';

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
	setUp: SetUpWording;
	keyDates: KeyDatesWording;
	whoToCall: WhoToCallWording;
};
