<script lang="ts">
	import { enhance } from '$app/forms';
	import { tick } from 'svelte';
	import ReadyRankingRow from './ReadyRankingRow.svelte';
	import { DragToPlace } from '$lib/client/dragToPlace.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { describeTodaysLine } from '$lib/data/approachRanking/readyRanking';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows, openCompanyNumber, roomToday }: { rows: PipelineRow[]; openCompanyNumber: string | null; roomToday: number } = $props();

	const ranked = $derived(rows.flatMap((row) => (row.ranking === null ? [] : [{ row, ranking: row.ranking }])));
	const lastGoingToday = $derived(ranked.findLastIndex(({ ranking }) => ranking.place <= roomToday));
	const todaysLine = $derived(describeTodaysLine(roomToday));
	const lineClasses = 'border-b border-go/60 bg-go/5 px-4 py-1.5 text-xs text-go';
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
<ol class="flex max-h-[70vh] flex-col overflow-y-auto md:h-full md:max-h-none" aria-busy={tracker.isSaving}>
	{#if lastGoingToday < 0}
		<li class={lineClasses}>{todaysLine}</li>
	{/if}
	{#each ranked as { row, ranking }, index (row.companyNumber)}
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
		{#if index === lastGoingToday}
			<li class={lineClasses}>{todaysLine}</li>
		{/if}
	{/each}
</ol>
