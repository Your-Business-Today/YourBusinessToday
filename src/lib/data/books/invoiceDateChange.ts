/** One change of an invoice's date, as its history keeps it: the dates before and after, who changed them and when. */
export type InvoiceDateChange = {
	previousIssueDate: string;
	newIssueDate: string;
	previousDueDate: string;
	newDueDate: string;
	changedByName: string;
	changedAt: string;
};

/** What the invoice page shows of its date: whether it may be changed, the earliest day it may take, and every change made. */
export type InvoiceRedating = { canChangeDate: boolean; earliestNewDate: string; dateChanges: InvoiceDateChange[] };
