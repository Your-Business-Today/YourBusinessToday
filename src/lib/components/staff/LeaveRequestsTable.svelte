<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import LeaveRequestMoves from './LeaveRequestMoves.svelte';
	import { daysInWords, holidayPanelTitle, leaveDaysInWords, leaveNoteOf, noRequests } from './leaveWords';
	import { leaveStandingLabels } from '$lib/data/staff/leave/leaveRules';
	import type { LeaveRequest } from '$lib/data/staff/leave/leaveRequest';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { requests, today, isOwn, canDecide }: { requests: LeaveRequest[]; today: string; isOwn: boolean; canDecide: boolean } = $props();

	const columns: RecordsColumn<LeaveRequest>[] = [
		{ key: 'days', label: 'Days off' },
		{ key: 'counted', label: 'Counts' },
		{ key: 'standing', label: 'Standing' },
		{ key: 'note', label: 'Note' },
		{ key: 'moves', label: '' }
	];
</script>

<RecordsTable label={holidayPanelTitle} {columns} rows={requests} keyOf={(request) => request.id} emptyMessage={noRequests} isCardsOnPhone>
	{#snippet cells(request)}
		<RecordsCell label="Days off">{leaveDaysInWords(request)}</RecordsCell>
		<RecordsCell kind="figure" label="Counts">{daysInWords(request.daysCounted)}</RecordsCell>
		<RecordsCell kind="status" label="Standing">{leaveStandingLabels[request.standing]}</RecordsCell>
		<RecordsCell label="Note">{leaveNoteOf(request)}</RecordsCell>
		<RecordsCell kind="actions"><LeaveRequestMoves {request} {today} {isOwn} {canDecide} /></RecordsCell>
	{/snippet}
</RecordsTable>
