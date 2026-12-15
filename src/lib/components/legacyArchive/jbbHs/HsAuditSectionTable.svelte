<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedHsAuditItem, HsAuditSection } from '$lib/legacyArchives/jbb/hs/hsAuditItems';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { section }: { section: HsAuditSection } = $props();

	const columns: RecordsColumn<ArchivedHsAuditItem>[] = [
		{ key: 'code', label: 'Code' },
		{ key: 'item', label: 'Item' },
		{ key: 'comment', label: 'Comment' },
		{ key: 'rate', label: 'Rate', isFigure: true },
		{ key: 'class', label: 'Class', isWideOnly: true },
		{ key: 'pointsOff', label: 'Pts off', isFigure: true, isWideOnly: true },
		{ key: 'timeScale', label: 'Time-scale', isWideOnly: true },
		{ key: 'findings', label: 'Findings', isWideOnly: true },
		{ key: 'owner', label: 'Owner', isWideOnly: true },
		{ key: 'rectified', label: 'Rectified', isWideOnly: true }
	];
	const emptyMessage = 'No items in this section.';
</script>

<RecordsTable label={section.title} {columns} rows={section.items} keyOf={(item) => item.itemId} {emptyMessage}>
	{#snippet cells(item)}
		<RecordsCell label="Code"><span class="font-mono">{item.code}</span></RecordsCell>
		<RecordsCell label="Item">
			{item.name}
			{#if item.isAction}<Badge label="Action" tone="warning" />{/if}
		</RecordsCell>
		<RecordsCell label="Comment">{item.commentCode}</RecordsCell>
		<RecordsCell kind="figure" label="Rate">{item.rate}</RecordsCell>
		<RecordsCell label="Class" isWideOnly>{item.classLetter}</RecordsCell>
		<RecordsCell kind="figure" label="Pts off" isWideOnly>{item.pointsOff === 0 ? '' : String(item.pointsOff)}</RecordsCell>
		<RecordsCell label="Time-scale" isWideOnly>{item.timeScaleCode}</RecordsCell>
		<RecordsCell label="Findings" isWideOnly><span class="whitespace-pre-line">{item.findings}</span></RecordsCell>
		<RecordsCell label="Owner" isWideOnly>{item.owner}</RecordsCell>
		<RecordsCell label="Rectified" isWideOnly>{item.dateRectified === '' ? '' : keptDateOf(item.dateRectified)}</RecordsCell>
	{/snippet}
</RecordsTable>
