<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { moneyColumnLimits } from '$lib/data/books/moneyColumn';

	let { labour, amountBeforeVat }: { labour: number | null; amountBeforeVat: number } = $props();

	const tracker = new FormTracker();
	const penny = 0.01;
	const nothing = 0;
</script>

<form method="POST" action="?/takeCisOnBill" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-wrap items-end gap-4 p-6">
	<FormField label="Labour" hint="How much of the bill is labour; the rest is materials.">
		<input type="number" name="labour" required min={nothing} max={Math.min(amountBeforeVat, moneyColumnLimits.largest)} step={penny} value={labour ?? ''} />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Taking…">Take CIS</Button>
</form>
