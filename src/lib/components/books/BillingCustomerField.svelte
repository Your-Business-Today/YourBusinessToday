<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';

	let { customers, selectedId = '' }: { customers: BillingChoice[]; selectedId?: string } = $props();

	const customerHint = 'Not listed? Add them with Add a customer on the Invoices page first.';
</script>

<FormField label="Customer" hint={customerHint}>
	<select name="customerId" required value={selectedId}>
		<option value="" disabled>Pick the customer</option>
		{#each customers as customer (customer.id)}
			<option value={customer.id}>{customer.label}</option>
		{/each}
	</select>
</FormField>
