<script lang="ts">
	import { ageBandLabels, ageBands, type AgeBand } from '$lib/data/books/agedDebts/ageBands';
	import { formatPoundsAndPence } from '$lib/data/books/money';

	let { bands, total }: { bands: Record<AgeBand, number>; total: number } = $props();
</script>

<dl class="grid grid-cols-2 gap-x-6 gap-y-2 p-6 sm:grid-cols-6">
	{#each ageBands as band (band)}
		<div class="flex flex-col">
			<dt class="text-sm text-ink-subtle">{ageBandLabels[band]}</dt>
			<dd class="font-semibold text-ink tabular-nums">{formatPoundsAndPence(bands[band])}</dd>
		</div>
	{/each}
	<div class="flex flex-col">
		<dt class="text-sm text-ink-subtle">Total owed</dt>
		<dd class="font-bold text-ink tabular-nums">{formatPoundsAndPence(total)}</dd>
	</div>
</dl>
