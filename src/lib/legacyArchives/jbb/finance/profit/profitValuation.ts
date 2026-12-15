import { numberOf } from "../../labour/labourFigures";
import { KeptCodes, type KeptRow } from "../../financials/financialsExport";
import { ElementTypes } from "../../valuations/statementLine";

/** What the valuation report stood at for the Profit Summary: the sums, works complete and the retention still held. */
export type ValuationStanding = {
  contractSum: number;
  netVariations: number;
  worksComplete: number;
  retentionOutstanding: number;
};

const wholePercent = 100;
const draftClaim = "0";

/** Whether a line counts toward the report's totals: neither declined nor still to be confirmed. */
export function countsTowardTotals(line: KeptRow): boolean {
  return (
    line.LineType !== KeptCodes.declinedLine &&
    line.LineType !== KeptCodes.tbcLine
  );
}

/** Whether a counting line is on the contract side, not a variation. */
export function isContractSide(line: KeptRow): boolean {
  return (
    countsTowardTotals(line) && line.ElementType !== ElementTypes.variations
  );
}

function isCountedVariation(line: KeptRow): boolean {
  return (
    countsTowardTotals(line) && line.ElementType === ElementTypes.variations
  );
}

/** The report's standing: works and retention from the latest claim, live for a draft and frozen once locked. */
export function valuationStandingOf(
  lines: KeptRow[],
  latestClaim: KeptRow | undefined,
  claimLines: KeptRow[],
): ValuationStanding {
  const sumOf = (rows: KeptRow[]) =>
    rows.reduce((total, line) => total + numberOf(line.LineAmount), 0);
  const contractSum = sumOf(lines.filter(isContractSide));
  const netVariations = sumOf(lines.filter(isCountedVariation));
  const claimed = claimedOf(lines, latestClaim, claimLines);
  return { contractSum, netVariations, ...claimed };
}

function claimedOf(
  lines: KeptRow[],
  claim: KeptRow | undefined,
  claimLines: KeptRow[],
) {
  if (claim === undefined) return { worksComplete: 0, retentionOutstanding: 0 };
  if (claim.Status !== draftClaim) return lockedClaimOf(claim);
  return draftClaimOf(lines, claim, claimLines);
}

function lockedClaimOf(claim: KeptRow) {
  const retentionOutstanding =
    numberOf(claim.RetentionHeld) - numberOf(claim.RetentionReleased);
  return {
    worksComplete: numberOf(claim.TotalWorksComplete),
    retentionOutstanding,
  };
}

function draftClaimOf(lines: KeptRow[], claim: KeptRow, claimLines: KeptRow[]) {
  const percents = new Map(
    claimLines.map((claimLine) => [
      claimLine.ValuationLineItemId,
      numberOf(claimLine.PercentComplete),
    ]),
  );
  const worksOf = (line: KeptRow) =>
    ((percents.get(line.ValuationLineItemId) ?? 0) / wholePercent) *
    numberOf(line.LineAmount);
  const worksComplete = lines
    .filter(countsTowardTotals)
    .reduce((total, line) => total + worksOf(line), 0);
  const retentionKept =
    numberOf(claim.RetentionPercent) - numberOf(claim.RetentionReleasePercent);
  return {
    worksComplete,
    retentionOutstanding: (worksComplete * retentionKept) / wholePercent,
  };
}
