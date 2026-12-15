<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedAuditEvent } from '$lib/legacyArchives/jbb/communications/auditEvents';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { events, emptyMessage }: { events: ArchivedAuditEvent[]; emptyMessage: string } = $props();

	const columns: RecordsColumn<ArchivedAuditEvent>[] = [
		{ key: 'when', label: 'When' },
		{ key: 'actor', label: 'Actor', isWideOnly: true },
		{ key: 'event', label: 'Event' },
		{ key: 'pathway', label: 'Pathway', isWideOnly: true },
		{ key: 'record', label: 'Record' },
		{ key: 'detail', label: 'Detail', isWideOnly: true }
	];
</script>

<RecordsTable label="Audit trail" {columns} rows={events} keyOf={(event) => event.eventId} isCardsOnPhone {emptyMessage}>
	{#snippet cells(event)}
		<RecordsCell label="When">{event.moment}</RecordsCell>
		<RecordsCell label="Actor" isWideOnly>{keptTextOf(event.actor)}</RecordsCell>
		<RecordsCell label="Event">{event.eventLabel}</RecordsCell>
		<RecordsCell label="Pathway" isWideOnly>{#if event.pathway !== ''}<Badge label={event.pathway} />{:else}—{/if}</RecordsCell>
		<RecordsCell label="Record">
			{#if event.recordHref !== null}
				<a href={event.recordHref} class="font-mono text-xs underline underline-offset-2">{event.recordReference}</a>
			{:else}
				<span class="font-mono text-xs">{keptTextOf(event.recordReference)}</span>
			{/if}
		</RecordsCell>
		<RecordsCell label="Detail" isWideOnly>{event.detail}</RecordsCell>
	{/snippet}
</RecordsTable>
