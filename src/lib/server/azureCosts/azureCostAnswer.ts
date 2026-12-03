import type { AzureCostRow } from '$lib/data/books/azure/azureClientCosts';

/** Azure Cost Management's answer to a query: its columns by name, its rows, and the next page, if any. */
export type CostQueryAnswer = {
	properties?: { columns?: { name: string }[]; rows?: unknown[][]; nextLink?: string | null };
	error?: { message?: string };
};

const ColumnNames = { cost: ['Cost', 'PreTaxCost'], resourceGroup: ['ResourceGroupName'], tagValue: ['TagValue'], currency: ['Currency'] } as const;

const noColumn = -1;

/** Each row of the answer as a cost under a tag value and resource group, read by the columns' names. */
export function rowsOfAnswer(answer: CostQueryAnswer): AzureCostRow[] {
	const properties = answer.properties ?? {};
	const names = (properties.columns ?? []).map((column) => column.name);
	const columnOf = (candidates: readonly string[]): number => names.findIndex((name) => candidates.includes(name));
	const columns = {
		cost: columnOf(ColumnNames.cost),
		resourceGroup: columnOf(ColumnNames.resourceGroup),
		tagValue: columnOf(ColumnNames.tagValue),
		currency: columnOf(ColumnNames.currency)
	};
	const textAt = (row: unknown[], column: number): string => (column === noColumn ? '' : String(row[column] ?? ''));
	return (properties.rows ?? []).map((row) => ({
		cost: Number(row[columns.cost] ?? 0),
		clientTag: textAt(row, columns.tagValue),
		resourceGroup: textAt(row, columns.resourceGroup),
		currency: textAt(row, columns.currency)
	}));
}
