import { formatBritishDate } from '$lib/data/britishDate';

/** Where a pay run stands (migration 0343 holds the same list). */
export const payRunStatuses = ['drawn_up', 'withdrawn', 'approved'] as const;
export type PayRunStatus = (typeof payRunStatuses)[number];

export const drawnUpRun: PayRunStatus = 'drawn_up';
export const withdrawnRun: PayRunStatus = 'withdrawn';
export const approvedRun: PayRunStatus = 'approved';

/** The runs a bill counts as taken by, so it is never put in two. */
export const liveRunStatuses: readonly PayRunStatus[] = [drawnUpRun, approvedRun];

export const payRunStatusLabels: Record<PayRunStatus, string> = { drawn_up: 'Drawn up', withdrawn: 'Withdrawn', approved: 'Approved' };

/** The longest payee name a run keeps (migration 0343 holds the same limit). */
export const longestPayee = 200;

/** Why a pay run was refused, each naming what it takes. */
export const payRunRefusals = {
	noPayees: 'payees is needed: tick at least one payee whose bills go in the run.',
	payeesNotAList: 'payees is a list of payee names, as read_pay_run_draft gives them.',
	notDrawnUp: 'Only a run still drawn up can be withdrawn; this one is already withdrawn or approved.',
	withdrawnRun: 'This run was withdrawn, so it pays nothing; draw up another with draw_up_pay_run.',
	notADirector: 'Only a sitting director of the organisation approves a pay run; you are not one.',
	inRunAwaitingApproval: 'This cost is in a pay run waiting for a director, so it is paid when that run is approved; withdraw_pay_run takes it out.'
} as const;

export function billChangedRefusal(payee: string): string {
	return `The bill from ${payee} was changed or deleted after the run was drawn up; withdraw the run and draw it up again.`;
}

export function payeeNotDueRefusal(payee: string, payOn: string): string {
	return `${payee} has no approved bill due by ${formatBritishDate(payOn)} that is not already in a run; read_pay_run_draft lists the payees.`;
}
