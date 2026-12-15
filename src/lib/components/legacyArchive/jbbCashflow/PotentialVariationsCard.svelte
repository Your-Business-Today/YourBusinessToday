<script lang="ts">
	import type { CashflowStatement } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowStatement';
	import { addBackOf } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowDisplay';
	import { completionToneOf } from '$lib/legacyArchives/jbb/finance/cashflow/statementLines';
	import { profitMoneyOf } from '$lib/legacyArchives/jbb/finance/profit/profitDisplay';
	import CashflowLine from './CashflowLine.svelte';

	let { statement }: { statement: CashflowStatement } = $props();

	const { pendingVariations, potentialValue, potentialProjectCompletion } = $derived(statement);
	const valueOf = (value: number | null) => (value === null ? 'no estimate yet' : profitMoneyOf(value));
</script>

<section class="mt-10 mb-4 rounded-md border border-dashed border-line bg-surface">
	<div class="px-4 py-3">
		<h3 class="text-sm font-semibold text-ink">Potential — unapproved variations</h3>
		<p class="text-xs text-ink-subtle">Not confirmed — no commercial effect until approved. Kept apart from the statement above on purpose.</p>
	</div>
	{#each pendingVariations as variation, place (place)}
		<div class="flex items-baseline justify-between gap-4 border-t border-line px-4 py-2 text-sm">
			<p class="min-w-0 text-ink">
				{variation.label}
				<span class="text-xs text-ink-subtle" title={variation.statusHint}>{variation.statusName}</span>
			</p>
			<p class="shrink-0 font-mono tabular-nums text-ink-subtle">{valueOf(variation.value)}</p>
		</div>
	{/each}
	<CashflowLine label="Potential additional claim" figure={addBackOf(potentialValue)} />
	<CashflowLine
		label="Potential project completion cashflow"
		figure={profitMoneyOf(potentialProjectCompletion)}
		tone={completionToneOf(potentialProjectCompletion)}
		isHeadline
	/>
</section>
