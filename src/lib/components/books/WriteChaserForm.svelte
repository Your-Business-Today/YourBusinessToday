<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { chaserLimits } from '$lib/data/books/chasers/chaserRules';
	import type { InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';
	import ChaseInvoiceTicks from './ChaseInvoiceTicks.svelte';

	let { standings, customerEmail }: { standings: InvoiceChaseStanding[]; customerEmail: string } = $props();

	const drafting = new FormTracker();
</script>

<form method="POST" action="?/draftChaser" use:enhance={drafting.submit()} class="flex flex-col gap-4 p-6">
	<p class="text-sm text-ink-subtle">Your Claude drafts chasers to the wording rules through the connector. Or write one here; it waits for Send either way.</p>
	<ChaseInvoiceTicks {standings} />
	<FormField label="Send to" hint="Left empty, it goes to the customer's email in the books.">
		<input type="email" name="sendTo" maxlength={chaserLimits.longestSendTo} placeholder={customerEmail} />
	</FormField>
	<FormField label="Subject">
		<input type="text" name="subject" required maxlength={chaserLimits.longestSubject} />
	</FormField>
	<FormField label="Words">
		<textarea name="body" rows="8" required maxlength={chaserLimits.longestBody}></textarea>
	</FormField>
	<FormField label="Chase again on" hint="Once it is sent. Left empty, the invoices stay due to chase.">
		<input type="date" name="nextChaseOn" />
	</FormField>
	<div>
		<Button type="submit" look="primary" isSaving={drafting.isSaving} isSaved={drafting.isSaved} savingLabel="Keeping…">Keep the draft</Button>
	</div>
	<FormErrorNote message={drafting.errorMessage} />
</form>
