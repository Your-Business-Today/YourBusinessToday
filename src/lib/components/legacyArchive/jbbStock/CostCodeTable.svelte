<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { CostCodeRow } from '$lib/legacyArchives/jbb/stock/costCodes';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { codes }: { codes: CostCodeRow[] } = $props();

	const columns: RecordsColumn<CostCodeRow>[] = [
		{ key: 'code', label: 'Code' },
		{ key: 'name', label: 'Name' },
		{ key: 'sortOrder', label: 'Sort order', isFigure: true, isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
	const noneActive = 'No active cost codes. Turn on "Show retired" to see retired codes.';
</script>

<RecordsTable label="Cost codes" {columns} rows={codes} keyOf={(code) => code.code} isCardsOnPhone emptyMessage={noneActive}>
	{#snippet cells(code)}
		<RecordsCell label="Code"><span class={['font-mono', !code.isActive && 'opacity-60']}>{code.code}</span></RecordsCell>
		<RecordsCell label="Name"><span class={[!code.isActive && 'opacity-60']}>{code.name}</span></RecordsCell>
		<RecordsCell kind="figure" label="Sort order" isWideOnly>{code.sortOrder}</RecordsCell>
		<RecordsCell kind="status" label="Status">
			{#if code.isActive}<Badge label="Active" tone="positive" />{:else}<Badge label="Retired" tone="neutral" />{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
