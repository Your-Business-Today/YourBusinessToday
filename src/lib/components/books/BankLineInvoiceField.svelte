<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';

	let { invoices }: { invoices: BillingChoice[] } = $props();

	const invoiceHint = "The line's amount is recorded on it as paid, on the line's day.";
</script>

<FormField label="The invoice it paid" hint={invoiceHint}>
	<select name="invoiceId" required value="">
		<option value="" disabled>Pick the invoice</option>
		{#each invoices as invoice (invoice.id)}
			<option value={invoice.id}>{invoice.label}</option>
		{/each}
	</select>
</FormField>
