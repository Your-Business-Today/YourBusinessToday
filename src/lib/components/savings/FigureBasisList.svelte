<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { FigureBasis } from '$lib/data/savings/figure';

	let { basis }: { basis: FigureBasis[] } = $props();
</script>

<ul class="mt-2 flex flex-col gap-1.5 text-left text-sm font-normal whitespace-normal">
	{#each basis as source (source.label)}
		<li class="flex flex-wrap items-baseline gap-2">
			<Badge label={source.isAssumption ? 'Assumption' : 'Their answer'} tone={source.isAssumption ? 'warning' : 'positive'} />
			<span class="text-chalk">{source.label}:</span>
			<span class="text-chalk-muted">{source.statement}</span>
		</li>
	{/each}
</ul>
