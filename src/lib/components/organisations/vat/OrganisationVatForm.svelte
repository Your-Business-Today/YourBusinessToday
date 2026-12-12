<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { everyVatRate, vatRateWords } from '$lib/data/vat/vatRates';
	import { longestVatNumber, ukVatNumberPattern, type VatSetup } from '$lib/data/vat/vatSetup';
	import { organisationSubmitClasses } from '../organisationFormStyles';

	let { setup, onSaved }: { setup: VatSetup; onSaved: () => void } = $props();

	let isVatRegistered = $state(setup.isVatRegistered);

	const tracker = new FormTracker({ doneNotice: 'VAT saved' });
</script>

<form method="POST" action="?/updateVat" use:enhance={tracker.submit(onSaved)} class="flex flex-col gap-5">
	<label class="flex items-start gap-2 text-sm text-ink">
		<input type="checkbox" name="isVatRegistered" bind:checked={isVatRegistered} class="mt-1" />
		<span>This organisation is registered for VAT, so its invoices charge VAT and show its number.</span>
	</label>
	{#if isVatRegistered}
		<FormField label="VAT number" hint="GB then 9 or 12 digits, with no spaces">
			<input type="text" name="vatNumber" required value={setup.vatNumber} maxlength={longestVatNumber} pattern={ukVatNumberPattern.source} />
		</FormField>
	{/if}
	<FormField label="Invoice lines start at" hint="Each line can still be given another rate">
		<select name="defaultVatRate" value={setup.defaultVatRate}>
			{#each everyVatRate as rate (rate)}
				<option value={rate}>{vatRateWords[rate]}</option>
			{/each}
		</select>
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} class={organisationSubmitClasses}>Save</SubmitButton>
</form>
