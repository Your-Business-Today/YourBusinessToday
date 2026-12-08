<script lang="ts">
	import { showWhenOpen } from '$lib/client/showWhenOpen';
	import { describeFiguresAndFit, describeKind, type ReadyRanking } from '$lib/data/approachRanking/readyRanking';
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	type RowTick = { isTicked: boolean; ontoggled: () => void };

	let { row, ranking, isOpen, tick }: { row: PipelineRow; ranking: ReadyRanking; isOpen: boolean; tick: RowTick | null } = $props();
</script>

<li
	use:showWhenOpen={isOpen}
	class="flex border-b border-l-2 border-b-line transition hover:bg-raised"
	class:border-l-positive={isOpen}
	class:bg-raised={isOpen}
	class:border-l-transparent={!isOpen}
>
	{#if tick !== null}
		<label class="flex items-center pr-1 pl-4" title="Tick to line up with others">
			<input type="checkbox" checked={tick.isTicked} onchange={tick.ontoggled} aria-label={`Tick ${row.name}`} class="size-4 accent-action" />
		</label>
	{/if}
	<a
		href={pipelineHref(row.stage, row.companyNumber)}
		data-sveltekit-noscroll
		aria-current={isOpen ? 'true' : undefined}
		class="grid min-w-0 flex-1 grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2 py-2.5 pr-4 pl-3"
	>
		<span class="font-display text-sm font-semibold text-ink-subtle tabular-nums">{ranking.place}</span>
		<span class="flex min-w-0 flex-col">
			<span class="truncate font-display text-sm font-semibold text-ink">{row.name}</span>
			<span class="truncate text-xs text-ink-muted">{describeKind(ranking)}</span>
			<span class="text-xs text-ink-subtle">{describeFiguresAndFit(ranking)}</span>
			<span class="text-xs text-caution" hidden={!ranking.hasNoteWaiting}>A note waits for an answer</span>
		</span>
	</a>
</li>
