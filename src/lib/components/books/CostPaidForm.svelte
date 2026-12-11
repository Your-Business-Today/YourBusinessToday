<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { moneyOutFormFields } from '$lib/data/books/presses/moneyOutForms';

	let { expenseId }: { expenseId: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/payCost" use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-2">
	<input type="hidden" name={moneyOutFormFields.expenseId} value={expenseId} />
	<input type="date" name="paidOn" required aria-label="The day it was paid from the bank" class="rounded border border-line bg-surface px-2 py-1 text-sm" />
	<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Marking…">Mark paid</Button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
