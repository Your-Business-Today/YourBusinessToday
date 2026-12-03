import { formatPoundsAndPence } from '../money';
import { describeMonth } from '../monthKey';
import type { BilledAzureCost } from './azureCostAgainstFee';

/** The Billing tab's Azure lines: what it cost, against what is charged, or why there is nothing to show yet. */
export type BilledAzureCostWords = { headline: string; detail: string };

const noCostCentre =
	"Keep this client's schedule lines within its cost centre, and point its Azure tag at the same cost centre, to see its Azure cost here.";

const noReading = 'No Azure cost is kept for its cost centre yet; the morning run reads it once read-only access to Azure is set up.';

/** The Azure cost in words for staff: never shown to the client. */
export function describeBilledAzureCost(azureCost: BilledAzureCost): BilledAzureCostWords {
	if (!azureCost.hasCostCentre) return { headline: 'Azure running cost', detail: noCostCentre };
	if (azureCost.month === null) return { headline: 'Azure running cost', detail: noReading };
	const period = azureCost.isMonthSoFar ? `${describeMonth(azureCost.month)} so far` : describeMonth(azureCost.month);
	const fee = `${formatPoundsAndPence(azureCost.monthlyFee)} a month charged`;
	const share = azureCost.percentOfFee === null ? 'nothing is charged' : `${azureCost.percentOfFee}% of the fee`;
	return { headline: `Azure running cost, ${period}: ${formatPoundsAndPence(azureCost.cost)}`, detail: `${fee}; Azure is ${share}.` };
}
