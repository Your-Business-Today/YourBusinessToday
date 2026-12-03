import type { MonthKey } from '$lib/data/books/monthKey';
import type { AzureCostRow } from '$lib/data/books/azure/azureClientCosts';
import { fetchAzureAccessToken } from './azureAccessToken';
import { queryAzureMonthCosts } from './azureCostQuery';
import type { AzureCostAccess, AzureSubscription } from './azureCostAccess';

/** Every subscription's rows for the month; reading only, never a change to anything in Azure. */
export async function readAzureCostRows(access: AzureCostAccess, month: MonthKey): Promise<AzureCostRow[]> {
	const tokens = new Map<string, Promise<string>>();
	const tokenFor = (tenantId: string): Promise<string> => {
		const kept = tokens.get(tenantId) ?? fetchAzureAccessToken(access, tenantId);
		tokens.set(tenantId, kept);
		return kept;
	};
	const readings = access.subscriptions.map(async (subscription: AzureSubscription) =>
		queryAzureMonthCosts(await tokenFor(subscription.tenantId), subscription.subscriptionId, month)
	);
	return (await Promise.all(readings)).flat();
}
