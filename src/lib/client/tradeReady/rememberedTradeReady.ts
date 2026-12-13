import type { ChecklistAnswers } from '$lib/data/tradeReady/checklistAnswers';
import type { ItemStatuses } from '$lib/data/tradeReady/checklistRanking';
import { deductionChoices, type DeductionChoice } from '$lib/data/tradeReady/deductionChoices';

export type RememberedRefundCheck = {
	paid: string;
	deductionChoice: DeductionChoice;
	exactDeducted: string;
	isUsingExactDeducted: boolean;
	workCosts: string;
};

export type RememberedTradeReady = {
	refundCheck: RememberedRefundCheck;
	answers: ChecklistAnswers;
	statuses: ItemStatuses;
};

export const tradeReadyStorageKey = 'ybt-trade-ready';

export const nothingRemembered: RememberedTradeReady = {
	refundCheck: { paid: '', deductionChoice: deductionChoices.registered, exactDeducted: '', isUsingExactDeducted: false, workCosts: '' },
	answers: {},
	statuses: {}
};
