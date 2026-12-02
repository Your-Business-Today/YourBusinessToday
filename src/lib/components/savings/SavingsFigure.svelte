<script lang="ts">
	import FigureBasisList from './FigureBasisList.svelte';
	import { figureFormats, type FigureFormat } from '$lib/data/savings/savingsFormat';
	import type { Figure } from '$lib/data/savings/figure';

	let { label = '', figure, format }: { label?: string; figure: Figure; format: FigureFormat } = $props();

	const written = $derived(figureFormats[format](figure.amount));
	const hasAssumption = $derived(figure.basis.some((source) => source.isAssumption));
</script>

<details class="group">
	<summary class="flex cursor-pointer list-none items-baseline justify-between gap-4">
		{#if label !== ''}<span class="text-chalk-muted">{label}</span>{/if}
		<span class="font-display font-medium tabular-nums text-chalk underline decoration-dotted underline-offset-4">
			{written}{hasAssumption ? ' *' : ''}
		</span>
	</summary>
	<FigureBasisList basis={figure.basis} />
</details>
