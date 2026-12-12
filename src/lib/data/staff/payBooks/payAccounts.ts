/** The ledger accounts staff pay posts to (migration 0365): the three costs, then the four sums owed. */
export const payAccountNames = ['wages', 'employerNi', 'employerPension', 'netPay', 'hmrc', 'pensionOwed', 'otherDeductions'] as const;

export type PayAccountName = (typeof payAccountNames)[number];

/** The account chosen for each, by its id. */
export type PayAccounts = Record<PayAccountName, string>;

export const payAccountLabels: Record<PayAccountName, string> = {
	wages: 'Gross wages (cost)',
	employerNi: 'Employer NI (cost)',
	employerPension: 'Employer pension (cost)',
	netPay: 'Net pay owed to staff',
	hmrc: 'PAYE and NI owed to HMRC',
	pensionOwed: 'Pension owed to the scheme',
	otherDeductions: 'Other deductions owed'
};

/** The costs post to expense accounts; the rest are owed, to liability accounts. */
export const costAccountNames: readonly PayAccountName[] = ['wages', 'employerNi', 'employerPension'];

/** The input each account is given in, on the form and to the connector. */
export const payAccountInput = (name: PayAccountName) => `${name}AccountId`;

/** Each account's column on staff_pay_accounts. */
export const payAccountColumns: Record<PayAccountName, string> = {
	wages: 'wages_account_id',
	employerNi: 'employer_ni_account_id',
	employerPension: 'employer_pension_account_id',
	netPay: 'net_pay_account_id',
	hmrc: 'hmrc_account_id',
	pensionOwed: 'pension_owed_account_id',
	otherDeductions: 'other_deductions_account_id'
};
