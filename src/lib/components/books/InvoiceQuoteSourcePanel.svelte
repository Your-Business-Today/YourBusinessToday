<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { quotePathOf } from '$lib/components/quotes/quotePaths';
	import type { InvoiceQuoteSource } from '$lib/data/quotes/quoteInvoicing';

	let { source, organisationId }: { source: InvoiceQuoteSource; organisationId: string } = $props();

	const { clientId, companyName, version } = $derived(source);
	const quoteHref = $derived(`${quotePathOf(organisationId, clientId)}?version=${version}`);
</script>

<DashboardPanel isPadded>
	<section class="flex flex-col gap-1 text-sm" aria-label="Raised from a quote">
		<h2 class="font-display text-sm font-semibold text-ink">Raised from a quote</h2>
		<p class="text-ink-muted">
			<a href={quoteHref} class="text-information hover:underline">Version {version} of the quote for {companyName}</a>, accepted by the customer.
		</p>
	</section>
</DashboardPanel>
