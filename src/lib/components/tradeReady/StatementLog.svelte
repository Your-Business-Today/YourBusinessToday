<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { gapsIn } from '$lib/data/tradeReady/statements/statementLog';
	import type { TaxMonth } from '$lib/data/tradeReady/statements/taxMonths';
	import StatementCard from './StatementCard.svelte';
	import StatementGapCard from './StatementGapCard.svelte';

	let { months }: { months: TaxMonth[] } = $props();

	const context = tradeReady();
	const { statements: wording } = $derived(context.wording);
	const { statements } = context.device;
	const entries = $derived(statements.entries);
	const gaps = $derived(gapsIn(entries, statements.noWork));
	const latestFirst = <Logged extends { taxMonth: number; contractor: string }>(earlier: Logged, later: Logged) =>
		later.taxMonth - earlier.taxMonth || earlier.contractor.localeCompare(later.contractor);
	const logged = $derived(entries.map((entry, index) => ({ ...entry, index })).sort(latestFirst));
	const sortedGaps = $derived([...gaps].sort(latestFirst));
</script>

<section class="flex flex-col gap-3" aria-label={wording.heading} id="statement-log">
	{#each sortedGaps as gap (`${gap.contractor}|${gap.taxMonth}`)}
		<StatementGapCard {gap} month={months[gap.taxMonth]} />
	{/each}
	{#each logged as entry (entry.index)}
		<StatementCard {entry} index={entry.index} month={months[entry.taxMonth]} />
	{:else}
		<p class="text-ink-muted">{wording.empty}</p>
	{/each}
</section>
