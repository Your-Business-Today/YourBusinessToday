import { profitMoneyOf } from '../profit/profitDisplay';
import type { ClaimSide } from './cashflowClaim';
import type { CostSide } from './cashflowCosts';
import { percentTextOf } from './cashflowDisplay';

/** How a statement figure reads: plain, or in the colour of money in or out. */
export type LineTone = 'plain' | 'positive' | 'negative';

const nothing = 0;

/** Money going out of the cashflow, shown with its minus: "-£1,200.00", plain "£0.00" at nothing. */
export function outgoingOf(amount: number): string {
	if (amount === nothing) return profitMoneyOf(nothing);
	return profitMoneyOf(-amount);
}

/** A completion cashflow's colour: red below nothing, green otherwise, as the portal coloured it. */
export function completionToneOf(amount: number): LineTone {
	return amount < nothing ? 'negative' : 'positive';
}

/** A figure owed: red when anything is owed. */
export function owedToneOf(amount: number): LineTone {
	return amount === nothing ? 'plain' : 'negative';
}

/** The cash allocated row's note: received from the client, held in retention. */
export function cashAllocatedNoteOf(claim: ClaimSide): string {
	const { cashReceived, retentionOutstanding } = claim;
	return `${profitMoneyOf(cashReceived)} received from the client · ${profitMoneyOf(retentionOutstanding)} held in retention`;
}

/** The left to claim row's notes: retention still to be withheld, then what is already invoiced. */
export function leftToClaimNotesOf(claim: ClaimSide): string[] {
	const { retentionStillToWithhold, retentionPercent, invoicedAwaitingPayment } = claim;
	const notes: string[] = [];
	if (retentionStillToWithhold !== nothing)
		notes.push(`less ${profitMoneyOf(retentionStillToWithhold)} retention to be withheld (${percentTextOf(retentionPercent)} of works left to value)`);
	if (invoicedAwaitingPayment !== nothing)
		notes.push(`of which ${profitMoneyOf(invoicedAwaitingPayment)} already invoiced & awaiting payment`);
	return notes;
}

/** The uninvoiced work orders row's note: committed, and invoiced to date. */
export function workOrdersNoteOf(costs: CostSide): string {
	const { committed, invoicedAgainstOrders } = costs;
	return `${profitMoneyOf(committed)} committed · ${profitMoneyOf(invoicedAgainstOrders)} invoiced to date`;
}

/** The unpaid bills row's note: what is already settled on part-paid bills; none at nothing. */
export function partPaidNotesOf(costs: CostSide): string[] {
	const { settledOnPartPaid } = costs;
	if (settledOnPartPaid === nothing) return [];
	return [`${profitMoneyOf(settledOnPartPaid)} on part-paid bills already settled`];
}

/** The warning for bills tracked to the site in Xero but never allocated; none when there are none. */
export function unallocatedWarningOf(costs: CostSide): string | null {
	const awaiting = costs.unallocatedBills.reduce((sum, bill) => sum + bill.outstandingNet, nothing);
	if (awaiting === nothing) return null;
	return `⚠ ${profitMoneyOf(awaiting)} tracked to this site in Xero is not yet allocated`;
}
