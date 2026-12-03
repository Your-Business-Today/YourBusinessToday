import { fromPence, toPence } from '../money';
import { AzureCostMatchKinds, azureMatchValueOf, type AzureCostMatchKind } from './azureCostSourceRules';

/** One row of Azure Cost Management's month: what was spent under one `client` tag value and resource group. */
export type AzureCostRow = { cost: number; clientTag: string; resourceGroup: string; currency: string };

/** Where one client's cost is found in Azure, and the cost centre the books keep it in. */
export type AzureCostSource = { matchKind: AzureCostMatchKind; matchValue: string; costCentreId: string; costCentreName: string };

/** One client's part of the month, or the part nothing names; its cost centre once the books keep one for it. */
export type AzureClientCostLine = { matchKind: AzureCostMatchKind; matchValue: string; costCentreId: string | null; label: string; cost: number };

/** The month's Azure cost split by client, the lines adding up to the total, in the currency Azure bills in. */
export type AzureClientCosts = { lines: AzureClientCostLine[]; total: number; currency: string };

const untaggedLabel = 'Not tagged to a client';

const sourceKey = (matchKind: AzureCostMatchKind, matchValue: string): string => `${matchKind}:${matchValue}`;

/** Splits the month's rows by client: by the `client` tag, else by a resource group mapped to a client, else untagged. */
export function splitAzureCostsByClient(rows: AzureCostRow[], sources: AzureCostSource[], currency: string): AzureClientCosts {
	const sourcesByKey = new Map(sources.map((source) => [sourceKey(source.matchKind, source.matchValue), source]));
	const penceByKey = new Map<string, { matchKind: AzureCostMatchKind; matchValue: string; pence: number }>();
	for (const row of rows) {
		const place = placeOf(row, sourcesByKey);
		const key = sourceKey(place.matchKind, place.matchValue);
		const kept = penceByKey.get(key) ?? { ...place, pence: 0 };
		penceByKey.set(key, { ...kept, pence: kept.pence + toPence(row.cost) });
	}
	const lines = [...penceByKey.entries()].map(([key, part]) => lineOf(part, sourcesByKey.get(key)));
	const totalPence = [...penceByKey.values()].reduce((total, part) => total + part.pence, 0);
	return { lines: lines.sort(byLabel), total: fromPence(totalPence), currency };
}

function placeOf(row: AzureCostRow, sourcesByKey: Map<string, AzureCostSource>): { matchKind: AzureCostMatchKind; matchValue: string } {
	const tag = azureMatchValueOf(row.clientTag);
	if (tag !== '') return { matchKind: AzureCostMatchKinds.tag, matchValue: tag };
	const resourceGroup = azureMatchValueOf(row.resourceGroup);
	const isMappedGroup = sourcesByKey.has(sourceKey(AzureCostMatchKinds.resourceGroup, resourceGroup));
	if (isMappedGroup) return { matchKind: AzureCostMatchKinds.resourceGroup, matchValue: resourceGroup };
	return { matchKind: AzureCostMatchKinds.untagged, matchValue: '' };
}

function lineOf(part: { matchKind: AzureCostMatchKind; matchValue: string; pence: number }, source: AzureCostSource | undefined): AzureClientCostLine {
	const { matchKind, matchValue, pence } = part;
	const label = source?.costCentreName ?? labelWithoutCostCentre(matchKind, matchValue);
	return { matchKind, matchValue, costCentreId: source?.costCentreId ?? null, label, cost: fromPence(pence) };
}

function labelWithoutCostCentre(matchKind: AzureCostMatchKind, matchValue: string): string {
	if (matchKind === AzureCostMatchKinds.untagged) return untaggedLabel;
	return matchValue;
}

function byLabel(first: AzureClientCostLine, second: AzureClientCostLine): number {
	return first.label.localeCompare(second.label);
}
