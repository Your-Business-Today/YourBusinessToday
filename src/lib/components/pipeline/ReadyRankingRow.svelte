<script lang="ts">
	import { showWhenOpen } from '$lib/client/showWhenOpen';
	import { describeFiguresAndFit, describeKind, type ReadyRanking } from '$lib/data/approachRanking/readyRanking';
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';
	import type { DropSide } from '$lib/client/dragToPlace.svelte';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	type RowEvents = { onpickedup: (event: DragEvent) => void; onhovered: (event: DragEvent) => void; ondropped: (event: DragEvent) => void; onletgo: () => void };

	const dropShadows: Record<DropSide, string> = { above: 'shadow-[inset_0_3px_0_var(--color-action)]', below: 'shadow-[inset_0_-3px_0_var(--color-action)]' };

	type RowTick = { isTicked: boolean; ontoggled: () => void };

	let { row, ranking, isOpen, dropSide, events, tick }: { row: PipelineRow; ranking: ReadyRanking; isOpen: boolean; dropSide: DropSide | null; events: RowEvents; tick: RowTick | null } = $props();
</script>

<li
	use:showWhenOpen={isOpen}
	draggable="true"
	ondragstart={events.onpickedup}
	ondragover={events.onhovered}
	ondrop={events.ondropped}
	ondragend={events.onletgo}
	class={['flex border-b border-line', dropSide !== null && dropShadows[dropSide]]}
>
	{#if tick !== null}
		<label class="flex items-center pl-3" title="Tick to line up with others">
			<input type="checkbox" checked={tick.isTicked} onchange={tick.ontoggled} aria-label={`Tick ${row.name}`} class="size-4 accent-action" />
		</label>
	{/if}
	<a
		href={pipelineHref(row.stage, row.companyNumber)}
		draggable="false"
		data-sveltekit-noscroll
		aria-current={isOpen ? 'true' : undefined}
		class="grid min-w-0 flex-1 grid-cols-[1rem_1.75rem_minmax(0,1fr)] gap-x-2 border-l-2 py-2.5 pr-4 pl-2 transition hover:bg-raised"
		class:border-positive={isOpen}
		class:bg-raised={isOpen}
		class:border-transparent={!isOpen}
	>
		<span class="cursor-grab text-ink-faint select-none" title="Drag to move" aria-hidden="true">⠿</span>
		<span class="font-display text-sm font-semibold text-ink-subtle tabular-nums">{ranking.place}</span>
		<span class="flex min-w-0 flex-col">
			<span class="truncate font-display text-sm font-semibold text-ink">{row.name}</span>
			<span class="truncate text-xs text-ink-muted">{describeKind(ranking)}</span>
			<span class="text-xs text-ink-subtle">{describeFiguresAndFit(ranking)}</span>
			<span class="text-xs text-caution" hidden={!ranking.hasNoteWaiting}>A note waits for an answer</span>
		</span>
	</a>
</li>
