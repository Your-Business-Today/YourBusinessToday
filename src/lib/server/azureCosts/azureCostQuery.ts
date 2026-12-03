import { monthEnd, monthStart, type MonthKey } from '$lib/data/books/monthKey';
import { azureClientTagKey } from '$lib/data/books/azure/azureCostSourceRules';
import type { AzureCostRow } from '$lib/data/books/azure/azureClientCosts';
import { rowsOfAnswer, type CostQueryAnswer } from './azureCostAnswer';

const apiVersion = '2023-11-01';
const mostPages = 20;

const queryAddress = (subscriptionId: string): string =>
	`https://management.azure.com/subscriptions/${encodeURIComponent(subscriptionId)}/providers/Microsoft.CostManagement/query?api-version=${apiVersion}`;

/** The month's actual cost of one subscription, by `client` tag value and resource group; it only reads. */
export async function queryAzureMonthCosts(token: string, subscriptionId: string, month: MonthKey): Promise<AzureCostRow[]> {
	const body = JSON.stringify(monthQuery(month));
	const rows: AzureCostRow[] = [];
	let address: string | null = queryAddress(subscriptionId);
	for (let page = 0; address !== null && page < mostPages; page += 1) {
		const answer = await postQuery(token, address, body, subscriptionId);
		rows.push(...rowsOfAnswer(answer));
		const properties = answer.properties ?? {};
		address = properties.nextLink ?? null;
	}
	return rows;
}

function monthQuery(month: MonthKey) {
	return {
		type: 'ActualCost',
		timeframe: 'Custom',
		timePeriod: { from: `${monthStart(month)}T00:00:00Z`, to: `${monthEnd(month)}T23:59:59Z` },
		dataset: {
			granularity: 'None',
			aggregation: { totalCost: { name: 'Cost', function: 'Sum' } },
			grouping: [
				{ type: 'TagKey', name: azureClientTagKey },
				{ type: 'Dimension', name: 'ResourceGroupName' }
			]
		}
	};
}

async function postQuery(token: string, address: string, body: string, subscriptionId: string): Promise<CostQueryAnswer> {
	const headers = { authorization: `Bearer ${token}`, 'content-type': 'application/json' };
	const response = await fetch(address, { method: 'POST', headers, body });
	const answer = (await response.json()) as CostQueryAnswer;
	if (response.ok) return answer;
	const refusal = answer.error ?? {};
	throw new Error(`Azure refused the cost reading of subscription ${subscriptionId}: ${refusal.message ?? response.statusText}`);
}
