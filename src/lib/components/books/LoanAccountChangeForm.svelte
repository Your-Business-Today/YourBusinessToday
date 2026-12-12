<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { LoanRow } from '$lib/data/books/page/loanRows';
	import LoanAccountFields from './LoanAccountFields.svelte';
	import BooksPressButton from './BooksPressButton.svelte';

	let { loan }: { loan: LoanRow } = $props();

	const tracker = new FormTracker();
	const loanFields = $derived({ loanAccountId: loan.id });
</script>

<form method="POST" action="?/changeLoanAccount" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-4">
	<input type="hidden" name="loanAccountId" value={loan.id} />
	<LoanAccountFields personName={loan.personName} relationship={loan.relationship} />
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex justify-end">
		<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save the correction</Button>
	</div>
</form>
{#if loan.isClosed}
	<BooksPressButton action="?/reopenLoanAccount" fields={loanFields} savingLabel="Opening…">Open the account again</BooksPressButton>
{:else}
	<BooksPressButton action="?/closeLoanAccount" fields={loanFields} savingLabel="Closing…">Close the account, when it stands at nil</BooksPressButton>
{/if}
