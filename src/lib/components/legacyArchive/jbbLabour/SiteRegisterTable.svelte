<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { ArchivedAttendance } from '$lib/legacyArchives/jbb/labour/siteAttendance';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { register }: { register: ArchivedAttendance[] } = $props();

	const columns: RecordsColumn<ArchivedAttendance>[] = [
		{ key: 'date', label: 'Date' },
		{ key: 'worker', label: 'Worker' },
		{ key: 'in', label: 'In' },
		{ key: 'out', label: 'Out' }
	];
</script>

<RecordsTable label="Site register" {columns} rows={register} keyOf={(attendance) => attendance.siteAttendanceId} emptyMessage="No attendance recorded yet.">
	{#snippet cells(attendance)}
		<RecordsCell label="Date">{attendance.day}</RecordsCell>
		<RecordsCell label="Worker">{attendance.workerName}</RecordsCell>
		<RecordsCell label="In">{attendance.signedIn}</RecordsCell>
		<RecordsCell label="Out">
			{#if attendance.hasSignedOut}{attendance.signedOut}{/if}
			{#if !attendance.hasSignedOut}<Badge label="no sign-out" tone="negative" />{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
