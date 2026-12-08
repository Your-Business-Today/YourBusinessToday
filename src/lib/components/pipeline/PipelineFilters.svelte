<script lang="ts">
	import CountedFilterChip from '$lib/components/projects/CountedFilterChip.svelte';
	import { bandCountsOf, cashBands, hasAnyCash } from '$lib/data/pipeline/cashBands';
	import { fitChoicesOf, hasAnyFit } from '$lib/data/pipeline/fitFilter';
	import type { PipelineFilter } from '$lib/client/pipelineFilter.svelte';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows, filter }: { rows: PipelineRow[]; filter: PipelineFilter } = $props();

	const fitChoices = $derived(fitChoicesOf(rows));
	const bandCounts = $derived(bandCountsOf(rows));
	const isFitShown = $derived(hasAnyFit(rows));
	const isCashShown = $derived(hasAnyCash(rows));
	const groupClasses = 'flex flex-wrap items-center gap-1.5';
	const labelClasses = 'mr-1 text-xs text-ink-subtle';
</script>

{#if isFitShown || isCashShown}
	<div class="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line px-4 py-2">
		{#if isFitShown}
			<div class={groupClasses} role="group" aria-label="Fit">
				<span class={labelClasses}>Fit</span>
				{#each fitChoices as choice (choice.label)}
					<CountedFilterChip
						label={choice.label}
						title={choice.fit === null ? 'Show every fit' : `Show the firms of fit ${choice.label}`}
						count={choice.count}
						countTone="plain"
						isSelected={filter.fitShown === choice.fit}
						onToggle={() => filter.pickFit(choice.fit)}
					/>
				{/each}
			</div>
		{/if}
		{#if isCashShown}
			<div class={groupClasses} role="group" aria-label="Cash">
				<span class={labelClasses}>Cash</span>
				{#each cashBands as band (band.key)}
					<CountedFilterChip
						label={band.label}
						title={`Show the firms with ${band.label} cash`}
						count={bandCounts.get(band.key) ?? 0}
						countTone="plain"
						isSelected={filter.bandShown === band}
						onToggle={() => filter.pickBand(band)}
					/>
				{/each}
			</div>
		{/if}
	</div>
{/if}
