<script lang="ts">
	import { appMockupTiles } from '$lib/data/home/appMockup';
</script>

<div class="grid grid-cols-4 gap-1.5">
	{#each appMockupTiles as tile (tile.label)}
		<div class="rounded-md border border-line bg-surface p-1.5">
			<p class="text-[0.38rem] text-ink-subtle">{tile.label}</p>
			<p class="font-display text-xs font-semibold">{tile.value}</p>
			<p class="text-[0.36rem] text-positive">{tile.note}</p>
		</div>
	{/each}
</div>
