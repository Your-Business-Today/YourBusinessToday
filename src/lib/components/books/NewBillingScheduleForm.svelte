<script lang="ts">
	import { enhance } from '$app/forms';
	import { untrack } from 'svelte';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import BillingScheduleLineRows from '$lib/components/organisations/billing/BillingScheduleLineRows.svelte';
	import BillingScheduleSettingsFields from '$lib/components/organisations/billing/BillingScheduleSettingsFields.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { blankScheduleDraft, fieldsOfDraft } from '$lib/data/books/billingScheduleDraft';
	import { billingFormFields } from '$lib/data/books/billingScheduleFormField';
	import { firstIncomeAccountOf, type MoneyInChoices } from '$lib/data/books/presses/moneyInChoices';
	import BillingCustomerField from './BillingCustomerField.svelte';

	let { choices }: { choices: MoneyInChoices } = $props();

	let draft = $state(untrack(() => blankScheduleDraft(choices.today, firstIncomeAccountOf(choices), choices.vat)));
	const postedSchedule = $derived(JSON.stringify(fieldsOfDraft(draft)));
	const tracker = new FormTracker();
</script>

<form method="POST" action="?/setSchedule" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-6">
	<input type="hidden" name={billingFormFields.schedule} value={postedSchedule} />
	<BillingCustomerField customers={choices.customers} />
	<BillingScheduleSettingsFields bind:draft today={choices.today} />
	<BillingScheduleLineRows bind:lines={draft.lines} incomeAccounts={choices.incomeAccounts} costCentres={choices.costCentres} vat={choices.vat} />
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex flex-wrap gap-2">
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Setting it up…">Set up the schedule</Button>
	</div>
</form>
