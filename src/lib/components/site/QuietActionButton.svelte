<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import ButtonState from '$lib/components/site/ButtonState.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { enhance } from '$app/forms';
	import { quietButtonClasses } from '$lib/components/site/formStyles';

	type Props = { action: string; savingLabel: string; doneNotice?: string; children: Snippet };
	let { action, savingLabel, doneNotice, children }: Props = $props();

	const tracker = new FormTracker({ doneNotice: untrack(() => doneNotice) });
</script>

<form method="POST" {action} use:enhance={tracker.submit()} class="flex flex-col items-start gap-2">
	<button type="submit" disabled={tracker.isSaving} aria-busy={tracker.isSaving} class={`inline-flex items-center gap-2 ${quietButtonClasses}`}>
		<ButtonState isSaving={tracker.isSaving} isSaved={false} {savingLabel} savedLabel="">{@render children()}</ButtonState>
	</button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
