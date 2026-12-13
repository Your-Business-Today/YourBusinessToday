<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import TimesheetOnPhone from './TimesheetOnPhone.svelte';
	import type { ArchivedTimesheet } from '$lib/legacyArchives/jbb/labour/archivedTimesheet';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { timesheets }: { timesheets: ArchivedTimesheet[] } = $props();

	const columns: RecordsColumn<ArchivedTimesheet>[] = [
		{ key: 'worker', label: 'Worker' },
		{ key: 'day', label: 'Day' },
		{ key: 'costCode', label: 'Cost code', isWideOnly: true },
		{ key: 'hours', label: 'Hours', isFigure: true },
		{ key: 'cost', label: '£', isFigure: true },
		{ key: 'status', label: 'Status', isWideOnly: true }
	];
	const emptyMessage = 'No timesheets this week. Workers log time from their My day page; their submitted hours appear here for approval.';
</script>

<RecordsTable label="Timesheets" {columns} rows={timesheets} keyOf={(timesheet) => timesheet.timesheetId} {emptyMessage}>
	{#snippet cells(timesheet)}
		<RecordsCell label="Worker">{timesheet.workerName}</RecordsCell>
		<RecordsCell label="Day">
			<span class="inline-flex flex-wrap items-center gap-2">
				{timesheet.day}
				{#if timesheet.isFiledLate}<Badge label="Late" tone="warning" />{/if}
				{#if timesheet.isEnteredByOffice}<Badge label="Office" tone="progress" />{/if}
				<TimesheetOnPhone {timesheet} />
			</span>
		</RecordsCell>
		<RecordsCell label="Cost code" isWideOnly>
			{#if timesheet.isUncoded}<Badge label="uncoded" tone="notStarted" />{/if}
			{#if !timesheet.isUncoded}<span class="font-mono">{timesheet.costCode}</span>{/if}
		</RecordsCell>
		<RecordsCell kind="figure" label="Hours">{timesheet.hours}</RecordsCell>
		<RecordsCell kind="figure" label="£">{timesheet.cost}</RecordsCell>
		<RecordsCell label="Status" isWideOnly>
			<span title={timesheet.rejectionReason}><Badge label={timesheet.statusLabel} tone={timesheet.statusTone} /></span>
		</RecordsCell>
	{/snippet}
</RecordsTable>
