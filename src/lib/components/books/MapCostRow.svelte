<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { InvoiceToMap } from '$lib/data/books/costMapping/costMapping';
	import { formatPoundsAndPence } from '$lib/data/books/money';

	let { invoices, invoiceId, amount, position }: { invoices: InvoiceToMap[]; invoiceId: string; amount: string; position: number } = $props();

	const optionWords = (invoice: InvoiceToMap) => `${invoice.printedNumber}, ${invoice.customerName}, ${formatPoundsAndPence(invoice.total)}`;
</script>

<div class="grid gap-3 sm:grid-cols-[1fr_10rem]">
	<FormField label="Invoice {position}">
		<select name="invoiceId" value={invoiceId}>
			<option value="">No invoice</option>
			{#each invoices as invoice (invoice.invoiceId)}
				<option value={invoice.invoiceId}>{optionWords(invoice)}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Amount (£)">
		<input type="number" name="amount" min="0.01" step="0.01" value={amount} />
	</FormField>
</div>
