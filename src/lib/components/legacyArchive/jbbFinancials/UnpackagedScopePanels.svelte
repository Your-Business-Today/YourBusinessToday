<script lang="ts">
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { UnpackagedScope } from '$lib/legacyArchives/jbb/financials/unpackagedScope';

	let { scope }: { scope: UnpackagedScope } = $props();

	const mostSalesLinesShown = 30;
	const orders = $derived(scope.orders);
	const salesLines = $derived(scope.salesLines);
	const shownSalesLines = $derived(salesLines.slice(0, mostSalesLinesShown));
	const moreSalesLines = $derived(salesLines.length - shownSalesLines.length);
	const panelClasses = 'rounded-md border border-line bg-surface p-4 text-sm';
</script>

<div class="grid gap-4 md:grid-cols-2">
	<section class={panelClasses}>
		<h3 class="mb-2 font-semibold">Work orders in no package</h3>
		{#if orders.length === 0}
			<p class="text-ink-subtle">Every work order is packaged.</p>
		{:else}
			<ul class="space-y-1">
				{#each orders as order (order.reference)}
					<li><span class="font-mono">{order.reference}</span> {order.companyName} · {poundsOf(order.amount)}</li>
				{/each}
			</ul>
		{/if}
	</section>
	<section class={panelClasses}>
		<h3 class="mb-2 font-semibold">Sales value not yet in a package</h3>
		{#if salesLines.length === 0}
			<p class="text-ink-subtle">Every sales line is fully assigned.</p>
		{:else}
			<ul class="space-y-1">
				{#each shownSalesLines as line, index (index)}
					<li title={line.description}><span class="font-mono">{line.code}</span> {line.shortDescription} · {poundsOf(line.remaining)} remaining</li>
				{/each}
			</ul>
			{#if moreSalesLines > 0}<p class="mt-2 text-ink-subtle">…and {moreSalesLines} more.</p>{/if}
		{/if}
	</section>
</div>
