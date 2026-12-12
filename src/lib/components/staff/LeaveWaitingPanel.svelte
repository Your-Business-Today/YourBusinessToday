<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import LeaveRequestMoves from './LeaveRequestMoves.svelte';
	import { daysInWords, leaveDaysInWords, leaveNoteOf, nothingWaiting, waitingPanelTitle } from './leaveWords';
	import type { WaitingLeave } from '$lib/data/staff/leave/personLeave';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { StaffMember } from '$lib/data/staff/staffDetails';

	let {
		waiting,
		today,
		recordHref,
		refusal = ''
	}: { waiting: WaitingLeave[]; today: string; recordHref: (person: StaffMember) => string; refusal?: string } = $props();

	const columns: RecordsColumn<WaitingLeave>[] = [
		{ key: 'person', label: 'Who' },
		{ key: 'days', label: 'Days off' },
		{ key: 'counted', label: 'Counts' },
		{ key: 'note', label: 'Note' },
		{ key: 'moves', label: '' }
	];
</script>

<DashboardPanel title={waitingPanelTitle} count={waiting.length} errorMessage={refusal}>
	<RecordsTable label={waitingPanelTitle} {columns} rows={waiting} keyOf={({ request }) => request.id} emptyMessage={nothingWaiting} isCardsOnPhone>
		{#snippet cells({ member, request })}
			<RecordsCell kind="link" label="Who" href={recordHref(member)}>{member.fullName}</RecordsCell>
			<RecordsCell label="Days off">{leaveDaysInWords(request)}</RecordsCell>
			<RecordsCell kind="figure" label="Counts">{daysInWords(request.daysCounted)}</RecordsCell>
			<RecordsCell label="Note">{leaveNoteOf(request)}</RecordsCell>
			<RecordsCell kind="actions"><LeaveRequestMoves {request} {today} isOwn={false} canDecide /></RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
