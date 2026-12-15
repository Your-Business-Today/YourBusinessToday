<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf, keptPoundsOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedEstimate } from '$lib/legacyArchives/jbb/sales/archivedEstimate';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { estimates }: { estimates: ArchivedEstimate[] } = $props();

	const columns: RecordsColumn<ArchivedEstimate>[] = [
		{ key: 'reference', label: 'Reference' },
		{ key: 'scope', label: 'Scope' },
		{ key: 'due', label: 'Price due', isWideOnly: true },
		{ key: 'budget', label: 'Budget', isFigure: true, isWideOnly: true },
		{ key: 'total', label: 'Total', isFigure: true },
		{ key: 'status', label: 'Status' }
	];
</script>

<RecordsTable label="Estimates" {columns} rows={estimates} keyOf={(estimate) => estimate.estimateId} hrefOf={(estimate) => estimate.href} emptyMessage="No estimates yet">
	{#snippet cells(estimate)}
		<RecordsCell kind="link" label="Reference"><a href={estimate.href} class="font-mono hover:text-negative">{estimate.reference}</a></RecordsCell>
		<RecordsCell label="Scope">{estimate.scope}</RecordsCell>
		<RecordsCell label="Price due" isWideOnly>{keptDateOf(estimate.priceDueOn)}</RecordsCell>
		<RecordsCell kind="figure" label="Budget" isWideOnly>{keptPoundsOf(estimate.budgetMentioned)}</RecordsCell>
		<RecordsCell kind="figure" label="Total">{keptPoundsOf(estimate.total)}</RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge label={estimate.statusName} tone={estimate.statusTone} /></RecordsCell>
	{/snippet}
</RecordsTable>
