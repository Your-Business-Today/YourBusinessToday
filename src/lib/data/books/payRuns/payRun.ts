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
	bills: PayRunEntry[];
	billCount: number;
	total: number;
};
