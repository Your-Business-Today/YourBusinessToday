<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { mappingStandingLabels, type CostMapping } from '$lib/data/books/costMapping/costMapping';

	let { costs, hrefOf }: { costs: CostMapping[]; hrefOf: (expenseId: string) => string } = $props();

	const emptyMessage = 'Every cost is mapped to the invoices it earned.';
	const columns: RecordsColumn<CostMapping>[] = [
		{ key: 'expenseDate', label: 'Date', isWideOnly: true },
		{ key: 'supplier', label: 'Supplier' },
		{ key: 'description', label: 'For', isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true },
		{ key: 'unallocated', label: 'Not mapped', isFigure: true },
		{ key: 'standing', label: 'Standing', isWideOnly: true }
	];
</script>

<RecordsTable label="Costs to map" {columns} rows={costs} keyOf={(cost) => cost.expenseId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(cost)}
		<RecordsCell label="Date" isWideOnly>{formatBritishDate(cost.expenseDate)}</RecordsCell>
		<RecordsCell label="Supplier"><a href={hrefOf(cost.expenseId)} class="underline">{cost.supplier}</a></RecordsCell>
		<RecordsCell label="For" isWideOnly>{cost.description}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{formatPoundsAndPence(cost.amount)}</RecordsCell>
		<RecordsCell kind="figure" label="Not mapped">{formatPoundsAndPence(cost.unallocated)}</RecordsCell>
		<RecordsCell label="Standing" isWideOnly>{mappingStandingLabels[cost.standing]}</RecordsCell>
	{/snippet}
</RecordsTable>
