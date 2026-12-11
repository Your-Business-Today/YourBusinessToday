/** What Companies House says of a company's next filings, as kept for its organisation. Dates are YYYY-MM-DD, or null where the register holds none. */
export type CompanyStatutoryDates = {
	companyNumber: string;
	accountsNextDueOn: string | null;
	accountsNextMadeUpTo: string | null;
	lastAccountsMadeUpTo: string | null;
	isAccountsOverdue: boolean;
	confirmationNextDueOn: string | null;
	confirmationNextMadeUpTo: string | null;
	isConfirmationOverdue: boolean;
};

/** When the dates were last read, and why the last read failed, blank when it did not. */
export type CompanyDatesReading = { dates: CompanyStatutoryDates; readAt: string; readRefusal: string };
