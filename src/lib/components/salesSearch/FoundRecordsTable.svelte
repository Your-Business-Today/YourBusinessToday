<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { FoundRecord } from '$lib/data/salesSearch/salesSearch';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { found, emptyMessage }: { found: FoundRecord[]; emptyMessage: string } = $props();

	const columns: RecordsColumn<FoundRecord>[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'standing', label: 'Where it is' },
		{ key: 'detail', label: 'Detail' }
	];
</script>

<RecordsTable label="What the search found" {columns} rows={found} keyOf={(record) => record.key} {emptyMessage}>
	{#snippet cells(record)}
		<RecordsCell kind="link"><a href={record.href} class="hover:text-negative">{record.name}</a></RecordsCell>
		<RecordsCell kind="status" label="Where it is">{record.standing}</RecordsCell>
		<RecordsCell label="Detail">{record.detail}</RecordsCell>
	{/snippet}
</RecordsTable>
