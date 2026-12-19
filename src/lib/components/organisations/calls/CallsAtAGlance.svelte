<script lang="ts">
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import type { CallsAtAGlance } from '$lib/data/phoneLines/weeklyCallReview';

	let { glance }: { glance: CallsAtAGlance } = $props();

	const tiles = $derived([
		{ label: 'Calls', value: glance.calls },
		{ label: 'Messages', value: glance.messages },
		{ label: 'Put through', value: glance.putThrough },
		{ label: 'Hung up silent', value: glance.silent },
		{ label: 'Sales and noise', value: glance.noise },
		{ label: 'Urgent', value: glance.urgent }
	]);
</script>

<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
	{#each tiles as tile (tile.label)}
		<StatTile label={tile.label} value={String(tile.value)} />
	{/each}
</div>
