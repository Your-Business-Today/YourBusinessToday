import type { PayRunStatus } from './payRunRules';

/** One bill as a run keeps it: the bill, its payee and the amount as they stood when the run was drawn up. */
export type PayRunEntry = { expenseId: string; payee: string; amount: number };

/** A pay run as kept: the day it pays on, who drew it up and when, where it stands, and the bills it pays. */
export type PayRun = {
	id: string;
	payOn: string;
	status: PayRunStatus;
	drawnUpByName: string;
	drawnUpAt: string;
	approvedByName: string;
	approvedAt: string | null;
	bills: PayRunEntry[];
	billCount: number;
	total: number;
};

/** One bill of a run as its page shows it: what it was for and when it was paid, read from the books now. */
export type PayRunLine = PayRunEntry & { description: string; paidOn: string | null };

/** A run with each of its bills as the books hold them now. */
export type PayRunInFull = { run: PayRun; lines: PayRunLine[] };
