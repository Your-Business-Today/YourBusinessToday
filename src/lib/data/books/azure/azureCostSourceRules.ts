/** Where a client's Azure cost is found: a value of the `client` tag, a resource group with no tag, or the cost nothing names. */
export const AzureCostMatchKinds = { tag: 'tag', resourceGroup: 'resource_group', untagged: 'untagged' } as const;

export type AzureCostMatchKind = (typeof AzureCostMatchKinds)[keyof typeof AzureCostMatchKinds];

/** The tag on an Azure resource that names the client it runs for. */
export const azureClientTagKey = 'client';

/** The limits books_azure_cost_sources holds a source to, stated once for the service and any form (migration 0313). */
export const AzureCostSourceLimits = { longestMatchValue: 256 } as const;

const matchKinds: readonly string[] = Object.values(AzureCostMatchKinds);

/** A tag value or resource group as Azure compares it: trimmed, in lower case. */
export function azureMatchValueOf(value: string): string {
	return value.trim().toLowerCase();
}

/** Why the kind and value cannot name where a client's Azure cost is found, or null when they can. */
export function azureCostSourceRefusal(matchKind: unknown, matchValue: unknown): string | null {
	const isKnownKind = typeof matchKind === 'string' && matchKinds.includes(matchKind);
	if (!isKnownKind) return `matchKind is one of ${matchKinds.join(', ')}; ${JSON.stringify(matchKind)} was given.`;
	if (matchKind === AzureCostMatchKinds.untagged) return null;
	return matchValueRefusal(matchValue);
}

function matchValueRefusal(matchValue: unknown): string | null {
	const { longestMatchValue } = AzureCostSourceLimits;
	const value = typeof matchValue === 'string' ? azureMatchValueOf(matchValue) : '';
	const isWithinLimit = value !== '' && value.length <= longestMatchValue;
	if (isWithinLimit) return null;
	return `matchValue is the tag value or resource group, 1 to ${longestMatchValue} characters; ${JSON.stringify(matchValue)} was given.`;
}
