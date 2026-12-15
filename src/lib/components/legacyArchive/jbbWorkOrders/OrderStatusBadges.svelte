<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { OrderListing } from '$lib/legacyArchives/jbb/workOrders/workOrdersTab';
	import { invoicingTones, paymentTones, stageTones } from './workOrderTones';

	let { listing }: { listing: OrderListing } = $props();

	const { billing, stage, value, paymentTitle } = $derived(listing);
	const invoicingTitle = $derived(
		billing === undefined ? '' : `${poundsOf(billing.invoiced)} invoiced of ${poundsOf(value)} · ${poundsOf(billing.remaining)} left to invoice (whole order)`
	);
</script>

<span class="inline-flex flex-wrap items-center gap-1">
	<Badge label={stage} tone={stageTones[stage]} />
	{#if billing !== undefined}
		<span title={invoicingTitle}><Badge label={billing.invoicing} tone={invoicingTones[billing.invoicing]} /></span>
		<span title={paymentTitle}><Badge label={billing.payment} tone={paymentTones[billing.payment]} /></span>
	{/if}
</span>
