<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { MoneyOutChoices } from '$lib/data/books/presses/moneyOutChoices';
	import CostCodingFields from './CostCodingFields.svelte';
	import CostVatFields from './CostVatFields.svelte';

	let { choices, counterparty }: { choices: MoneyOutChoices; counterparty: string } = $props();

	const supplierHint = $derived(`Leave empty for ${counterparty}, as the statement names them.`);
</script>

<p class="text-sm text-ink-subtle">It is kept as a cost paid that day, for the line's amount.</p>
<div class="grid gap-4 md:grid-cols-2">
	<FormField label="Supplier" hint={supplierHint} class="md:col-span-2">
		<input type="text" name="supplier" placeholder={counterparty} />
	</FormField>
	<CostVatFields vatChoice={choices.vatChoice} />
	<CostCodingFields {choices} />
</div>
