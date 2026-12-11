<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { noBillDetails, type BillDetails } from '$lib/data/books/suppliers/supplierRegister';
	import { supplierLimits } from '$lib/data/books/suppliers/supplierRules';

	let { bill = noBillDetails }: { bill?: BillDetails } = $props();
</script>

<FormField label="Bill reference" hint="The supplier's own reference, such as its invoice number.">
	<input type="text" name="reference" maxlength={supplierLimits.longestReference} value={bill.reference} />
</FormField>
<FormField label="Falls due" hint="The day the bill says it must be paid by.">
	<input type="date" name="dueOn" value={bill.dueOn ?? ''} />
</FormField>
<FormField label="Link to the bill" hint="Where the bill itself is kept, starting https://.">
	<input type="url" name="fileUrl" pattern="https://.*" maxlength={supplierLimits.longestFileUrl} value={bill.fileUrl} />
</FormField>
