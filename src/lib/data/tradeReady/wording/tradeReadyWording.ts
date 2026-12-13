import type { ChecklistWording, QuestionsWording } from './checklistWordingType';
import type { ItemsWording } from './itemWordingType';
import type { RefundWording } from './refundWordingType';
import type { ShellWording } from './shellWordingType';

export type TradeReadyWording = {
	shell: ShellWording;
	refund: RefundWording;
	questions: QuestionsWording;
	checklist: ChecklistWording;
	items: ItemsWording;
};
