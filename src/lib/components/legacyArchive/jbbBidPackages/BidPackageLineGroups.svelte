<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { BidPackageLine, BidPackageLineGroup } from '$lib/legacyArchives/jbb/bidPackages/bidPackageLines';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { lineGroups }: { lineGroups: BidPackageLineGroup[] } = $props();

	const columns: RecordsColumn<BidPackageLine>[] = [
		{ key: 'description', label: 'Description' },
		{ key: 'unit', label: 'Unit' },
		{ key: 'quantity', label: 'Qty', isFigure: true },
		{ key: 'costCode', label: 'Cost code' },
		{ key: 'coveredBy', label: 'Covered by', isWideOnly: true }
	];
</script>

<section class="flex flex-col gap-3">
	<h2 class="text-base font-semibold text-ink">Line items</h2>
	{#each lineGroups as group (group.trade)}
		<h3 class="text-sm font-semibold text-ink-subtle">{group.trade}</h3>
		<RecordsTable label={`${group.trade} line items`} {columns} rows={group.lines} keyOf={(line) => line.lineItemId} isDense isCardsOnPhone>
			{#snippet cells(line)}
				<RecordsCell label="Description">{line.description || '—'}</RecordsCell>
				<RecordsCell label="Unit">{line.unit || '—'}</RecordsCell>
				<RecordsCell kind="figure" label="Qty">{line.quantity}</RecordsCell>
				<RecordsCell label="Cost code">
					{#if line.costCode === ''}<Badge label="No cost code" tone="warning" />{:else}<span class="font-mono" title={line.costCodeTitle}>{line.costCode}</span>{/if}
				</RecordsCell>
				<RecordsCell label="Covered by" isWideOnly>{line.coveredBy}</RecordsCell>
			{/snippet}
		</RecordsTable>
	{:else}
		<p class="text-sm text-ink-subtle">No line items on this package yet.</p>
	{/each}
</section>
