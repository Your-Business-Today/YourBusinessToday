import type { TradeReadyWording } from '../tradeReadyWording';
import { romanianChecklistWording } from './romanianChecklistWording';
import { romanianDeadlineItems } from './romanianDeadlineItems';
import { romanianExpensesWording } from './romanianExpensesWording';
import { romanianGrossStatusWording } from './romanianGrossStatusWording';
import { romanianInvoiceWording } from './romanianInvoiceWording';
import { romanianKeyDatesWording } from './romanianKeyDatesWording';
import { romanianMakingTaxDigitalWording } from './romanianMakingTaxDigitalWording';
import { romanianOnSiteItems } from './romanianOnSiteItems';
import { romanianPaidRightItems } from './romanianPaidRightItems';
import { romanianQuestionsWording } from './romanianQuestionsWording';
import { romanianRefundWording } from './romanianRefundWording';
import { romanianSavingItems } from './romanianSavingItems';
import { romanianSetUpWording } from './romanianSetUpWording';
import { romanianShellWording } from './romanianShellWording';
import { romanianStatementsWording } from './romanianStatementsWording';
import { romanianWhoToCallWording } from './romanianWhoToCallWording';
import { romanianAccountWording } from './romanianAccountWording';

export const romanianWording: TradeReadyWording = {
	shell: romanianShellWording,
	refund: romanianRefundWording,
	questions: romanianQuestionsWording,
	checklist: romanianChecklistWording,
	items: { ...romanianPaidRightItems, ...romanianSavingItems, ...romanianDeadlineItems, ...romanianOnSiteItems },
	expenses: romanianExpensesWording,
	grossStatus: romanianGrossStatusWording,
	makingTaxDigital: romanianMakingTaxDigitalWording,
	invoice: romanianInvoiceWording,
	statements: romanianStatementsWording,
	setUp: romanianSetUpWording,
	keyDates: romanianKeyDatesWording,
	whoToCall: romanianWhoToCallWording,
	account: romanianAccountWording
};
