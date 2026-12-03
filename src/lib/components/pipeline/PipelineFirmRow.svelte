<script lang="ts">
	import FirmActions from './FirmActions.svelte';
	import FirmCardView from './FirmCardView.svelte';
	import { pickedFirmPage } from '$lib/data/pickedProspects/pickedFirmPage';
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { row, card }: { row: PipelineRow; card: FirmCard | null } = $props();

	const isOpen = $derived(card !== null);
	const href = $derived(isOpen ? pipelineHref(row.stage) : pipelineHref(row.stage, row.companyNumber));
</script>

<li class="border-b border-hairline last:border-b-0">
	<a
		{href}
		data-sveltekit-noscroll
		aria-expanded={isOpen}
		class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-3.5 transition hover:bg-carriage-raised md:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)]"
	>
		<span class="flex min-w-0 flex-col">
			<span class="truncate font-display font-semibold text-chalk">{row.name}</span>
			<span class="text-xs text-chalk-subtle">{row.companyNumber}</span>
		</span>
		<span class="truncate text-sm text-chalk/70">{row.line}</span>
	</a>
	{#if card !== null}
		<FirmCardView {card}>
			{#snippet footer()}
				<FirmActions {card} />
				<a href={pickedFirmPage(card.companyNumber)} class="text-sm text-go hover:underline">Open the firm's own page</a>
			{/snippet}
		</FirmCardView>
	{/if}
</li>
