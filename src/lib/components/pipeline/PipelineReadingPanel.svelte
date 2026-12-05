<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FirmActions from './FirmActions.svelte';
	import FirmCardView from './FirmCardView.svelte';
	import FirmStepper from './FirmStepper.svelte';
	import { pickedFirmPage } from '$lib/data/pickedProspects/pickedFirmPage';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';
	import type { FirmStepping } from '$lib/data/pipeline/pipelineStepping';

	let { card, stepping }: { card: FirmCard | null; stepping: FirmStepping | null } = $props();
</script>

<div class="flex min-w-0 flex-col">
	{#if card === null}
		<EmptyState message="Pick a firm on the left to read its email." />
	{:else}
		{#if stepping !== null}
			<FirmStepper {stepping} />
		{/if}
		<h2 class="px-6 pt-4 font-display text-lg font-semibold text-chalk">{card.name}</h2>
		<FirmCardView {card}>
			{#snippet footer()}
				<FirmActions {card} />
				<a href={pickedFirmPage(card.companyNumber)} class="text-sm text-go hover:underline">Open the firm's own page</a>
			{/snippet}
		</FirmCardView>
	{/if}
</div>
