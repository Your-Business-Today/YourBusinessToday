/** How the company's VAT periods run: not registered, monthly, or quarters ending in one of the three staggers, named by the month the first quarter ends. */
export const vatPeriodChoices = ['none', 'monthly', 'quarters_ending_march', 'quarters_ending_april', 'quarters_ending_may'] as const;

/** How the company pays HMRC what its payroll deducts: no payroll, monthly, or quarterly. */
export const payePaymentChoices = ['none', 'monthly', 'quarterly'] as const;

export type VatPeriods = (typeof vatPeriodChoices)[number];
export type PayePayments = (typeof payePaymentChoices)[number];

/** What the company is registered for, as its people set it: the deadlines that follow from each are shown, nothing is filed. */
export type TaxRegistrations = { vatPeriods: VatPeriods; payePayments: PayePayments; isCisContractor: boolean };

/** The choices the deadlines turn on, named so a comparison reads as what it means. */
export const notRegisteredForVat: VatPeriods = 'none';
export const noPayroll: PayePayments = 'none';
export const quarterlyPaye: PayePayments = 'quarterly';

export const noTaxRegistrations: TaxRegistrations = { vatPeriods: 'none', payePayments: 'none', isCisContractor: false };

export const vatPeriodLabels: Record<VatPeriods, string> = {
	none: 'Not registered for VAT',
	monthly: 'Monthly returns',
	quarters_ending_march: 'Quarters ending March, June, September, December',
	quarters_ending_april: 'Quarters ending April, July, October, January',
	quarters_ending_may: 'Quarters ending May, August, November, February'
};

export const payePaymentLabels: Record<PayePayments, string> = {
	none: 'No payroll',
	monthly: 'Pays HMRC monthly',
	quarterly: 'Pays HMRC quarterly'
};
