<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { Supplier } from '$lib/data/books/suppliers/supplierRegister';
	import { supplierLimits } from '$lib/data/books/suppliers/supplierRules';
	import SupplierGroupField from './SupplierGroupField.svelte';

	let { supplier }: { supplier: Supplier } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/changeSupplier" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="grid gap-4 p-6 md:grid-cols-2">
	<SupplierGroupField group={supplier.group} />
	<FormField label="Email" hint="Where remittances go.">
		<input type="email" name="email" maxlength={supplierLimits.longestEmail} value={supplier.email} />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save</Button></div>
</form>
