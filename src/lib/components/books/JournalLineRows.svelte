<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import { blankJournalLine, type JournalChoices, type JournalLineDraft } from '$lib/data/books/presses/journalChoices';

	let { lines = $bindable(), choices }: { lines: JournalLineDraft[]; choices: JournalChoices } = $props();

	const fewestLines = 2;
	const addLine = () => (lines = [...lines, blankJournalLine()]);
	const removeLine = (index: number) => (lines = lines.filter((_, at) => at !== index));
</script>

<fieldset class="flex flex-col gap-3">
	<legend class="text-sm font-semibold text-ink">Lines, each a debit or a credit; the debits equal the credits</legend>
	{#each lines as line, index (index)}
		<div class="grid gap-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)_auto]">
			<select bind:value={line.accountId} required aria-label={`Line ${index + 1} account`}>
				<option value="" disabled>Pick the account</option>
				{#each choices.accounts as account (account.id)}
					<option value={account.id}>{account.label}</option>
				{/each}
			</select>
			<select bind:value={line.costCentreId} aria-label={`Line ${index + 1} cost centre`}>
				<option value="">No cost centre</option>
				{#each choices.costCentres as costCentre (costCentre.id)}
					<option value={costCentre.id}>{costCentre.label}</option>
				{/each}
			</select>
			<input type="text" inputmode="decimal" bind:value={line.debit} placeholder="Debit" aria-label={`Line ${index + 1} debit`} />
			<input type="text" inputmode="decimal" bind:value={line.credit} placeholder="Credit" aria-label={`Line ${index + 1} credit`} />
			<input type="text" bind:value={line.description} placeholder="What the line was" aria-label={`Line ${index + 1} description`} />
			<Button look="ghost" onclick={() => removeLine(index)} disabled={lines.length <= fewestLines}>Remove</Button>
		</div>
	{/each}
	<div><Button onclick={addLine}>Add a line</Button></div>
</fieldset>
