/** Where a deadline's date comes from: read off the company's record, or worked from its year end by a rule. */
export const deadlineOrigins = { companiesHouse: 'companies_house', workedOut: 'worked_out' } as const;

export type DeadlineOrigin = (typeof deadlineOrigins)[keyof typeof deadlineOrigins];

/** One filing or payment the company must make by a day. YBT shows it; it files and pays nothing. */
export type CompanyDeadline = {
	key: string;
	title: string;
	dueOn: string;
	detail: string;
	isOverdue: boolean;
	isDone: boolean;
	origin: DeadlineOrigin;
	sourceUrl: string;
	ruleCheckedOn: string;
};
