<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { ListedVatReturn } from '$lib/data/books/vatReturn/listedVatReturn';

	let { filedReturns }: { filedReturns: ListedVatReturn[] } = $props();

	const columns: RecordsColumn<ListedVatReturn>[] = [
		{ key: 'period', label: 'Period' },
		{ key: 'net', label: 'Net VAT' },
		{ key: 'filedAt', label: 'Marked filed', isWideOnly: true },
		{ key: 'withHmrc', label: 'With HMRC', isWideOnly: true }
	];
	const emptyMessage = 'No VAT return has been marked filed yet; every period is open.';
</script>

<RecordsTable label="Filed VAT returns" {columns} rows={filedReturns} keyOf={(filed) => filed.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(filed)}
		<RecordsCell label="Period">{filed.period}</RecordsCell>
		<RecordsCell label="Net VAT">{filed.net}</RecordsCell>
		<RecordsCell label="Marked filed" isWideOnly>{filed.filedAt}</RecordsCell>
		<RecordsCell label="With HMRC" isWideOnly>{filed.withHmrc}</RecordsCell>
	{/snippet}
</RecordsTable>
