<script lang="ts">
	import { enhance } from '$app/forms';
	import { untrack } from 'svelte';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { leadQuoteLimits as limits, type LeadQuote } from '$lib/data/leadQuoteRules';
	import { blankQuoteLineDraft, draftOfQuoteLine, quoteLineInputOf, type QuoteChoices } from '$lib/data/quotes/quoteLineDraft';
	import QuoteLineRow from './QuoteLineRow.svelte';

	let { latest, choices, today }: { latest: LeadQuote | null; choices: QuoteChoices; today: string } = $props();

	let lines = $state(untrack(() => latest?.lines.map(draftOfQuoteLine) ?? [blankQuoteLineDraft(choices)]));
	const postedLines = $derived(JSON.stringify(lines.map((line) => quoteLineInputOf(line, choices.vat))));
	const canAddLine = $derived(lines.length < limits.mostLines);
	const tracker = new FormTracker();
	const addLine = () => lines.push(blankQuoteLineDraft(choices));
	const removeLine = (index: number) => lines.splice(index, 1);
</script>

<form method="POST" action="?/fileQuote" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-6">
	<input type="hidden" name="lines" value={postedLines} />
	<div class="grid gap-4 md:grid-cols-2">
		<FormField label="Title" class="md:col-span-2">
			<input type="text" name="title" value={latest?.title ?? ''} maxlength={limits.longestTitle} required />
		</FormField>
		<FormField label="Prepared on">
			<input type="date" name="preparedOn" value={today} required />
		</FormField>
		<FormField label="Stands until" hint="Leave empty when it has no end day.">
			<input type="date" name="validUntil" value={latest?.validUntil ?? ''} min={today} />
		</FormField>
		<FormField label="Introduction" class="md:col-span-2">
			<textarea name="introduction" rows="3" maxlength={limits.longestIntroduction} value={latest?.introduction ?? ''}></textarea>
		</FormField>
	</div>
	<section class="flex flex-col gap-4" aria-label="Lines, in the order they print">
		<p class="text-sm text-ink-subtle">Give a quantity and unit price to price a line, or leave them empty and write a note for a stage not priced yet.</p>
		{#each lines as line, index (index)}
			<QuoteLineRow bind:line={lines[index]} lineNumber={index + 1} canRemove={lines.length > 1} {choices} onRemove={() => removeLine(index)} />
		{/each}
		<div><Button onclick={addLine} disabled={!canAddLine}>Add a line</Button></div>
	</section>
	<FormField label="Terms">
		<textarea name="terms" rows="4" maxlength={limits.longestTerms} value={latest?.terms ?? ''}></textarea>
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex flex-wrap gap-2">
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Filing…">File this version</Button>
	</div>
</form>
