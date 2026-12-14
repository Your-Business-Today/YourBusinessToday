import type { TradeReadyWording } from '../tradeReadyWording';
import { englishChecklistWording } from './englishChecklistWording';
import { englishDeadlineItems } from './englishDeadlineItems';
import { englishExpensesWording } from './englishExpensesWording';
import { englishGrossStatusWording } from './englishGrossStatusWording';
import { englishKeyDatesWording } from './englishKeyDatesWording';
import { englishInvoiceWording } from './englishInvoiceWording';
import { englishMakingTaxDigitalWording } from './englishMakingTaxDigitalWording';
import { englishOnSiteItems } from './englishOnSiteItems';
import { englishPaidRightItems } from './englishPaidRightItems';
import { englishQuestionsWording } from './englishQuestionsWording';
import { englishRefundWording } from './englishRefundWording';
import { englishSavingItems } from './englishSavingItems';
import { englishSetUpWording } from './englishSetUpWording';
import { englishShellWording } from './englishShellWording';
import { englishStatementsWording } from './englishStatementsWording';
import { englishWhoToCallWording } from './englishWhoToCallWording';
import { englishAccountWording } from './englishAccountWording';

export const englishWording: TradeReadyWording = {
	shell: englishShellWording,
	refund: englishRefundWording,
	questions: englishQuestionsWording,
	checklist: englishChecklistWording,
	items: { ...englishPaidRightItems, ...englishSavingItems, ...englishDeadlineItems, ...englishOnSiteItems },
	expenses: englishExpensesWording,
	grossStatus: englishGrossStatusWording,
	makingTaxDigital: englishMakingTaxDigitalWording,
	invoice: englishInvoiceWording,
	statements: englishStatementsWording,
	setUp: englishSetUpWording,
	keyDates: englishKeyDatesWording,
	whoToCall: englishWhoToCallWording,
	account: englishAccountWording
};
