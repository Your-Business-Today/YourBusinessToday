<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { calendarTitle } from './absenceWords';
	import { nobodyOff, offDaysInWords } from './calendarWords';
	import { daysInWords } from './leaveWords';
	import type { CalendarRow } from '$lib/data/staff/absence/teamCalendar';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rows }: { rows: CalendarRow[] } = $props();

	const columns: RecordsColumn<CalendarRow>[] = [
		{ key: 'person', label: 'Who' },
		{ key: 'days', label: 'Days off' },
		{ key: 'count', label: 'Working days off' }
	];
</script>

<RecordsTable label={calendarTitle} {columns} {rows} keyOf={(row) => row.staffMemberId} emptyMessage={nobodyOff} isCardsOnPhone>
	{#snippet cells(row)}
		<RecordsCell label="Who">{row.fullName}</RecordsCell>
		<RecordsCell label="Days off">{offDaysInWords(row.offDays)}</RecordsCell>
		<RecordsCell kind="figure" label="Working days off">{daysInWords(row.offDayCount)}</RecordsCell>
	{/snippet}
</RecordsTable>
