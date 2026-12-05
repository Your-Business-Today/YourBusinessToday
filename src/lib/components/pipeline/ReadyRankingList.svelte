<script lang="ts">
	import { enhance } from '$app/forms';
	import { tick } from 'svelte';
	import ReadyRankingRow from './ReadyRankingRow.svelte';
	import { DragToPlace } from '$lib/client/dragToPlace.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { describeTodaysLine } from '$lib/data/approachRanking/readyRanking';
	import { readySectionsOf, type RankedRow } from '$lib/data/pipeline/readySections';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows, openCompanyNumber, roomToday, nextSending }: { rows: PipelineRow[]; openCompanyNumber: string | null; roomToday: number; nextSending: string } = $props();

	const noLine = -1;
	const { linedUp, drafted } = $derived(readySectionsOf(rows));
	const lastGoingToday = $derived(linedUp.length > roomToday ? roomToday - 1 : noLine);
	const todaysLine = $derived(describeTodaysLine(roomToday));
	const linedUpNote = $derived(linedUp.length === 0 ? 'Nothing is lined up, so nothing will be sent.' : `Next sending ${nextSending}.`);
	const headingClasses = 'sticky top-0 z-10 flex flex-col gap-0.5 border-b border-hairline bg-carriage px-4 py-2 font-display text-xs font-semibold';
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
	/>
{/snippet}

<ol class="flex max-h-[70vh] flex-col overflow-y-auto md:h-full md:max-h-none" aria-busy={tracker.isSaving}>
	<li class={headingClasses}>
		<span class="text-go">Lined up to send · {linedUp.length}</span>
		<span class="font-sans font-normal text-chalk-subtle">{linedUpNote}</span>
	</li>
	{#each linedUp as { row, ranking }, index (row.companyNumber)}
		{@render rankedRow({ row, ranking })}
		{#if index === lastGoingToday}
			<li class="border-b border-go/60 bg-go/5 px-4 py-1.5 text-xs text-go">{todaysLine}</li>
		{/if}
	{/each}
	<li class={headingClasses}>
		<span class="text-chalk">Drafted, not lined up · {drafted.length}</span>
		<span class="font-sans font-normal text-chalk-subtle">These wait here and are not sent.</span>
	</li>
	{#each drafted as { row, ranking } (row.companyNumber)}
		{@render rankedRow({ row, ranking })}
	{/each}
</ol>
