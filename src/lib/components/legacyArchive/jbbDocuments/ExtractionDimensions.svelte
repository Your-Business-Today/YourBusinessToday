<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { ExtractedDimension } from '$lib/legacyArchives/jbb/documents/documentExtraction';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { dimensions }: { dimensions: ExtractedDimension[] } = $props();

	const columns: RecordsColumn<ExtractedDimension>[] = [
		{ key: 'figure', label: 'Figure (mm)', isFigure: true },
		{ key: 'axis', label: 'Axis' },
		{ key: 'from', label: 'From (x, y)', isWideOnly: true },
		{ key: 'to', label: 'To (x, y)', isWideOnly: true },
		{ key: 'page', label: 'Page' }
	];
</script>

<RecordsTable label="Dimensions" {columns} rows={dimensions} keyOf={(dimension) => dimension.key} emptyMessage="No dimensions were read from this sheet." isDense>
	{#snippet cells(dimension)}
		<RecordsCell kind="figure" label="Figure (mm)">{dimension.figure}</RecordsCell>
		<RecordsCell label="Axis">{dimension.axis}</RecordsCell>
		<RecordsCell label="From (x, y)" isWideOnly>{dimension.from}</RecordsCell>
		<RecordsCell label="To (x, y)" isWideOnly>{dimension.to}</RecordsCell>
		<RecordsCell label="Page">{dimension.page}</RecordsCell>
	{/snippet}
</RecordsTable>
