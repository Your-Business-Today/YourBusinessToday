<script lang="ts">
	import { moneyOf, percentOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { DepositBalance, SummaryRow } from '$lib/legacyArchives/jbb/valuations/valuationSummary';

	let { summary, deposit }: { summary: SummaryRow[]; deposit: DepositBalance | null } = $props();

	const rowClasses = 'flex justify-between gap-4 border-b border-line py-2 text-sm';
</script>

<dl>
	{#each summary as row (row.label)}
		<div class={[rowClasses, row.isTotal && 'font-semibold']}>
			<dt>{row.label}</dt>
			<dd class="tabular-nums">£{moneyOf(row.amount)}</dd>
		</div>
	{/each}
</dl>
{#if deposit !== null}
	<dl class="mt-4">
		<div class={rowClasses}><dt>Deposit invoiced ({percentOf(deposit.percent)} of the contract sum)</dt><dd class="tabular-nums">£{moneyOf(deposit.invoiced)}</dd></div>
		<div class={rowClasses}><dt>Released to date</dt><dd class="tabular-nums">£{moneyOf(deposit.releasedToDate)}</dd></div>
		<div class={rowClasses}><dt>Still to release</dt><dd class="tabular-nums">£{moneyOf(deposit.stillToRelease)}</dd></div>
	</dl>
{/if}
