<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { LedgerAccountTypes } from '$lib/data/books/ledgerAccountTypes';

	let { isOpen = $bindable() }: { isOpen: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Account added' });
	const close = () => (isOpen = false);
</script>

<Modal title="Add an account" bind:isOpen>
	<form method="POST" action="?/addLedgerAccount" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<FormField label="Code" hint="Such as 4010, not already in the chart.">
			<input type="text" name="code" required />
		</FormField>
		<FormField label="Name">
			<input type="text" name="name" required />
		</FormField>
		<FormField label="Kind of account">
			<select name="accountType" required>
				{#each Object.values(LedgerAccountTypes) as accountType (accountType)}
					<option value={accountType}>{accountType}</option>
				{/each}
			</select>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Adding…">Add the account</Button>
		</div>
	</form>
</Modal>
