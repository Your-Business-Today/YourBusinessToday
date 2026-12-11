/** The kinds of record an organisation may hold for approval; a pay run is one, though its approver is fixed. */
export const approvalRecordKinds = ['invoice', 'bill', 'pay_run'] as const;
export type ApprovalRecordKind = (typeof approvalRecordKinds)[number];

/** The kinds whose approver an organisation chooses (migration 0338 holds the same list). */
export const choosableRecordKinds = ['invoice', 'bill'] as const satisfies readonly ApprovalRecordKind[];
export type ChoosableRecordKind = (typeof choosableRecordKinds)[number];

/** Who must approve a kind of record: nobody, any manager of the organisation, or any sitting director. */
export const approverRoles = ['nobody', 'manager', 'director'] as const;
export type ApproverRole = (typeof approverRoles)[number];

/** A pay run always waits for a director, whatever else the organisation chooses. */
export const payRunApprover: ApproverRole = 'director';

/** The role that means no approval is needed. */
export const noApprovalNeeded: ApproverRole = 'nobody';

/** With no choice made, an invoice or a bill needs nobody's approval, so nothing changes until the organisation chooses. */
export const unchosenApprover: ApproverRole = noApprovalNeeded;

export const recordKindLabels: Record<ApprovalRecordKind, string> = { invoice: 'Invoices', bill: 'Bills', pay_run: 'Pay runs' };

export const approverRoleLabels: Record<ApproverRole, string> = {
	nobody: 'Nobody: no approval needed',
	manager: 'A manager of the organisation',
	director: 'A director of the organisation'
};

/** One kind of record and who approves it, with the people who hold that role now. */
export type RecordApprover = { kind: ApprovalRecordKind; role: ApproverRole; isFixed: boolean; people: string[] };

export function isChoosableRecordKind(kind: string): kind is ChoosableRecordKind {
	return (choosableRecordKinds as readonly string[]).includes(kind);
}

export function isApproverRole(role: string): role is ApproverRole {
	return (approverRoles as readonly string[]).includes(role);
}
