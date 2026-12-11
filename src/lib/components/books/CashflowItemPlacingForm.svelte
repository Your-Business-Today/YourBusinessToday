<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { CashflowDirection } from '$lib/data/books/cashflow/cashflowItem';
	import { cashflowGroupLabels, cashflowGroups, dayOfMonthLimits, groupUnplaced, unplaced, type ItemPlacing } from '$lib/data/books/cashflow/weeks/cashflowGroups';
	import { moneyOutFormFields } from '$lib/data/books/presses/moneyOutForms';

	let { itemId, direction, placing }: { itemId: string; direction: CashflowDirection; placing: ItemPlacing | undefined } = $props();

	const placingItem = new FormTracker();
	const shown = $derived(placing ?? unplaced);
	const group = $derived(shown.group ?? groupUnplaced(direction));
</script>

<form method="POST" action="?/placeCashflowItem" use:enhance={placingItem.submit()} class="flex flex-wrap items-center gap-2">
	<input type="hidden" name={moneyOutFormFields.cashflowItemId} value={itemId} />
	<select name="group" value={group} aria-label="Group">
		{#each cashflowGroups as choice (choice)}
			<option value={choice}>{cashflowGroupLabels[choice]}</option>
		{/each}
	</select>
	<input type="number" name="dayOfMonth" min={dayOfMonthLimits.first} max={dayOfMonthLimits.last} value={shown.dayOfMonth} class="w-16" aria-label="Day of the month" />
	<label class="flex items-center gap-1 text-sm"><input type="checkbox" name="isProposed" checked={shown.isProposed} /> Proposed</label>
	<Button type="submit" isSaving={placingItem.isSaving} isSaved={placingItem.isSaved} savingLabel="Placing…">Place</Button>
	<FormErrorNote message={placingItem.errorMessage} />
</form>
