import type { ContractConclusion } from '../profit/concludedProfit';

const nothing = 0;

/** A figure still forecast: nought once the contract is concluded, since nothing more is claimed, drawn down, ordered or varied. */
export function stillForecast(conclusion: ContractConclusion | null, amount: number): number {
	if (conclusion !== null) return nothing;
	return amount;
}

/** A retention release still to come: nought when the client keeps the retention. */
export function releaseStillToCome(conclusion: ContractConclusion | null, amount: number): number {
	if (conclusion?.isRetentionRelinquished === true) return nothing;
	return amount;
}

/** The retention a concluded contract still holds: nought when the client keeps it, else what the final account states, else what is outstanding. */
export function retentionStillDue(conclusion: ContractConclusion, outstanding: number): number {
	if (conclusion.isRetentionRelinquished) return nothing;
	return conclusion.retentionStillHeld ?? outstanding;
}
