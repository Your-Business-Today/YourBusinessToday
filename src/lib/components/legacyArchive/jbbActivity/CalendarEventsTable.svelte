<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { CalendarEventRow } from '$lib/legacyArchives/jbb/calendar/calendarEvents';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { events, isShowingProject = false, emptyMessage }: { events: CalendarEventRow[]; isShowingProject?: boolean; emptyMessage: string } = $props();

	const projectColumn: RecordsColumn<CalendarEventRow> = { key: 'project', label: 'Project' };
	const columns: RecordsColumn<CalendarEventRow>[] = $derived([
		{ key: 'day', label: 'Day' },
		{ key: 'time', label: 'Time' },
		{ key: 'title', label: 'Event' },
		{ key: 'kind', label: 'Kind', isWideOnly: true },
		...(isShowingProject ? [projectColumn] : []),
		{ key: 'bookedBy', label: 'Booked by', isWideOnly: true },
		{ key: 'reference', label: 'Ref', isWideOnly: true }
	]);
</script>

<RecordsTable label="Calendar" {columns} rows={events} keyOf={(event) => event.calendarEventId} isCardsOnPhone {emptyMessage}>
	{#snippet cells(event)}
		<RecordsCell label="Day">{event.day}{#if event.lastDay !== ''}<span class="text-ink-subtle"> to {event.lastDay}</span>{/if}</RecordsCell>
		<RecordsCell label="Time">{event.time || '—'}</RecordsCell>
		<RecordsCell label="Event">
			<span title={event.notes}>{event.title}</span>
			{#if event.isCompanyEvent}<Badge label="Company" />{/if}
			{#if event.isClientVisible}<Badge label="Client" tone="progress" />{/if}
		</RecordsCell>
		<RecordsCell label="Kind" isWideOnly>{event.kind}</RecordsCell>
		{#if isShowingProject}<RecordsCell label="Project">{event.project || '—'}</RecordsCell>{/if}
		<RecordsCell label="Booked by" isWideOnly>{event.bookedBy || '—'}</RecordsCell>
		<RecordsCell label="Ref" isWideOnly><span class="font-mono">{event.reference}</span></RecordsCell>
	{/snippet}
</RecordsTable>
