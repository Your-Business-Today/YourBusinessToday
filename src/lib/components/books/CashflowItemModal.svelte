<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { moneyOutFormFields } from '$lib/data/books/presses/moneyOutForms';
	import type { CashflowItemSettings } from '$lib/data/books/cashflow/cashflowItem';
	import CashflowItemFields from './CashflowItemFields.svelte';

	type ItemToChange = { id: string; settings: CashflowItemSettings };

	let { item, isOpen = $bindable() }: { item: ItemToChange | null; isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const isNew = $derived(item === null);
	const title = $derived(isNew ? 'Add a forecast item' : 'Change the forecast item');
	const action = $derived(isNew ? '?/addCashflowItem' : '?/changeCashflowItem');
	const close = () => (isOpen = false);
</script>

<Modal {title} bind:isOpen>
	<form method="POST" {action} use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		{#if item !== null}
			<input type="hidden" name={moneyOutFormFields.cashflowItemId} value={item.id} />
		{/if}
		<CashflowItemFields settings={item?.settings ?? null} />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save the item</Button>
		</div>
	</form>
</Modal>
