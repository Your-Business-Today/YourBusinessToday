/** Where staff pay's place in the books is kept (migration 0365). */
export const payBooksTables = {
	accounts: 'staff_pay_accounts',
	postings: 'staff_pay_postings',
	reversals: 'staff_pay_posting_reversals'
} as const;
