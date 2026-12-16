import { keptDateOf } from '../requests/requestReadings';
import { moneyOf } from '../valuations/valuationFigures';
import { numberOf } from '../labour/labourFigures';
import { wordsFor } from '../projects/archivedProjectWords';

/** A Liquidated Damages claim the client made against Jewel, as the portal's LadClaims table kept it. */
export type LadClaim = {
	ladClaimId: string;
	reference: string;
	title: string;
	description: string;
	periodFrom: string;
	periodTo: string;
	daysClaimed: number;
	ratePerWeek: number;
	amount: number;
	statusName: string;
	raisedAt: string;
};

const ladStatusNames: Record<string, string> = {
	'0': 'Notified',
	'1': 'Disputed',
	'2': 'Agreed',
	'3': 'Withdrawn',
	'4': 'Settled'
};

/** A LADs claim from its kept row. */
export function ladClaimOf(fields: Record<string, string>): LadClaim {
	return {
		ladClaimId: fields.LadClaimId ?? '',
		reference: fields.Reference ?? '',
		title: fields.Title ?? '',
		description: (fields.Description ?? '').trim(),
		periodFrom: fields.PeriodFrom ?? '',
		periodTo: fields.PeriodTo ?? '',
		daysClaimed: numberOf(fields.DaysClaimed),
		ratePerWeek: numberOf(fields.RatePerWeek),
		amount: numberOf(fields.Amount),
		statusName: wordsFor(ladStatusNames, fields.Status ?? ''),
		raisedAt: fields.RaisedAt ?? ''
	};
}

/** The period a claim covers, as the Claims view wrote it. */
export function claimPeriodOf(lad: LadClaim): string {
	const hasFrom = lad.periodFrom !== '';
	const hasTo = lad.periodTo !== '';
	if (hasFrom && hasTo) return `${keptDateOf(lad.periodFrom)} – ${keptDateOf(lad.periodTo)}`;
	if (hasFrom) return `from ${keptDateOf(lad.periodFrom)}`;
	if (hasTo) return `to ${keptDateOf(lad.periodTo)}`;
	return 'Period not recorded';
}

/** The days and weekly rate after the period, each only where it was recorded. */
export function claimRateTextOf(lad: LadClaim): string {
	const days = lad.daysClaimed > 0 ? ` · ${lad.daysClaimed} days` : '';
	const rate = lad.ratePerWeek > 0 ? ` · ${poundsAndPenceOf(lad.ratePerWeek)}/week` : '';
	return `${days}${rate}`;
}

/** A sum of money as the Claims view wrote it: "£1,250.00". */
export const poundsAndPenceOf = (amount: number): string => `£${moneyOf(amount)}`;

/** The claims in the order they were notified. */
export function inRaisedOrder(lads: LadClaim[]): LadClaim[] {
	return [...lads].sort((first, second) => first.raisedAt.localeCompare(second.raisedAt));
}
