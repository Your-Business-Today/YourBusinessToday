<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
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
	import { sendingStatusOf, sendingStatuses, type ReadyRanking } from '$lib/data/approachRanking/readyRanking';

	let { card, stepping, ranking, nextSending }: { card: FirmCard | null; stepping: FirmStepping | null; ranking: ReadyRanking | null; nextSending: string } = $props();

	const kindOfBusiness = $derived(card?.summary?.kindOfBusiness ?? '');
	const status = $derived(ranking === null ? null : sendingStatusOf(ranking));
</script>

<div class="flex min-h-0 min-w-0 flex-col">
	{#if card === null}
		<EmptyState message="Pick a firm on the left to read its email." />
	{:else}
		<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 pt-4">
			<div class="flex min-w-0 flex-col">
				<div class="flex min-w-0 items-center gap-3">
					<h2 class="min-w-0 truncate font-display text-xl font-semibold text-chalk">{card.name}</h2>
					{#if status !== null}
						<Badge label={status.label} tone={status.tone} hasDot={status === sendingStatuses.linedUp} />
					{/if}
				</div>
				<p class="text-xs text-chalk-subtle" hidden={kindOfBusiness === ''}>{kindOfBusiness}</p>
			</div>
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
					<LineUpControls companyNumber={card.companyNumber} isLinedUp={ranking.isLinedUp} {nextSending} />
				{/if}
				<FirmActions {card} />
				<a href={pickedFirmPage(card.companyNumber)} class="text-sm text-go hover:underline">Open the firm's own page</a>
			{/snippet}
		</FirmCardView>
	{/if}
</div>
