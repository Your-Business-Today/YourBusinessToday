<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { LoanAccountCodes } from '$lib/data/books/loans/nextLoanAccountCode';
	import LoanAccountFields from './LoanAccountFields.svelte';

	let { isOpen = $bindable() }: { isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const close = () => (isOpen = false);
	const codeHint = `Leave empty for a new liability account at the next free code from ${LoanAccountCodes.first}, or give the liability account that already holds their loan.`;
</script>

<Modal title="Open a loan account" bind:isOpen>
	<form method="POST" action="?/openLoanAccount" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<LoanAccountFields />
		<FormField label="Account code" hint={codeHint}>
			<input type="text" name="accountCode" inputmode="numeric" />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Opening…">Open the account</Button>
		</div>
	</form>
</Modal>
