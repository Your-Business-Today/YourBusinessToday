<script lang="ts">
	import { totalsOfQuote } from '$lib/data/leadQuoteTotals';
	import { quoteFeeWords } from '$lib/data/quotes/quoteFeeWords';
	import { quoteTotalFactsOf } from '$lib/data/quotes/quoteTotalFacts';
	import type { LeadQuoteLine } from '$lib/data/leadQuoteRules';

	let { lines }: { lines: LeadQuoteLine[] } = $props();

	const facts = $derived(quoteTotalFactsOf(lines));
	const { dayRates } = $derived(totalsOfQuote(lines));
</script>

<dl class="grid gap-3 sm:grid-cols-3">
	{#each facts as fact (fact.label)}
		<div class="flex flex-col gap-1">
			<dt class="text-xs text-ink-subtle">{fact.label}</dt>
			<dd class="font-display text-xl">{fact.value}</dd>
		</div>
	{/each}
	{#if dayRates.length > 0}
		<div class="flex flex-col gap-1">
			<dt class="text-xs text-ink-subtle">Day rates</dt>
			{#each dayRates as line, index (index)}
				<dd class="text-sm">{line.name}: {quoteFeeWords(line)}</dd>
			{/each}
		</div>
	{/if}
</dl>
