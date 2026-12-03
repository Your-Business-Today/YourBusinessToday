<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import type { BilledAzureCost } from '$lib/data/books/azure/azureCostAgainstFee';
	import { describeBilledAzureCost } from '$lib/data/books/azure/describeBilledAzureCost';

	let { azureCost }: { azureCost: BilledAzureCost } = $props();

	const words = $derived(describeBilledAzureCost(azureCost));
	const hasReading = $derived(azureCost.month !== null);
</script>

<DashboardPanel title={words.headline}>
	<div class="flex flex-wrap items-center gap-2">
		<p class="text-sm text-chalk-muted">{words.detail}</p>
		{#if hasReading && azureCost.isHalfOrMore}
			<Badge label="Half the fee or more" tone="warning" hasDot />
		{/if}
		<Badge label="Staff only" />
	</div>
</DashboardPanel>
