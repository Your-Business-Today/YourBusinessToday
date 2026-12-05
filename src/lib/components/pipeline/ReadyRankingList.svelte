<script lang="ts">
	import { showWhenOpen } from '$lib/client/showWhenOpen';
	import { describeFiguresAndFit, describeKind, describeTodaysLine } from '$lib/data/approachRanking/readyRanking';
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows, openCompanyNumber, roomToday }: { rows: PipelineRow[]; openCompanyNumber: string | null; roomToday: number } = $props();

	const ranked = $derived(rows.flatMap((row) => (row.ranking === null ? [] : [{ row, ranking: row.ranking }])));
	const lastGoingToday = $derived(ranked.findLastIndex(({ ranking }) => ranking.place <= roomToday));
	const todaysLine = $derived(describeTodaysLine(roomToday));
	const lineClasses = 'border-b border-go/60 bg-go/5 px-4 py-1.5 text-xs text-go';
</script>

<ol class="flex max-h-[70vh] flex-col overflow-y-auto">
	{#if lastGoingToday < 0}
		<li class={lineClasses}>{todaysLine}</li>
	{/if}
	{#each ranked as { row, ranking }, index (row.companyNumber)}
		{@const isOpen = row.companyNumber === openCompanyNumber}
		<li use:showWhenOpen={isOpen} class="border-b border-hairline last:border-b-0">
			<a
				href={pipelineHref(row.stage, row.companyNumber)}
				data-sveltekit-noscroll
				aria-current={isOpen ? 'true' : undefined}
				class="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 border-l-2 px-4 py-2.5 transition hover:bg-carriage-raised"
				class:border-go={isOpen}
				class:bg-carriage-raised={isOpen}
				class:border-transparent={!isOpen}
			>
				<span class="font-display text-sm font-semibold text-chalk-subtle tabular-nums">{ranking.place}</span>
				<span class="flex min-w-0 flex-col">
					<span class="truncate font-display text-sm font-semibold text-chalk">{row.name}</span>
					<span class="truncate text-xs text-chalk/70">{describeKind(ranking)}</span>
					<span class="text-xs text-chalk-subtle">{describeFiguresAndFit(ranking)}</span>
					<span class="text-xs text-go" hidden={!ranking.isLinedUp}>Lined up</span>
					<span class="text-xs text-caution" hidden={!ranking.hasNoteWaiting}>A note waits for an answer</span>
				</span>
			</a>
		</li>
		{#if index === lastGoingToday}
			<li class={lineClasses}>{todaysLine}</li>
		{/if}
	{/each}
</ol>
