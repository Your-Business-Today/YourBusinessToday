import type { ApprovalStanding } from './approvalStanding';

/** A record waiting on its approver, named as the person knows it, with where it stands. */
export type AwaitingRecord = { id: string; name: string; standing: ApprovalStanding };

/** Everything of an organisation's that waits on its approver: draft invoices and billing schedules. */
export type AwaitingApproval = { invoices: AwaitingRecord[]; schedules: AwaitingRecord[] };
