<script lang="ts">
	import SummaryPoints from './SummaryPoints.svelte';
	import { financialPointsOf, type KeyFinancials } from '$lib/data/prospectSummary/keyFinancials';

	let { financials }: { financials: KeyFinancials } = $props();
</script>

<div class="flex min-w-0 flex-col gap-2 p-6">
	<SummaryPoints points={financialPointsOf(financials)} />
	<p class="text-xs text-chalk-subtle">From the accounts it last filed at Companies House and the register.</p>
</div>
