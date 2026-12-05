<script lang="ts">
	import type { SummaryPoint } from '$lib/data/prospectSummary/prospectSummary';

	let { points }: { points: SummaryPoint[] } = $props();
</script>

<dl class="flex max-w-2xl flex-col text-sm">
	{#each points as point (point.label)}
		<div class="grid grid-cols-[minmax(0,11rem)_minmax(0,1fr)] gap-x-6 border-b border-hairline py-2.5 last:border-b-0">
			<dt class="text-chalk-subtle">{point.label}</dt>
			<dd class="font-medium text-chalk">{point.value}</dd>
		</div>
	{/each}
</dl>
