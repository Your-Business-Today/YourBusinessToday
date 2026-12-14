<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { reportGroupsOf, reportMadeByOf, reportPeriodOf, type ArchivedProgressReport } from '$lib/legacyArchives/jbb/progress/archivedProgressReport';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { reports }: { reports: ArchivedProgressReport[] } = $props();

	const columns: RecordsColumn<ArchivedProgressReport>[] = [
		{ key: 'title', label: 'Report' },
		{ key: 'period', label: 'Period' },
		{ key: 'groups', label: 'Photo groups', isWideOnly: true },
		{ key: 'created', label: 'Created', isWideOnly: true }
	];
</script>

<RecordsTable label="Progress reports" {columns} rows={reports} keyOf={(report) => report.progressReportId} emptyMessage="No progress reports yet.">
	{#snippet cells(report)}
		<RecordsCell label="Report">{report.title}</RecordsCell>
		<RecordsCell label="Period">{reportPeriodOf(report)}</RecordsCell>
		<RecordsCell label="Photo groups" isWideOnly>{reportGroupsOf(report)}</RecordsCell>
		<RecordsCell label="Created" isWideOnly>{reportMadeByOf(report)}</RecordsCell>
	{/snippet}
</RecordsTable>
