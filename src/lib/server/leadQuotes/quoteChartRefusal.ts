import type { ChartOfAccounts } from '$lib/server/books/chartOfAccounts';
import { LedgerAccountTypes } from '$lib/data/books/ledgerAccountTypes';
import type { LeadQuoteLine } from '$lib/data/leadQuoteRules';

/** Why a priced line names an account or cost centre outside the seller's books, or null when every line names its own. */
export function quoteChartRefusal(lines: LeadQuoteLine[], chart: ChartOfAccounts): string | null {
	const incomeIds = new Set(chart.accounts.filter((account) => account.accountType === LedgerAccountTypes.income).map(({ id }) => id));
	const costCentreIds = new Set(chart.costCentres.map(({ id }) => id));
	for (const [index, { price }] of lines.entries()) {
		if (price === null) continue;
		const { incomeAccountId, costCentreId } = price;
		const position = index + 1;
		if (incomeAccountId !== null && !incomeIds.has(incomeAccountId)) return `Line ${position}: the incomeAccountId is not an income account in these books; read_chart_of_accounts lists them.`;
		if (costCentreId !== null && !costCentreIds.has(costCentreId)) return `Line ${position}: the costCentreId is not a cost centre in these books; list_cost_centres lists them.`;
	}
	return null;
}
