<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { PeriodKinds } from '$lib/data/books/finalising/finalisingPeriod';

	let { lastClosableMonth, message }: { lastClosableMonth: string; message: string } = $props();

	const kindChoices = [
		{ value: PeriodKinds.month, label: 'Month' },
		{ value: PeriodKinds.quarter, label: 'Quarter' },
		{ value: PeriodKinds.year, label: 'Financial year' }
	];
	const wordClasses = 'text-xs text-ink-subtle';
	const boxClasses = 'h-11 min-w-0 rounded border border-line-strong bg-raised px-3 text-sm text-ink outline-none md:h-8';
</script>

<form method="POST" action="?/finalisePeriod" class="flex w-full flex-wrap items-end gap-2 md:w-auto">
	<FormField label="Finalise">
		<select name="periodKind" class={boxClasses}>
			{#each kindChoices as choice (choice.value)}
				<option value={choice.value}>{choice.label}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Ending with">
		<input type="month" name="lastMonth" max={lastClosableMonth} value={lastClosableMonth} required class={boxClasses} />
	</FormField>
	<Button type="submit">Finalise</Button>
	<span class={wordClasses}>A sitting director only. It closes the books through the period and keeps its statements for good.</span>
	{#if message !== ''}
		<span role="status" class={wordClasses}>{message}</span>
	{/if}
</form>
