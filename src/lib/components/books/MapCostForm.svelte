<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { CostAllocation, InvoiceToMap } from '$lib/data/books/costMapping/costMapping';
	import MapCostRow from './MapCostRow.svelte';

	let { allocations, invoices }: { allocations: CostAllocation[]; invoices: InvoiceToMap[] } = $props();

	const blankRows = 3;
	const mapping = new FormTracker();
	const rows = $derived([...allocations.map(({ invoiceId, amount }) => ({ invoiceId, amount: String(amount) })), ...Array.from({ length: blankRows }, () => ({ invoiceId: '', amount: '' }))]);
</script>

<form method="POST" action="?/mapCost" use:enhance={mapping.submit()} class="flex flex-col gap-3 p-6">
	<p class="text-sm text-ink-subtle">Choose each invoice the cost earned and the amount it carries. These replace what was mapped before; leave every row empty to unmap it.</p>
	{#each rows as row, index (index)}
		<MapCostRow {invoices} invoiceId={row.invoiceId} amount={row.amount} position={index + 1} />
	{/each}
	<div>
		<Button type="submit" isSaving={mapping.isSaving} isSaved={mapping.isSaved} savingLabel="Mapping…">Map the cost</Button>
	</div>
	<FormErrorNote message={mapping.errorMessage} />
</form>
