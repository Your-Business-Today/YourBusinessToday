import { approverRoleLabels, noApprovalNeeded, recordKindLabels, type RecordApprover } from './recordApprovers';

const nobodyHoldsIt = 'Nobody holds that role yet, so none can be approved until someone does';

const nobodyApproves = 'No approval needed';

/** The people who can approve a kind of record today, in words. */
export function approverPeopleInWords({ role, people }: RecordApprover): string {
	if (role === noApprovalNeeded) return nobodyApproves;
	if (people.length === 0) return nobodyHoldsIt;
	return people.join(', ');
}

function peopleOf(approver: RecordApprover): string {
	if (approver.role === noApprovalNeeded) return '';
	return ` (${approverPeopleInWords(approver)})`;
}

/** One line per kind of record, saying who approves it and who that is today, the same on the site and the connector. */
export function describeApproverLine(approver: RecordApprover): string {
	const always = approver.isFixed ? ', always' : '';
	return `${recordKindLabels[approver.kind]}: ${approverRoleLabels[approver.role]}${always}${peopleOf(approver)}.`;
}

export function describeRecordApprovers(organisationName: string, approvers: RecordApprover[]): string {
	const lines = approvers.map((approver) => `- ${describeApproverLine(approver)}`);
	return [`Who approves each kind of record at ${organisationName}:`, ...lines].join('\n');
}
