<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	type ListedReport = { key: string; title: string; caption: string; href: string; downloadHref: string };

	let { reports }: { reports: ListedReport[] } = $props();

	const columns: RecordsColumn<ListedReport>[] = [
		{ key: 'title', label: 'Report' },
		{ key: 'caption', label: 'Covers', isWideOnly: true },
		{ key: 'download', label: '' }
	];
</script>

<RecordsTable label="Every report" {columns} rows={reports} keyOf={(report) => report.key} isCardsOnPhone>
	{#snippet cells(report)}
		<RecordsCell kind="link" href={report.href} label="Report">{report.title}</RecordsCell>
		<RecordsCell label="Covers" isWideOnly>{report.caption}</RecordsCell>
		<RecordsCell label="">
			<a href={report.downloadHref} class="underline" download>Download CSV</a>
		</RecordsCell>
	{/snippet}
</RecordsTable>
