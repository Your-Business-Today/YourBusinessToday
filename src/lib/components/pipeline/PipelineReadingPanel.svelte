<script lang="ts">
	import CardTitle from './CardTitle.svelte';
	import CardFit from './CardFit.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FirmActions from './FirmActions.svelte';
	import FirmCardView from './FirmCardView.svelte';
	import LineUpControls from './LineUpControls.svelte';
	import FirmStepper from './FirmStepper.svelte';
	import RankControls from './RankControls.svelte';
	import { pickedFirmPage } from '$lib/data/pickedProspects/pickedFirmPage';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';
	import type { FirmStepping } from '$lib/data/pipeline/pipelineStepping';
	import { sendingStatusOf, type ReadyRanking } from '$lib/data/approachRanking/readyRanking';

	let { card, stepping, ranking, nextSending }: { card: FirmCard | null; stepping: FirmStepping | null; ranking: ReadyRanking | null; nextSending: string } = $props();

	const status = $derived(ranking === null ? null : sendingStatusOf(ranking));
</script>

<div class="flex min-h-0 min-w-0 flex-col">
	{#if card === null}
		<EmptyState message="Pick a firm on the left to read its email." />
	{:else}
		<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 pt-4">
			<CardTitle name={card.name} summary={card.summary} {status} />
			{#if stepping !== null}
				<FirmStepper {stepping} />
			{/if}
		</div>
		{#if ranking !== null}
			<RankControls companyNumber={card.companyNumber} {ranking} />
		{/if}
		{#if card.summary !== null}
			<CardFit summary={card.summary} />
		{/if}
		<FirmCardView {card}>
			{#snippet footer()}
				{#if ranking !== null}
					<LineUpControls companyNumber={card.companyNumber} isLinedUp={ranking.isLinedUp} sendOn={ranking.sendOn} {nextSending} />
				{/if}
				<FirmActions {card} />
				<a href={pickedFirmPage(card.companyNumber)} class="text-sm text-positive hover:underline">Open the firm's own page</a>
			{/snippet}
		</FirmCardView>
	{/if}
</div>
