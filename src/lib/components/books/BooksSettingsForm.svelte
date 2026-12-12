<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { BooksSettings } from '$lib/data/books/booksSettings';
	import { booksSettingsRanges } from '$lib/data/books/booksSettingsRules';
	import BooksSettingsTextFields from './BooksSettingsTextFields.svelte';

	let { settings }: { settings: BooksSettings | null } = $props();

	const tracker = new FormTracker({ doneNotice: 'Settings saved' });
	const { paymentTermsDays, financialYearStartMonth, nextInvoiceNumber } = booksSettingsRanges;
</script>

<form method="POST" action="?/changeBooksSettings" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-4">
	<div class="grid gap-4 md:grid-cols-2">
		<BooksSettingsTextFields {settings} />
		<FormField label="Payment terms, in days" hint="From an invoice's issue to its due date.">
			<input type="number" name="paymentTermsDays" min={paymentTermsDays.smallest} step="1" value={settings?.paymentTermsDays ?? ''} />
		</FormField>
		<FormField label="Financial year starts in month" hint="1 for January to 12 for December.">
			<input type="number" name="financialYearStartMonth" min={financialYearStartMonth.smallest} max={financialYearStartMonth.largest} step="1" value={settings?.financialYearStartMonth ?? ''} />
		</FormField>
		<FormField label="Next invoice number" hint="Above every invoice number already in these books.">
			<input type="number" name="nextInvoiceNumber" min={nextInvoiceNumber.smallest} step="1" value={settings?.nextInvoiceNumber ?? ''} />
		</FormField>
	</div>
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex justify-end">
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save the settings</Button>
	</div>
</form>
