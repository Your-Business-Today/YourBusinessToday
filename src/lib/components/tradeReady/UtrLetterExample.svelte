<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';

	const context = tradeReady();
	const { setUp: wording } = $derived(context.wording);
	const exampleReference = '12345 67890';
	const lineWidths = ['w-11/12', 'w-4/5', 'w-5/6'];
</script>

<figure class="flex flex-col gap-3 rounded-md border border-line bg-raised p-4" role="img" aria-label={wording.letterLabel}>
	<div class="flex items-start justify-between gap-4">
		<span class="text-xs text-ink-subtle uppercase">{wording.letterOffice}</span>
		<span class="flex flex-col text-right text-xs text-ink-subtle">
			{wording.letterReference}
			<b class="font-mono text-lg text-ink">{exampleReference}</b>
		</span>
	</div>
	<b class="text-ink">{wording.letterWelcome}</b>
	{#each lineWidths as width (width)}
		<span class={`h-2 rounded-sm bg-line ${width}`}></span>
	{/each}
	<span class="self-start rounded-sm bg-caution-ground px-2 py-1 text-xs font-medium text-caution">{wording.exampleOnly}</span>
</figure>
