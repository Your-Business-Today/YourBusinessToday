<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { VatBoxLine } from '$lib/data/books/vatReturn/vatBoxLines';

	let { boxLines }: { boxLines: VatBoxLine[] } = $props();

	const columns: RecordsColumn<VatBoxLine>[] = [
		{ key: 'box', label: 'Box' },
		{ key: 'label', label: 'What it holds' },
		{ key: 'figure', label: 'Figure' }
	];
</script>

<RecordsTable label="The nine boxes" {columns} rows={boxLines} keyOf={(line) => String(line.box)} isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Box">{line.box}</RecordsCell>
		<RecordsCell label="What it holds">{line.label}</RecordsCell>
		<RecordsCell label="Figure">{line.figure}</RecordsCell>
	{/snippet}
</RecordsTable>
