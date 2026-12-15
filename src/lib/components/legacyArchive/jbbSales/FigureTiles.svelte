<script lang="ts">
	import StatTile from '$lib/components/workspace/StatTile.svelte';

	let { tiles }: { tiles: { label: string; value: string }[] } = $props();
</script>

<div class="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
	{#each tiles as tile (tile.label)}
		<StatTile label={tile.label} value={tile.value} />
	{/each}
</div>
