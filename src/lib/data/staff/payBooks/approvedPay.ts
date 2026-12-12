import type { PayPeriod } from '../pay/payPeriod';
import type { PayPostingAmounts } from './payPostingAmounts';

/** A period's newest approved filing as the books read it: the period, the filing and what it comes to account by account. */
export type ApprovedPay = {
	period: PayPeriod;
	payPeriodId: string;
	payDay: string;
	versionId: string;
	versionNumber: number;
	amounts: PayPostingAmounts;
};
