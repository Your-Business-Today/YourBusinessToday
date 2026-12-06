<script lang="ts">
	import WaitingPanelTable from './WaitingPanelTable.svelte';
	import type { WaitingGroup } from '$lib/data/waitingOnYou';

	let { group }: { group: WaitingGroup } = $props();
</script>

<section aria-label={group.heading ?? undefined} class="flex flex-col gap-4">
	{#if group.heading !== null}
		<h2 class="pt-2 font-display text-xl font-medium">{group.heading}</h2>
	{/if}
	{#each group.panels as panel (panel.key)}
		<WaitingPanelTable {panel} />
	{/each}
</section>
