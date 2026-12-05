<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { showWhenOpen } from '$lib/client/showWhenOpen';
	import { describeFiguresAndFit, describeKind, sendingStatusOf, type ReadyRanking } from '$lib/data/approachRanking/readyRanking';
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';
	import type { DropSide } from '$lib/client/dragToPlace.svelte';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	type RowEvents = { onpickedup: (event: DragEvent) => void; onhovered: (event: DragEvent) => void; ondropped: (event: DragEvent) => void; onletgo: () => void };

	const dropShadows: Record<DropSide, string> = { above: 'shadow-[inset_0_3px_0_var(--color-go)]', below: 'shadow-[inset_0_-3px_0_var(--color-go)]' };

	let { row, ranking, isOpen, dropSide, events }: { row: PipelineRow; ranking: ReadyRanking; isOpen: boolean; dropSide: DropSide | null; events: RowEvents } = $props();

	const status = $derived(sendingStatusOf(ranking));
</script>

<li
	use:showWhenOpen={isOpen}
	draggable="true"
	ondragstart={events.onpickedup}
	ondragover={events.onhovered}
	ondrop={events.ondropped}
	ondragend={events.onletgo}
	class={['border-b border-hairline', dropSide !== null && dropShadows[dropSide]]}
>
	<a
		href={pipelineHref(row.stage, row.companyNumber)}
		draggable="false"
		data-sveltekit-noscroll
		aria-current={isOpen ? 'true' : undefined}
		class="grid grid-cols-[1rem_1.75rem_minmax(0,1fr)] gap-x-2 border-l-2 py-2.5 pr-4 pl-2 transition hover:bg-carriage-raised"
		class:border-go={isOpen}
		class:bg-carriage-raised={isOpen}
		class:border-transparent={!isOpen}
	>
		<span class="cursor-grab text-chalk-faint select-none" title="Drag to move" aria-hidden="true">⠿</span>
		<span class="font-display text-sm font-semibold text-chalk-subtle tabular-nums">{ranking.place}</span>
		<span class="flex min-w-0 flex-col">
			<span class="flex items-center justify-between gap-2">
				<span class="truncate font-display text-sm font-semibold text-chalk">{row.name}</span>
				<Badge label={status.label} tone={status.tone} hasDot={ranking.isLinedUp} />
			</span>
			<span class="truncate text-xs text-chalk/70">{describeKind(ranking)}</span>
			<span class="text-xs text-chalk-subtle">{describeFiguresAndFit(ranking)}</span>
			<span class="text-xs text-caution" hidden={!ranking.hasNoteWaiting}>A note waits for an answer</span>
		</span>
	</a>
</li>
