<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { ExtractedShape } from '$lib/legacyArchives/jbb/documents/documentExtraction';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { shapes }: { shapes: ExtractedShape[] } = $props();

	const columns: RecordsColumn<ExtractedShape>[] = [
		{ key: 'width', label: 'Width (mm)', isFigure: true },
		{ key: 'height', label: 'Height (mm)', isFigure: true },
		{ key: 'perimeter', label: 'Perimeter (m)', isFigure: true, isWideOnly: true },
		{ key: 'area', label: 'Area (m²)', isFigure: true },
		{ key: 'kind', label: 'Kind' },
		{ key: 'centre', label: 'Centre (x, y)', isWideOnly: true }
	];
</script>

<RecordsTable label="Shapes" {columns} rows={shapes} keyOf={(shape) => shape.key} emptyMessage="No shapes were read from this sheet." isDense>
	{#snippet cells(shape)}
		<RecordsCell kind="figure" label="Width (mm)">{shape.width}</RecordsCell>
		<RecordsCell kind="figure" label="Height (mm)">{shape.height}</RecordsCell>
		<RecordsCell kind="figure" label="Perimeter (m)" isWideOnly>{shape.perimeter}</RecordsCell>
		<RecordsCell kind="figure" label="Area (m²)">{shape.area}</RecordsCell>
		<RecordsCell label="Kind">{shape.kind}</RecordsCell>
		<RecordsCell label="Centre (x, y)" isWideOnly>{shape.centre}</RecordsCell>
	{/snippet}
</RecordsTable>
