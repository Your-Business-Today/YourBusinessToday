import { numberOf } from "../../labour/labourFigures";
import type { KeptRow } from "../../financials/financialsExport";
import { isContractSide } from "./profitValuation";

const wholePercent = 100;

/** The deposit still to release back to the client, earned against the contract-side works the latest claim had claimed. */
export function depositToReleaseOf(
  contractSum: number,
  lines: KeptRow[],
  latestClaim: KeptRow | undefined,
  claimLines: KeptRow[],
): number {
  if (latestClaim === undefined) return 0;
  const percent = numberOf(latestClaim.DepositPercent);
  const invoiced = (contractSum * percent) / wholePercent;
  const contractWorks = contractWorksClaimedOf(lines, claimLines);
  const earned = Math.min((contractWorks * percent) / wholePercent, invoiced);
  const released = Math.min(
    invoiced,
    Math.max(earned, numberOf(latestClaim.DepositReleasedOpening)),
  );
  return invoiced - released;
}

function contractWorksClaimedOf(lines: KeptRow[], claimLines: KeptRow[]) {
  const contractSideIds = new Set(
    lines.filter(isContractSide).map((line) => line.ValuationLineItemId),
  );
  return claimLines
    .filter((claimLine) => contractSideIds.has(claimLine.ValuationLineItemId))
    .reduce(
      (total, claimLine) => total + numberOf(claimLine.CumulativeClaimed),
      0,
    );
}
