<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { BooksSettings } from '$lib/data/books/booksSettings';

	let { settings }: { settings: BooksSettings | null } = $props();
</script>

<FormField label="Company name" hint="As it prints on an invoice.">
	<input type="text" name="companyName" required value={settings?.companyName ?? ''} />
</FormField>
<FormField label="Company email">
	<input type="email" name="companyEmail" value={settings?.companyEmail ?? ''} />
</FormField>
<FormField label="Company address" class="md:col-span-2">
	<textarea name="companyAddress" rows="3" value={settings?.companyAddress ?? ''}></textarea>
</FormField>
<FormField label="How customers should pay" class="md:col-span-2">
	<textarea name="paymentInstructions" rows="2" value={settings?.paymentInstructions ?? ''}></textarea>
</FormField>
<FormField label="Name on the bank account">
	<input type="text" name="bankAccountName" value={settings?.bankAccountName ?? ''} />
</FormField>
<FormField label="Account number">
	<input type="text" name="bankAccountNumber" value={settings?.bankAccountNumber ?? ''} />
</FormField>
<FormField label="Sort code">
	<input type="text" name="bankSortCode" value={settings?.bankSortCode ?? ''} />
</FormField>
<FormField label="Invoice number prefix" hint="Such as INV.">
	<input type="text" name="invoicePrefix" required value={settings?.invoicePrefix ?? ''} />
</FormField>
