<script lang="ts">
	import { enhance } from '$app/forms';
	import { tick } from 'svelte';
	import ReadyRankingRow from './ReadyRankingRow.svelte';
	import TickedLineUpBar from './TickedLineUpBar.svelte';
	import { TickedFirms } from '$lib/client/tickedFirms.svelte';
	import { DragToPlace } from '$lib/client/dragToPlace.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { describeTodaysLine } from '$lib/data/approachRanking/readyRanking';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { describeLinedUpPart, draftedPartNote, readySectionTabs } from '$lib/data/pipeline/readySectionTabs';
	import { readySectionKeys, readySectionsOf, sectionHolding, type RankedRow } from '$lib/data/pipeline/readySections';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows, openCompanyNumber, roomToday, nextSending }: { rows: PipelineRow[]; openCompanyNumber: string | null; roomToday: number; nextSending: string } = $props();

	const noLine = -1;
	const sections = $derived(readySectionsOf(rows));
	const { linedUp, drafted } = $derived(sections);
	let selectedKey = $state<string>(readySectionKeys.drafted);
	$effect(() => {
		selectedKey = sectionHolding(sections, openCompanyNumber);
	});
	const isShowingLinedUp = $derived(selectedKey === readySectionKeys.linedUp);
	const hasLinedUp = $derived(linedUp.length > 0);
	const isGoing = $derived(isShowingLinedUp && hasLinedUp);
	const shown = $derived(isShowingLinedUp ? linedUp : drafted);
	const tabs = $derived(readySectionTabs(sections));
	const note = $derived(isShowingLinedUp ? describeLinedUpPart(linedUp.length, nextSending) : draftedPartNote);
	const lastGoingToday = $derived(isShowingLinedUp && linedUp.length > roomToday ? roomToday - 1 : noLine);
	const todaysLine = $derived(describeTodaysLine(roomToday));
	const isTicking = $derived(!isShowingLinedUp && drafted.length > 0);
	const shownNumbers = $derived(shown.map(({ row }) => row.companyNumber));
	const ticked = new TickedFirms();
	const drag = new DragToPlace();
	const tracker = new FormTracker();
	let moveForm: HTMLFormElement;
	let move = $state({ companyNumber: '', place: '' });

	async function moveDropped(place: number, event: DragEvent): Promise<void> {
		const dropped = drag.drop(place, event);
		if (dropped === null) return;
		move = { companyNumber: dropped.key, place: String(dropped.place) };
		await tick();
		moveForm.requestSubmit();
	}
</script>

<form bind:this={moveForm} method="POST" action="?/rank" use:enhance={tracker.submit()} hidden>
	<input type="hidden" name="companyNumber" value={move.companyNumber} />
	<input type="hidden" name="place" value={move.place} />
</form>
{#snippet rankedRow({ row, ranking }: RankedRow)}
	{@const { place } = ranking}
	<ReadyRankingRow
		{row}
		{ranking}
		isOpen={row.companyNumber === openCompanyNumber}
		dropSide={drag.sideAt(place)}
		events={{
			onpickedup: (event) => drag.pickUp(row.companyNumber, place, event),
			onhovered: (event) => drag.hover(place, event),
			ondropped: (event) => moveDropped(place, event),
			onletgo: () => drag.letGo()
		}}
		tick={isTicking ? { isTicked: ticked.isTicked(row.companyNumber), ontoggled: () => ticked.toggle(row.companyNumber) } : null}
	/>
{/snippet}

<div class="flex max-h-[70vh] min-h-0 flex-col md:h-full md:max-h-none">
	<div class="px-3">
		<TabStrip {tabs} bind:selectedKey />
	</div>
	<p class={['border-b border-line px-4 py-1.5 text-xs', isGoing ? 'text-positive' : 'text-ink-subtle']}>{note}</p>
	{#if isTicking}
		<TickedLineUpBar {ticked} shown={shownNumbers} />
	{/if}
	<ol class="min-h-0 flex-1 overflow-y-auto" aria-busy={tracker.isSaving}>
		{#each shown as { row, ranking }, index (row.companyNumber)}
			{@render rankedRow({ row, ranking })}
			{#if index === lastGoingToday}
				<li class="border-b border-positive bg-positive-ground px-4 py-1.5 text-xs text-positive">{todaysLine}</li>
			{/if}
		{/each}
	</ol>
</div>
