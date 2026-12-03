<script lang="ts">
	import CardEmail from './CardEmail.svelte';
	import CardFindings from './CardFindings.svelte';
	import { pipelineStageLabels } from '$lib/data/pipeline/pipelineStages';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';
	import type { Snippet } from 'svelte';

	let { card, footer }: { card: FirmCard; footer?: Snippet } = $props();
</script>

<div class="flex flex-col bg-night">
	<p class="px-6 pt-4 text-xs text-chalk-subtle">{pipelineStageLabels[card.stage]} · {card.line}</p>
	<div class="grid grid-cols-1 divide-y divide-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
		<CardFindings {card} />
		<CardEmail approach={card.approach} />
	</div>
	{#if footer}
		<div class="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-6 py-4">
			{@render footer()}
		</div>
	{/if}
</div>
