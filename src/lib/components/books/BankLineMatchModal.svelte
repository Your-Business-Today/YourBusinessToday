<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { moneyOutFormFields } from '$lib/data/books/presses/moneyOutForms';
	import type { BankMatchChoices } from '$lib/data/books/presses/moneyOutChoices';
	import type { BankLineRow } from '$lib/data/books/page/bankLineRows';
	import BankLineCostFields from './BankLineCostFields.svelte';
	import BankLineInvoiceField from './BankLineInvoiceField.svelte';

	let { line, choices, isOpen = $bindable() }: { line: BankLineRow; choices: BankMatchChoices; isOpen: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Line matched' });
	const isMoneyIn = $derived(line.moneyIn !== null);
	const action = $derived(isMoneyIn ? '?/matchToInvoice' : '?/matchToCost');
	const close = () => (isOpen = false);
</script>

<Modal title={`Match the line from ${line.counterparty}`} bind:isOpen>
	<form method="POST" {action} use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<input type="hidden" name={moneyOutFormFields.bankLineId} value={line.id} />
		{#if isMoneyIn}
			<BankLineInvoiceField invoices={choices.unpaidInvoices} />
		{:else}
			<BankLineCostFields {choices} counterparty={line.counterparty} />
		{/if}
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Matching…">Match it</Button>
		</div>
	</form>
</Modal>
