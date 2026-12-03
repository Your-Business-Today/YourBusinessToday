import { AzureCostMatchKinds, type AzureCostMatchKind } from './azureCostSourceRules';
import type { AzureClientCostLine, AzureClientCosts } from './azureClientCosts';

const poundsWhenAzureNamesNone = 'GBP';

const whereFound: Record<AzureCostMatchKind, (value: string) => string> = {
	[AzureCostMatchKinds.tag]: (value) => `tag client=${value}`,
	[AzureCostMatchKinds.resourceGroup]: (value) => `resource group ${value}`,
	[AzureCostMatchKinds.untagged]: () => 'no client tag'
};

/** The amount in the currency Azure bills in, to the penny: £120.40. */
export function formatAzureCost(amount: number, currency: string): string {
	const code = currency === '' ? poundsWhenAzureNamesNone : currency;
	return new Intl.NumberFormat('en-GB', { style: 'currency', currency: code }).format(amount);
}

/** The month's Azure cost by client, one line each, then the total they add up to. */
export function describeAzureClientCosts(monthName: string, costs: AzureClientCosts): string {
	const lines = costs.lines.map((line) => describeLine(line, costs.currency));
	const body = lines.length === 0 ? ['- Nothing was spent in Azure that month.'] : lines;
	return [`Azure cost by client, ${monthName}:`, ...body, `Total: ${formatAzureCost(costs.total, costs.currency)}`].join('\n');
}

function describeLine(line: AzureClientCostLine, currency: string): string {
	const keptIn = line.costCentreId === null ? 'no cost centre yet' : `cost centre ${line.costCentreId}`;
	return `- ${line.label}: ${formatAzureCost(line.cost, currency)} (${whereFound[line.matchKind](line.matchValue)}; ${keptIn})`;
}
