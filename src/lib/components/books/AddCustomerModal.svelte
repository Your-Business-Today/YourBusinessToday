<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import CustomerFields from './CustomerFields.svelte';

	let { isOpen = $bindable() }: { isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const close = () => (isOpen = false);
</script>

<Modal title="Add a customer" bind:isOpen>
	<form method="POST" action="?/addCustomer" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<CustomerFields />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Adding…">Add the customer</Button>
		</div>
	</form>
</Modal>
