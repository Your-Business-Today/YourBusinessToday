<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import BreakdownTable from '$lib/components/taxCalculator/BreakdownTable.svelte';
	import { line } from '$lib/data/taxCalculator/breakdownRow';
	import { formatMoney } from '$lib/data/taxCalculator/taxCalculatorFormatting';
	import type { StatementTotals } from '$lib/data/tradeReady/statements/statementLog';
	import { panelClasses, smallPrintClasses } from './tradeReadyStyles';

	let { totals, onUse, onDownload }: { totals: StatementTotals; onUse: () => void; onDownload: () => void } = $props();

	const context = tradeReady();
	const { statements: wording } = $derived(context.wording);
	const { taxYear } = context.rules;
	const rows = $derived([
		line(wording.grossPaid, formatMoney(totals.gross)),
		line(wording.materialsTotal, formatMoney(totals.materials)),
		line(wording.cisTaken, formatMoney(totals.cis))
	]);
</script>

<section class={panelClasses} aria-label={wording.totals(taxYear)} id="statement-totals">
	<h2 class="font-display text-xl font-medium">{wording.totals(taxYear)}</h2>
	<p class={smallPrintClasses}>{wording.count(totals.statements, totals.contractors)}</p>
	<BreakdownTable {rows} label={wording.totals(taxYear)} />
	<Button look="primary" size="large" onclick={onUse}>{wording.useInRefundCheck}</Button>
	<Button size="large" onclick={onDownload}>{wording.downloadCsv}</Button>
</section>
