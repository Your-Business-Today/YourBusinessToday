import type { AwaitingApproval, AwaitingRecord } from './awaitingApproval';
import { describeApprovalStanding } from './describeApprovalStanding';

const lineOf = (record: AwaitingRecord) => `- ${record.name} (id ${record.id}): ${describeApprovalStanding(record.standing)}`;

/** What waits on the organisation's approver, invoices then billing schedules, or that nothing does. */
export function describeAwaitingApproval(organisationName: string, awaiting: AwaitingApproval): string {
	const invoices = awaiting.invoices.map(lineOf);
	const schedules = awaiting.schedules.map(lineOf);
	if (invoices.length + schedules.length === 0) return `Nothing of ${organisationName}'s waits for approval.`;
	const invoicePart = invoices.length === 0 ? [] : ['Draft invoices:', ...invoices];
	const schedulePart = schedules.length === 0 ? [] : ['Billing schedules:', ...schedules];
	return [`Waiting for approval at ${organisationName}:`, ...invoicePart, ...schedulePart].join('\n');
}
