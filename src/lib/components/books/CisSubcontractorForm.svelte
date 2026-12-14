<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { CisRegistration } from '$lib/data/books/cis/cisRegistration';
	import { cisDeductionStatusLabels, cisDeductionStatuses, cisPatternSources } from '$lib/data/books/cis/cisRegistrationRules';

	let { registration, today }: { registration: CisRegistration | null; today: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/keepCisSubcontractor" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="grid gap-4 p-6 md:grid-cols-2">
	<FormField label="UTR" hint="The subcontractor's 10 digit Unique Taxpayer Reference.">
		<input name="uniqueTaxpayerReference" required inputmode="numeric" pattern={cisPatternSources.uniqueTaxpayerReference} value={registration?.uniqueTaxpayerReference ?? ''} />
	</FormField>
	<FormField label="Verification number" hint="As HMRC gave it, such as V1234567890.">
		<input name="verificationNumber" pattern={cisPatternSources.verificationNumber} value={registration?.verificationNumber ?? ''} />
	</FormField>
	<FormField label="Deduction status" hint="What HMRC said to take off the labour.">
		<select name="deductionStatus" required>
			{#each cisDeductionStatuses as status (status)}
				<option value={status} selected={status === registration?.deductionStatus}>{cisDeductionStatusLabels[status]}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Verified on" hint="The day HMRC verified them.">
		<input type="date" name="verifiedOn" required max={today} value={registration?.verifiedOn ?? ''} />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save CIS status</Button></div>
</form>
