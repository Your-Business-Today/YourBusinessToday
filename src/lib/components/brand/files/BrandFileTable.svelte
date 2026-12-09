<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { documentHref } from '$lib/components/projects/documents/documentAddress';
	import { madeSizeWords, slotSizeWords, slotTypeWords, slotWeightWords } from '$lib/brand/files/brandFileWords';
	import type { BrandFileStanding } from '$lib/brand/files/brandFileStandings';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { standings, fallbackName }: { standings: BrandFileStanding[]; fallbackName: string | null } = $props();

	const columns: RecordsColumn<BrandFileStanding>[] = [
		{ key: 'platform', label: 'Platform', sortValue: ({ slot }) => slot.platform },
		{ key: 'file', label: 'File', sortValue: ({ slot }) => slot.label },
		{ key: 'size', label: 'Size', isWideOnly: true },
		{ key: 'types', label: 'Types', isWideOnly: true },
		{ key: 'weight', label: 'Largest', isWideOnly: true },
		{ key: 'kept', label: 'Kept' }
	];
</script>

<div class="overflow-x-auto">
	<RecordsTable label="Brand files" {columns} rows={standings} keyOf={({ slot }) => slot.key} isDense>
		{#snippet cells({ slot, own, fallback })}
			<RecordsCell label="Platform">{slot.platform}</RecordsCell>
			<RecordsCell label="File">
				<span class="flex flex-col"><span class="text-ink">{slot.label}</span><span class="text-xs text-ink-subtle">{slot.note}</span></span>
			</RecordsCell>
			<RecordsCell isWideOnly label="Size">{slotSizeWords(slot)}</RecordsCell>
			<RecordsCell isWideOnly label="Types">{slotTypeWords(slot)}</RecordsCell>
			<RecordsCell isWideOnly label="Largest">{slotWeightWords(slot)}</RecordsCell>
			{#if own !== null}
				<RecordsCell label="Kept" href={documentHref(own)}>{own.filename} {madeSizeWords(own.widthPixels, own.heightPixels)}</RecordsCell>
			{:else if fallback !== null && fallbackName !== null}
				<RecordsCell label="Kept" href={documentHref(fallback)}>{fallbackName}’s: {fallback.filename}</RecordsCell>
			{:else}
				<RecordsCell label="Kept" tone="negative">Missing</RecordsCell>
			{/if}
		{/snippet}
	</RecordsTable>
</div>
