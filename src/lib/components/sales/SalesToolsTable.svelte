<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { SalesTool } from '$lib/data/salesTools';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { tools }: { tools: SalesTool[] } = $props();

	const columns: RecordsColumn<SalesTool>[] = [
		{ key: 'page', label: 'Tool' },
		{ key: 'purpose', label: 'What it holds' }
	];
</script>

<RecordsTable label="Sales tools" {columns} rows={tools} keyOf={(tool) => tool.href} hrefOf={(tool) => tool.href}>
	{#snippet cells(tool)}
		<RecordsCell kind="link" href={tool.href}>{tool.label}</RecordsCell>
		<RecordsCell>{tool.purpose}</RecordsCell>
	{/snippet}
</RecordsTable>
