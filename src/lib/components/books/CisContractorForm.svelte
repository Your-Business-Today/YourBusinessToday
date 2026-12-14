<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { CisContractor } from '$lib/data/books/cis/cisContractor';
	import { cisContractorPatternSources } from '$lib/data/books/cis/cisReturnRules';

	let { contractor }: { contractor: CisContractor } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/keepCisContractor" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="grid gap-4 p-6 md:grid-cols-3">
	<FormField label="Employer's reference" hint="The PAYE reference, such as 123/AB45678.">
		<input name="employerReference" pattern={cisContractorPatternSources.employerReference} value={contractor.employerReference} />
	</FormField>
	<FormField label="Accounts Office reference" hint="13 characters, such as 123PA00012345.">
		<input name="accountsOfficeReference" pattern={cisContractorPatternSources.accountsOfficeReference} value={contractor.accountsOfficeReference} />
	</FormField>
	<FormField label="UTR" hint="The company's own 10 digit UTR.">
		<input name="uniqueTaxpayerReference" inputmode="numeric" pattern={cisContractorPatternSources.uniqueTaxpayerReference} value={contractor.uniqueTaxpayerReference} />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save references</Button></div>
</form>
