<script lang="ts">
	import type { SummaryPoint } from '$lib/data/prospectSummary/prospectSummary';

	let { points }: { points: SummaryPoint[] } = $props();
</script>

<dl class="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm">
	{#each points as point (point.label)}
		<dt class="text-chalk-subtle">{point.label}</dt>
		<dd class="text-chalk/80">{point.value}</dd>
	{/each}
</dl>
