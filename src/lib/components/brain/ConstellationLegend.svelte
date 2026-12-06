<script lang="ts">
	import { asCssColour, kindColourOf } from './constellation/constellationPalette';
	import { keyedNeuronKinds, neuronKindLabel } from './neuronKinds';

	let isOpen = $state(false);
</script>

<div class="pointer-events-auto hidden flex-col items-start gap-2 sm:flex">
	<button
		type="button"
		onclick={() => (isOpen = !isOpen)}
		aria-expanded={isOpen}
		class="rounded border border-line bg-surface px-3 py-1 font-display text-xs
			text-ink-subtle transition hover:border-line-strong hover:text-ink"
	>
		{isOpen ? 'Hide the key' : 'Key'}
	</button>
	{#if isOpen}
		<ul class="flex flex-col gap-1 rounded-md border border-line bg-page p-3">
			{#each keyedNeuronKinds as kind (kind)}
				<li class="flex items-center gap-2 text-xs text-ink-muted">
					<span class="h-2 w-2 rounded-full" style={`background-color: ${asCssColour(kindColourOf(kind))}`}></span>
					{neuronKindLabel(kind)}
				</li>
			{/each}
		</ul>
	{/if}
</div>
