import type { TradeReadyWording } from '../tradeReadyWording';
import { englishChecklistWording } from './englishChecklistWording';
import { englishDeadlineItems } from './englishDeadlineItems';
import { englishExpensesWording } from './englishExpensesWording';
import { englishOnSiteItems } from './englishOnSiteItems';
import { englishPaidRightItems } from './englishPaidRightItems';
import { englishQuestionsWording } from './englishQuestionsWording';
import { englishRefundWording } from './englishRefundWording';
import { englishSavingItems } from './englishSavingItems';
import { englishShellWording } from './englishShellWording';

export const englishWording: TradeReadyWording = {
	shell: englishShellWording,
	refund: englishRefundWording,
	questions: englishQuestionsWording,
	checklist: englishChecklistWording,
	items: { ...englishPaidRightItems, ...englishSavingItems, ...englishDeadlineItems, ...englishOnSiteItems },
	expenses: englishExpensesWording
};
