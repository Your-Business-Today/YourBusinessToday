<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { pennyStep } from '$lib/components/organisations/billing/billingFormChoices';
	import { everyBooksVatRate, lineVatRateWords } from '$lib/data/vat/lineVatRates';
	import type { LineVatChoice } from '$lib/data/vat/lineVatChoice';

	let { vatChoice }: { vatChoice: LineVatChoice } = $props();
</script>

{#if vatChoice.isVatRegistered}
	<FormField label="VAT rate" hint="As the supplier's bill charges it.">
		<select name="vatRate" value={vatChoice.defaultRate}>
			{#each everyBooksVatRate as rate (rate)}<option value={rate}>{lineVatRateWords[rate]}</option>{/each}
		</select>
	</FormField>
	<FormField label="VAT on the bill" hint="Leave empty to work it out from the amount, or type the VAT the bill shows.">
		<input type="number" name="vatAmount" min={pennyStep} step={pennyStep} />
	</FormField>
{/if}
