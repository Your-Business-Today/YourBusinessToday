<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	let { isOpen = $bindable() }: { isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const nameHint = 'Who invoices are made out to, such as Jewel Bespoke Build Ltd. One customer for each business.';
	const close = () => (isOpen = false);
</script>

<Modal title="Add a customer" bind:isOpen>
	<form method="POST" action="?/addCustomer" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<FormField label="Name" hint={nameHint}>
			<input type="text" name="name" required />
		</FormField>
		<FormField label="Contact" hint="The person at the customer an invoice is for.">
			<input type="text" name="contactName" />
		</FormField>
		<FormField label="Email" hint="Where invoices are sent.">
			<input type="email" name="email" />
		</FormField>
		<FormField label="Address" hint="As it prints on an invoice, one line to a line.">
			<textarea name="address" rows="3"></textarea>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Adding…">Add the customer</Button>
		</div>
	</form>
</Modal>
