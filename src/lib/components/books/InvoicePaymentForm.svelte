<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	let { amountOwed }: { amountOwed: number } = $props();

	const tracker = new FormTracker();
	const pennyStep = '0.01';
	const amountHint = $derived(`In pounds; at most the ${amountOwed.toFixed(2)} it still owes.`);
</script>

<form method="POST" action="?/recordPayment" use:enhance={tracker.submit()} class="flex flex-col gap-4">
	<div class="grid gap-4 md:grid-cols-2">
		<FormField label="Arrived on">
			<input type="date" name="paidOn" required />
		</FormField>
		<FormField label="Amount" hint={amountHint}>
			<input type="number" name="amount" required min={pennyStep} max={amountOwed} step={pennyStep} />
		</FormField>
	</div>
	<FormErrorNote message={tracker.errorMessage} />
	<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Recording…">Record the payment</Button></div>
</form>
