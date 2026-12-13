<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { tradingAllowanceRules } from '$lib/data/taxCalculator/sharedRules';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';
	import RefundRow from './RefundRow.svelte';
	import SourceLine from './SourceLine.svelte';

	let { saving }: { saving: number } = $props();

	const context = tradeReady();
	const { expenses } = $derived(context.wording);
	const { verifiedOn } = context.rules;
	const { allowance, sourceUrl } = tradingAllowanceRules;
</script>

<div data-trading-allowance>
	<RefundRow label={expenses.tradingAllowance} detail={expenses.tradingAllowanceDetail(formatPounds(allowance), formatPounds(saving))} amount={allowance} />
	<SourceLine {sourceUrl} checkedOn={verifiedOn} />
</div>
