<script lang="ts">
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import { profitTilesOf } from '$lib/legacyArchives/jbb/finance/profit/profitTiles';
	import type { ProfitProject } from '$lib/legacyArchives/jbb/finance/profit/profitSelection';

	let { entries }: { entries: ProfitProject[] } = $props();

	const tiles = $derived(profitTilesOf(entries.map(({ project, figures }) => ({ name: project.name, figures }))));
	const tileTones = { plain: 'plain', muted: 'plain', positive: 'go', negative: 'attention' } as const;
</script>

<div class="grid grid-cols-1 gap-2 sm:gap-3 md:grid-cols-3">
	{#each tiles as tile (tile.label)}
		<StatTile label={tile.label} value={tile.figure} caption={tile.line} tone={tileTones[tile.tone]} />
	{/each}
</div>
