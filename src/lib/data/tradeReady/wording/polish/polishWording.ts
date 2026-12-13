import type { TradeReadyWording } from '../tradeReadyWording';
import { polishChecklistWording } from './polishChecklistWording';
import { polishDeadlineItems } from './polishDeadlineItems';
import { polishExpensesWording } from './polishExpensesWording';
import { polishGrossStatusWording } from './polishGrossStatusWording';
import { polishInvoiceWording } from './polishInvoiceWording';
import { polishKeyDatesWording } from './polishKeyDatesWording';
import { polishMakingTaxDigitalWording } from './polishMakingTaxDigitalWording';
import { polishOnSiteItems } from './polishOnSiteItems';
import { polishPaidRightItems } from './polishPaidRightItems';
import { polishQuestionsWording } from './polishQuestionsWording';
import { polishRefundWording } from './polishRefundWording';
import { polishSavingItems } from './polishSavingItems';
import { polishSetUpWording } from './polishSetUpWording';
import { polishShellWording } from './polishShellWording';
import { polishStatementsWording } from './polishStatementsWording';
import { polishWhoToCallWording } from './polishWhoToCallWording';
import { polishAccountWording } from './polishAccountWording';

export const polishWording: TradeReadyWording = {
	shell: polishShellWording,
	refund: polishRefundWording,
	questions: polishQuestionsWording,
	checklist: polishChecklistWording,
	items: { ...polishPaidRightItems, ...polishSavingItems, ...polishDeadlineItems, ...polishOnSiteItems },
	expenses: polishExpensesWording,
	grossStatus: polishGrossStatusWording,
	makingTaxDigital: polishMakingTaxDigitalWording,
	invoice: polishInvoiceWording,
	statements: polishStatementsWording,
	setUp: polishSetUpWording,
	keyDates: polishKeyDatesWording,
	whoToCall: polishWhoToCallWording,
	account: polishAccountWording
};
