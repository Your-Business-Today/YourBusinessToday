<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { LedgerAccountRow } from '$lib/data/books/page/chartRows';
	import BooksPressButton from './BooksPressButton.svelte';

	let { account }: { account: LedgerAccountRow } = $props();

	let isRenaming = $state(false);
	const tracker = new FormTracker({ doneNotice: 'Account renamed' });
	const accountFields = $derived({ accountId: account.id });
	const close = () => (isRenaming = false);
</script>

<div class="flex flex-wrap justify-end gap-2">
	<Button look="ghost" onclick={() => (isRenaming = true)}>Rename</Button>
	{#if account.isArchived}
		<BooksPressButton action="?/restoreLedgerAccount" fields={accountFields} look="ghost" savingLabel="Bringing back…">Bring back</BooksPressButton>
	{:else if !account.isSystem}
		<BooksPressButton action="?/archiveLedgerAccount" fields={accountFields} look="ghost" savingLabel="Archiving…">Archive</BooksPressButton>
	{/if}
</div>

<Modal title={`Rename ${account.code} ${account.name}`} bind:isOpen={isRenaming}>
	<form method="POST" action="?/renameLedgerAccount" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<input type="hidden" name="accountCode" value={account.code} />
		<FormField label="New name" hint="The code, the kind and every line posted stay as they are; every report reads the new name.">
			<input type="text" name="name" required value={account.name} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Renaming…">Rename it</Button>
		</div>
	</form>
</Modal>
