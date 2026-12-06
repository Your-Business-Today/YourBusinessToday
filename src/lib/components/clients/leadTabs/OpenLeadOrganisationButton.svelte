<script lang="ts">
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import ButtonState from '$lib/components/site/ButtonState.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { enhance } from '$app/forms';
	import { quietButtonClasses } from '$lib/components/site/formStyles';

	let { action }: { action: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" {action} use:enhance={tracker.submit()} class="flex flex-col items-start gap-2">
	<button type="submit" disabled={tracker.isSaving} aria-busy={tracker.isSaving} class={`inline-flex items-center gap-2 ${quietButtonClasses}`}>
		<ButtonState isSaving={tracker.isSaving} isSaved={false} savingLabel="Opening…" savedLabel="">Open its organisation</ButtonState>
	</button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
