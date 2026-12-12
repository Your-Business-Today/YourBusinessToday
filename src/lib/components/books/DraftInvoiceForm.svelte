<script lang="ts">
	import { enhance } from '$app/forms';
	import { untrack } from 'svelte';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import BillingScheduleLineRows from '$lib/components/organisations/billing/BillingScheduleLineRows.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { blankLineDraft, fieldsOfLines } from '$lib/data/books/billingLineDraft';
	import { postedLinesField } from '$lib/data/books/presses/postedLines';
	import { firstIncomeAccountOf, type MoneyInChoices } from '$lib/data/books/presses/moneyInChoices';
	import type { DraftInvoiceValues } from '$lib/data/books/presses/draftInvoiceValues';
	import BillingCustomerField from './BillingCustomerField.svelte';

	let { choices, values = null }: { choices: MoneyInChoices; values?: DraftInvoiceValues | null } = $props();

	const isChanging = untrack(() => values !== null);
	let lines = $state(untrack(() => values?.lines ?? [blankLineDraft(firstIncomeAccountOf(choices), choices.vat)]));
	const postedLines = $derived(JSON.stringify(fieldsOfLines(lines)));
	const tracker = new FormTracker();
	const dueHint = "Leave empty for the books' payment terms after the issue date.";
</script>

<form method="POST" action={isChanging ? '?/changeDraftInvoice' : '?/draftInvoice'} use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-6">
	<input type="hidden" name={postedLinesField} value={postedLines} />
	<div class="grid gap-4 md:grid-cols-2">
		<BillingCustomerField customers={choices.customers} selectedId={values?.customerId} />
		<FormField label="Customer's reference" hint="Their purchase order number, if they gave one.">
			<input type="text" name="reference" value={values?.reference ?? ''} />
		</FormField>
		<FormField label="Dated" hint="Leave empty for today.">
			<input type="date" name="issueDate" value={values?.issueDate ?? ''} />
		</FormField>
		<FormField label="Due" hint={dueHint}>
			<input type="date" name="dueDate" value={values?.dueDate ?? ''} />
		</FormField>
		<FormField label="Notes printed on the invoice" class="md:col-span-2">
			<textarea name="notes" rows="3" value={values?.notes ?? ''}></textarea>
		</FormField>
	</div>
	<BillingScheduleLineRows bind:lines incomeAccounts={choices.incomeAccounts} costCentres={choices.costCentres} vat={choices.vat} legend="Lines, in the order they print" />
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex flex-wrap gap-2">
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">{isChanging ? 'Save the draft' : 'Draft the invoice'}</Button>
	</div>
</form>
