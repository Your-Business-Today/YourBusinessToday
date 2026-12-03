<script lang="ts">
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { HistoryStep } from '$lib/data/pipeline/firmHistory';

	let { history, leadHref, meetingHref }: { history: HistoryStep[]; leadHref: string | null; meetingHref: string | null } = $props();
</script>

<div class="flex min-w-0 flex-col gap-3 p-6">
	<h3 class="font-display text-xs font-semibold tracking-widest text-chalk-subtle uppercase">History</h3>
	<ol class="flex flex-col gap-2 text-sm">
		{#each history as step (step.at + step.said)}
			<li class="flex flex-wrap gap-x-2 text-chalk/70">
				<span class="text-chalk/40">{formatBritishDate(step.at)}</span>
				<span class="text-chalk">{step.said}</span>
			</li>
		{/each}
	</ol>
	<div class="flex flex-wrap gap-4 text-sm">
		{#if leadHref !== null}
			<a href={leadHref} class="text-go hover:underline">Open the lead</a>
		{/if}
		{#if meetingHref !== null}
			<a href={meetingHref} class="text-go hover:underline">Open the meeting</a>
		{/if}
	</div>
</div>
