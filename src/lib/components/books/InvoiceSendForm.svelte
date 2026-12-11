<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { sentToLimits } from '$lib/data/books/invoiceSendingRules';

	let { customerEmail }: { customerEmail: string } = $props();

	const tracker = new FormTracker();
	const toHint = $derived(customerEmail === '' ? 'The books hold no email for this customer, so give one.' : `Leave empty to send to ${customerEmail}.`);
	const isAddressNeeded = $derived(customerEmail === '');
</script>

<form method="POST" action="?/sendInvoice" use:enhance={tracker.submit()} class="flex flex-col gap-4">
	<FormField label="Send to" hint={toHint}>
		<input type="email" name="to" required={isAddressNeeded} minlength={sentToLimits.shortest} maxlength={sentToLimits.longest} placeholder={customerEmail} />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Sending…">Email it with its PDF</Button></div>
</form>
