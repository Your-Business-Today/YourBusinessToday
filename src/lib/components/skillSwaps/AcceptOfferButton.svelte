<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { skillSwapFields } from '$lib/data/skillSwaps/skillSwap';
	import { skillSwapWords } from './skillSwapWords';

	let { offerId }: { offerId: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/accept" use:enhance={tracker.submit()} class="flex flex-col items-start gap-1">
	<Button type="submit" look="primary" name={skillSwapFields.offerId} value={offerId} isSaving={tracker.isSaving}>{skillSwapWords.acceptPress}</Button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
