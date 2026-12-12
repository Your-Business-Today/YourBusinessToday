<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';

	let { needingAccount, incomeAccounts }: { needingAccount: string[]; incomeAccounts: BillingChoice[] } = $props();

	const tracker = new FormTracker();
	const isAccountNeeded = $derived(needingAccount.length > 0);
</script>

<form method="POST" action="?/raiseInvoice" use:enhance={tracker.submit()} class="flex flex-col gap-3">
	{#if isAccountNeeded}
		<FormField label="Income account" hint={`For ${needingAccount.join(', ')}, which name none.`}>
			<select name="incomeAccountId" required>
				{#each incomeAccounts as account (account.id)}
					<option value={account.id}>{account.label}</option>
				{/each}
			</select>
		</FormField>
	{/if}
	<FormErrorNote message={tracker.errorMessage} />
	<div>
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Raising…">Raise the invoice</Button>
	</div>
</form>
