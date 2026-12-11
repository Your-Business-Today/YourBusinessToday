<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { supplierLimits } from '$lib/data/books/suppliers/supplierRules';
	import SupplierGroupField from './SupplierGroupField.svelte';

	let { isOpen = $bindable() }: { isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const close = () => (isOpen = false);
</script>

<Modal title="Add a supplier" bind:isOpen>
	<form method="POST" action="?/addSupplier" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<FormField label="Name" hint="As its bills name it. Its costs find it by this name.">
			<input type="text" name="name" required maxlength={supplierLimits.longestName} />
		</FormField>
		<SupplierGroupField />
		<FormField label="Email" hint="Where remittances go.">
			<input type="email" name="email" maxlength={supplierLimits.longestEmail} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Adding…">Add the supplier</Button>
		</div>
	</form>
</Modal>
