<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { supplierGroupLabels, supplierGroups, type SupplierGroup } from '$lib/data/books/suppliers/supplierRules';

	let { group = 'suppliers' }: { group?: SupplierGroup } = $props();
</script>

<FormField label="Group" hint="Suppliers, subcontractors, labour, staff or overheads.">
	<select name="group" required>
		{#each supplierGroups as choice (choice)}
			<option value={choice} selected={choice === group}>{supplierGroupLabels[choice]}</option>
		{/each}
	</select>
</FormField>
