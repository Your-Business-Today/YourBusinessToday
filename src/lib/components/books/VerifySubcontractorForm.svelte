<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { cisPatternSources } from '$lib/data/books/cis/cisRegistrationRules';
	import {
		SubcontractorKind,
		identityPatternSources,
		longestSubcontractorName,
		subcontractorKindLabels,
		subcontractorKinds
	} from '$lib/data/books/cis/govTalk/subcontractorIdentity';

	let { uniqueTaxpayerReference }: { uniqueTaxpayerReference: string } = $props();

	const sending = new FormTracker({ doneNotice: 'Sent to HMRC to verify' });
	let kind = $state<SubcontractorKind>(SubcontractorKind.soleTrader);
	const isPartnership = $derived(kind === SubcontractorKind.partnership);
</script>

<form method="POST" action="?/verifySubcontractorWithHmrc" use:enhance={sending.submit()} class="grid gap-4 p-6 md:grid-cols-2">
	<p class="text-sm text-ink-subtle md:col-span-2">Asks HMRC to verify this supplier, under its name above. HMRC answers within a minute or so; ask for its answer below.</p>
	<FormField label="Kind of business" hint="As HMRC knows the subcontractor.">
		<select name="subcontractorKind" required bind:value={kind}>
			{#each subcontractorKinds as subcontractorKind (subcontractorKind)}
				<option value={subcontractorKind}>{subcontractorKindLabels[subcontractorKind]}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="UTR" hint="The subcontractor's 10 digit Unique Taxpayer Reference.">
		<input name="uniqueTaxpayerReference" required inputmode="numeric" pattern={cisPatternSources.uniqueTaxpayerReference} value={uniqueTaxpayerReference} />
	</FormField>
	<FormField label="National Insurance number" hint="A sole trader's, if known. Sent to HMRC, never kept.">
		<input name="nationalInsuranceNumber" pattern={identityPatternSources.nationalInsuranceNumber} />
	</FormField>
	<FormField label="Company number" hint="A company's Companies House number, if known. Sent to HMRC, never kept.">
		<input name="companyRegistrationNumber" pattern={identityPatternSources.companyRegistrationNumber} />
	</FormField>
	{#if isPartnership}
		<FormField label="Partnership name" hint="The partnership's own name.">
			<input name="partnershipName" required maxlength={longestSubcontractorName} />
		</FormField>
		<FormField label="Partnership UTR" hint="The partnership's own 10 digit UTR.">
			<input name="partnershipUniqueTaxpayerReference" required inputmode="numeric" pattern={cisPatternSources.uniqueTaxpayerReference} />
		</FormField>
	{/if}
	<FormErrorNote message={sending.errorMessage} />
	<div><Button type="submit" isSaving={sending.isSaving} isSaved={sending.isSaved} savingLabel="Sending…">Verify with HMRC</Button></div>
</form>
