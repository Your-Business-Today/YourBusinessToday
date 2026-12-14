<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import type { InvoiceField } from '$lib/data/tradeReady/invoice/invoiceGaps';

	let { missing }: { missing: InvoiceField[] } = $props();

	const context = tradeReady();
	const { invoice: wording } = $derived(context.wording);
	const { missingNames } = $derived(wording);
	const isReady = $derived(missing.length === 0);
	const sentence = $derived(isReady ? wording.ready : wording.missing(missing.map((field) => missingNames[field]).join(', ')));
</script>

<p class={['rounded-md border border-line bg-raised p-3 text-sm print:hidden', !isReady && 'text-negative']} aria-live="polite" data-invoice-ready={isReady}>
	{sentence}
</p>
