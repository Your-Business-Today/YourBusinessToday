<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { summariseEventDetail } from '$lib/data/eventDetailSummary';
	import { clientEventLabels } from '$lib/data/clientEventLabels';
	import type { ClientEvent } from '$lib/server/clients/clientEventRecord';

	let { events }: { events: ClientEvent[] } = $props();

</script>

<ol class="flex flex-col gap-2 text-sm">
	{#each events as event (event.id)}
		<li class="flex flex-wrap gap-x-3 text-ink-subtle">
			<span class="text-ink-faint">{formatBritishDate(event.createdAt)}</span>
			<span class="text-ink">{clientEventLabels[event.kind]}</span>
			<span>{summariseEventDetail(event.detail)}</span>
		</li>
	{:else}
		<li><EmptyState message="Nothing has happened with this client yet." /></li>
	{/each}
</ol>
