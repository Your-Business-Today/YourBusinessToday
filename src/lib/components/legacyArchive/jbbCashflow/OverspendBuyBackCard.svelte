<script lang="ts">
	import type { CashflowStatement } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowStatement';
	import { addBackOf } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowDisplay';
	import { completionToneOf } from '$lib/legacyArchives/jbb/finance/cashflow/statementLines';
	import { profitMoneyOf } from '$lib/legacyArchives/jbb/finance/profit/profitDisplay';
	import CashflowLine from './CashflowLine.svelte';

	let { statement }: { statement: CashflowStatement } = $props();

	const { costs, withOverspendsBoughtBack } = $derived(statement);
</script>

<section class="mt-4 rounded-md border border-line bg-raised">
	<CashflowLine
		label="Cost centre overspends — available to buy back"
		figure={addBackOf(costs.availableToBuyBack)}
		notes={['Committed cost past target — not assumed recouped in the statement above']}
	/>
	<CashflowLine
		label="Position with overspends bought back"
		figure={profitMoneyOf(withOverspendsBoughtBack)}
		tone={completionToneOf(withOverspendsBoughtBack)}
		isTotal
	/>
</section>
