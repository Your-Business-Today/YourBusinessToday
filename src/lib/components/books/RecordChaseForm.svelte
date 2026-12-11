<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { chaseLimits, chaseMethodLabels, chaseMethods } from '$lib/data/books/chases/chaseRules';
	import type { InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';
	import ChaseInvoiceTicks from './ChaseInvoiceTicks.svelte';

	let { standings, today }: { standings: InvoiceChaseStanding[]; today: string } = $props();

	const recording = new FormTracker();
</script>

<form method="POST" action="?/recordChase" use:enhance={recording.submit()} class="flex flex-col gap-4 p-6">
	<ChaseInvoiceTicks {standings} />
	<div class="grid gap-4 sm:grid-cols-2">
		<FormField label="Chased on">
			<input type="date" name="chasedOn" required value={today} />
		</FormField>
		<FormField label="How">
			<select name="method" required>
				{#each chaseMethods as method (method)}
					<option value={method}>{chaseMethodLabels[method]}</option>
				{/each}
			</select>
		</FormField>
	</div>
	<FormField label="What was said" hint="Optional.">
		<textarea name="note" rows="3" maxlength={chaseLimits.longestNote}></textarea>
	</FormField>
	<div class="grid gap-4 sm:grid-cols-3">
		<FormField label="Promised to pay (£)" hint="Optional.">
			<input type="number" name="promisedAmount" min="0.01" step="0.01" />
		</FormField>
		<FormField label="Promised by" hint="Optional.">
			<input type="date" name="promisedOn" />
		</FormField>
		<FormField label="Chase again on" hint="Left empty, the invoices stay due to chase.">
			<input type="date" name="nextChaseOn" />
		</FormField>
	</div>
	<div>
		<Button type="submit" look="primary" isSaving={recording.isSaving} isSaved={recording.isSaved} savingLabel="Keeping…">Keep the chase</Button>
	</div>
	<FormErrorNote message={recording.errorMessage} />
</form>
