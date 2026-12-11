import type { ApprovalStanding } from './approvalStanding';

/** A draft invoice's approval as its page shows it, and whether the person looking decides it; none once it is issued. */
export type InvoiceApprovalOnPage = { standing: ApprovalStanding | null; canApprove: boolean };
