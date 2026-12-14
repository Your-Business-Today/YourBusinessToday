<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { enteredOf, reportTitleOf, type ArchivedContractorsReport } from '$lib/legacyArchives/jbb/contractorsReports/archivedContractorsReport';
	import { contractorsReportHrefOf, selectedUpdateCountOf } from '$lib/legacyArchives/jbb/contractorsReports/reportListing';
	import { listDayOf } from '$lib/legacyArchives/jbb/contractorsReports/reportDates';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { reports }: { reports: ArchivedContractorsReport[] } = $props();

	const columns: RecordsColumn<ArchivedContractorsReport>[] = [
		{ key: 'report', label: 'Report' },
		{ key: 'weekEnding', label: 'Week ending' },
		{ key: 'valuation', label: 'Valuation No.', isWideOnly: true },
		{ key: 'preparedBy', label: 'Prepared by', isWideOnly: true },
		{ key: 'issuedTo', label: 'Issued to', isWideOnly: true },
		{ key: 'dateOfIssue', label: 'Date of issue', isWideOnly: true },
		{ key: 'updates', label: 'Updates' }
	];
</script>

<RecordsTable
	label="Contractor's Reports"
	{columns}
	rows={reports}
	keyOf={(report) => report.contractorsReportId}
	emptyMessage="No Contractor's Reports yet."
>
	{#snippet cells(report)}
		<RecordsCell label="Report"><a href={contractorsReportHrefOf(report)} class="text-ink underline-offset-2 hover:underline">{reportTitleOf(report)}</a></RecordsCell>
		<RecordsCell label="Week ending">{listDayOf(report.periodEnd)}</RecordsCell>
		<RecordsCell label="Valuation No." isWideOnly>{enteredOf(report.valuationNumber)}</RecordsCell>
		<RecordsCell label="Prepared by" isWideOnly>{enteredOf(report.preparedByName)}</RecordsCell>
		<RecordsCell label="Issued to" isWideOnly>{enteredOf(report.issuedTo)}</RecordsCell>
		<RecordsCell label="Date of issue" isWideOnly>{listDayOf(report.dateOfIssue)}</RecordsCell>
		<RecordsCell label="Updates">{selectedUpdateCountOf(report)}</RecordsCell>
	{/snippet}
</RecordsTable>
