<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import type { StatementGap } from '$lib/data/tradeReady/statements/statementLog';
	import type { TaxMonth } from '$lib/data/tradeReady/statements/taxMonths';
	import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';

	let { gap, month }: { gap: StatementGap; month: TaxMonth } = $props();

	const context = tradeReady();
	const { statements: wording } = $derived(context.wording);
	const { statements } = context.device;
</script>

<article class="flex flex-col gap-2 rounded-md border border-negative bg-surface p-4" data-gap={gap.contractor} data-gap-month={gap.taxMonth}>
	<p class="text-sm font-semibold text-negative">{wording.gap}</p>
	<h3 class="font-display text-lg font-medium">{gap.contractor}: {wording.monthTo(month.endsOn)}</h3>
	<p class="text-ink-muted">{wording.gapDetail(gap.contractor)} {wording.dueBy(formatShortDate(month.dueOn))}.</p>
	<div><Button size="large" onclick={() => statements.markNoWork(gap.contractor, gap.taxMonth)}>{wording.noWork}</Button></div>
</article>
