import { numberOf } from '../labour/labourFigures';
import { CodeSums } from './codeSums';
import { KeptCodes, type FinancialsExport, type KeptRow } from './financialsExport';

/** Whether a valuation line counts toward a centre's sales: priced on a code, neither declined nor still to be confirmed. */
export function isCountedLine(line: KeptRow): boolean {
	const isLeftOut = line.LineType === KeptCodes.declinedLine || line.LineType === KeptCodes.tbcLine;
	return !isLeftOut && (line.CostCode ?? '') !== '';
}

/** The contract sales on each centre: the valuation report's counted lines. */
export function salesByCode(kept: FinancialsExport): CodeSums {
	const sales = new CodeSums();
	for (const line of kept.valuationLines.filter(isCountedLine)) sales.add(line.CostCode, numberOf(line.LineAmount));
	return sales;
}

/** What the latest claim had claimed to date on each centre's counted lines. */
export function claimedByCode(kept: FinancialsExport): CodeSums {
	const claimed = new CodeSums();
	const countedLines = new Map(kept.valuationLines.filter(isCountedLine).map((line) => [line.ValuationLineItemId, line]));
	for (const [lineId, cumulativeClaimed] of latestClaimedByLine(kept)) {
		const line = countedLines.get(lineId);
		if (line === undefined) continue;
		claimed.add(line.CostCode, cumulativeClaimed);
	}
	return claimed;
}

/** What the latest claim had claimed to date on each valuation line it carried, by the line's id. */
export function latestClaimedByLine(kept: FinancialsExport): Map<string, number> {
	const latestClaim = latestClaimOf(kept.claims);
	if (latestClaim === undefined) return new Map();
	const claimLines = kept.claimLines.filter((claimLine) => claimLine.ValuationClaimId === latestClaim.ValuationClaimId);
	return new Map(claimLines.map((claimLine) => [claimLine.ValuationLineItemId, numberOf(claimLine.CumulativeClaimed)]));
}

/** The claim with the highest number, the latest one made. */
export function latestClaimOf(claims: KeptRow[]): KeptRow | undefined {
	return [...claims].sort((first, second) => numberOf(second.ClaimNumber) - numberOf(first.ClaimNumber))[0];
}
