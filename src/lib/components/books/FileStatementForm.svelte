<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { statementLimits } from '$lib/data/books/statements/statementRules';
	import StatementLineFields from './StatementLineFields.svelte';

	const startingRows = 3;

	let rowCount = $state(startingRows);
	const rows = $derived(Array.from({ length: rowCount }, (_, row) => row));
	const canAddRow = $derived(rowCount < statementLimits.mostLines);
	const filing = new FormTracker();
</script>

<form method="POST" action="?/fileStatement" use:enhance={filing.submit()} class="flex flex-col gap-4 p-6">
	<FormField label="As at" hint="The day the statement is made up to, as printed on it.">
		<input type="date" name="statementOn" required />
	</FormField>
	<p class="text-sm text-ink-subtle">Each line as printed. Invoice lines are matched to this supplier's bills by reference, else by amount.</p>
	{#each rows as row (row)}
		<StatementLineFields {row} />
	{/each}
	<div class="flex flex-wrap gap-3">
		{#if canAddRow}
			<Button type="button" onclick={() => (rowCount += 1)}>Add a line</Button>
		{/if}
		<Button type="submit" look="primary" isSaving={filing.isSaving} isSaved={filing.isSaved} savingLabel="Filing…">File the statement</Button>
	</div>
	<FormErrorNote message={filing.errorMessage} />
</form>
