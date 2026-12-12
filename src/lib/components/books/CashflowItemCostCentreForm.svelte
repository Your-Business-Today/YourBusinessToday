<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { ItemCostCentreChoices } from '$lib/data/books/presses/itemCostCentreChoices';
	import { moneyOutFormFields } from '$lib/data/books/presses/moneyOutForms';

	let { itemId, choices }: { itemId: string; choices: ItemCostCentreChoices } = $props();

	const tracker = new FormTracker({ doneNotice: 'Cost centre kept' });
	const keptAgainst = $derived(choices.costCentreOfItem[itemId] ?? '');
</script>

<form method="POST" action="?/keepItemInCostCentre" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-wrap items-center gap-2">
	<input type="hidden" name={moneyOutFormFields.cashflowItemId} value={itemId} />
	<select name="costCentreId" value={keptAgainst} aria-label="Cost centre">
		<option value="">No cost centre</option>
		{#each choices.costCentres as costCentre (costCentre.id)}
			<option value={costCentre.id}>{costCentre.label}</option>
		{/each}
	</select>
	<Button type="submit" look="ghost" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Keeping…">Keep</Button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
