<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import FormField from '$lib/components/site/FormField.svelte';
	import type { InvoiceDetails } from '$lib/data/tradeReady/invoice/invoiceDraft';

	let { field, isMultiline = false, type = 'text' }: { field: keyof InvoiceDetails; isMultiline?: boolean; type?: string } = $props();

	const context = tradeReady();
	const { invoice: wording } = $derived(context.wording);
	const { invoice } = context.device;
	const label = $derived(wording.fields[field]);

	function typed(value: string): void {
		invoice.details = { ...invoice.details, [field]: value };
	}
</script>

<FormField {label}>
	{#if isMultiline}
		<textarea id={`invoice-${field}`} rows="3" autocomplete="off" bind:value={() => invoice.details[field], typed}></textarea>
	{:else}
		<input id={`invoice-${field}`} {type} autocomplete="off" class="min-h-11" bind:value={() => invoice.details[field], typed} />
	{/if}
</FormField>
