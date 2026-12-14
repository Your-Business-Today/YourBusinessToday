<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import InvoiceTextField from './InvoiceTextField.svelte';
	import { panelClasses } from './tradeReadyStyles';

	let { isVatRegistered }: { isVatRegistered: boolean } = $props();

	const context = tradeReady();
	const { invoice: wording } = $derived(context.wording);
	const headingClasses = 'font-display text-xl font-medium';
</script>

<section class={panelClasses} aria-label={wording.you}>
	<h2 class={headingClasses}>{wording.you}</h2>
	<InvoiceTextField field="name" />
	<InvoiceTextField field="address" isMultiline />
	<InvoiceTextField field="taxReference" />
	{#if isVatRegistered}<InvoiceTextField field="vatNumber" />{/if}
</section>
<section class={panelClasses} aria-label={wording.to}>
	<h2 class={headingClasses}>{wording.to}</h2>
	<InvoiceTextField field="contractorName" />
	<InvoiceTextField field="contractorAddress" isMultiline />
</section>
<section class={panelClasses} aria-label={wording.job}>
	<h2 class={headingClasses}>{wording.job}</h2>
	<InvoiceTextField field="number" />
	<InvoiceTextField field="date" type="date" />
	<InvoiceTextField field="period" />
	<InvoiceTextField field="site" />
</section>
