<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';
	import BillFields from './BillFields.svelte';

	let { isOpen = $bindable(), bill }: { isOpen: boolean; bill: SupplierBill } = $props();

	const tracker = new FormTracker();
	const close = () => (isOpen = false);
</script>

<Modal title="The bill behind this cost" bind:isOpen>
	<form method="POST" action="?/keepBill" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<input type="hidden" name="expenseId" value={bill.expenseId} />
		<BillFields {bill} />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Keeping…">Keep the bill</Button>
		</div>
	</form>
</Modal>
