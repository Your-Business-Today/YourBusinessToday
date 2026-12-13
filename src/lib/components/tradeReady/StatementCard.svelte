<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import BreakdownTable from '$lib/components/taxCalculator/BreakdownTable.svelte';
	import { line } from '$lib/data/taxCalculator/breakdownRow';
	import { formatMoney } from '$lib/data/taxCalculator/taxCalculatorFormatting';
	import { deductionCheckOf, deductionMatches } from '$lib/data/tradeReady/statements/deductionCheck';
	import type { StatementEntry } from '$lib/data/tradeReady/statements/statementEntry';
	import type { TaxMonth } from '$lib/data/tradeReady/statements/taxMonths';
	import { amountTypedIn, formatRate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import { textLinkClasses } from './tradeReadyStyles';

	let { entry, month, index }: { entry: StatementEntry; month: TaxMonth; index: number } = $props();

	const context = tradeReady();
	const { statements: wording } = $derived(context.wording);
	const { device, rules } = context;
	const { statements } = device;
	const check = $derived(deductionCheckOf(entry, rules));
	const money = (typed: string) => formatMoney(amountTypedIn(typed) ?? 0);
	const hasMaterials = $derived((amountTypedIn(entry.materials) ?? 0) > 0);
	const rows = $derived([
		line(wording.grossPaid, money(entry.gross)),
		...(hasMaterials ? [line(wording.materialsTotal, money(entry.materials))] : []),
		line(wording.cisTaken, money(entry.cis))
	]);
	const verdicts = $derived({
		checksOut: wording.checksOut(formatRate(check.rate)),
		unregisteredRate: wording.unregisteredRate(formatRate(check.rate)),
		offTheRate: wording.offTheRate(formatMoney(check.expected), formatRate(check.rate))
	});
	const isFine = $derived(check.match === deductionMatches.checksOut);
</script>

<article class="flex flex-col gap-2 rounded-md border border-line bg-surface p-4" data-statement data-match={check.match}>
	<div class="flex flex-wrap items-center justify-between gap-2">
		<h3 class="font-display text-lg font-medium">{entry.contractor}: {wording.monthTo(month.endsOn)}</h3>
		<button type="button" class={textLinkClasses} onclick={() => statements.remove(index)}>{wording.remove}</button>
	</div>
	<BreakdownTable {rows} label={entry.contractor} />
	<p class={['text-sm', isFine ? 'text-positive' : 'text-negative']}>{verdicts[check.match]}</p>
</article>
