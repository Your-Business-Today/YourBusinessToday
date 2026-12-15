<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RateRow } from '$lib/legacyArchives/jbb/stock/rateLibrary';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rates }: { rates: RateRow[] } = $props();

	const columns: RecordsColumn<RateRow>[] = [
		{ key: 'trade', label: 'Trade' },
		{ key: 'description', label: 'Description' },
		{ key: 'supplier', label: 'Supplier', isWideOnly: true },
		{ key: 'unit', label: 'Unit', isFigure: true },
		{ key: 'rate', label: 'Rate', isFigure: true },
		{ key: 'lastPriced', label: 'Last priced', isWideOnly: true }
	];
</script>

<RecordsTable label="Rate library" {columns} rows={rates} keyOf={(rate) => rate.rateId} isCardsOnPhone emptyMessage="The export kept no rates.">
	{#snippet cells(rate)}
		<RecordsCell label="Trade">{rate.trade}</RecordsCell>
		<RecordsCell label="Description">{rate.description}</RecordsCell>
		<RecordsCell label="Supplier" isWideOnly>{rate.supplier}</RecordsCell>
		<RecordsCell kind="figure" label="Unit">{rate.unit}</RecordsCell>
		<RecordsCell kind="figure" label="Rate">{rate.rate}</RecordsCell>
		<RecordsCell label="Last priced" isWideOnly>{rate.lastPriced}</RecordsCell>
	{/snippet}
</RecordsTable>
