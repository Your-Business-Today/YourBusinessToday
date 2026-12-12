<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { CustomerRow } from '$lib/data/books/page/customerRows';
	import BooksPressButton from './BooksPressButton.svelte';
	import CustomerFields from './CustomerFields.svelte';

	let { customer, isOpen = $bindable() }: { customer: CustomerRow; isOpen: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Customer saved' });
	const customerFields = $derived({ customerId: customer.id });
	const close = () => (isOpen = false);
</script>

<Modal title={`Change ${customer.name}`} bind:isOpen>
	<form method="POST" action="?/changeCustomer" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<input type="hidden" name="customerId" value={customer.id} />
		<CustomerFields name={customer.name} contact={customer.contact} email={customer.email} address={customer.address} />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save the customer</Button>
		</div>
	</form>
	{#if customer.isArchived}
		<BooksPressButton action="?/restoreCustomer" fields={customerFields} savingLabel="Bringing back…">Bring the customer back</BooksPressButton>
	{:else}
		<BooksPressButton action="?/archiveCustomer" fields={customerFields} look="ghost" savingLabel="Archiving…">Archive, so no new invoice is raised to them</BooksPressButton>
	{/if}
</Modal>
