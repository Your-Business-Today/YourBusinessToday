<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { declarationsAskedOf } from '$lib/data/books/cis/govTalk/cis300Body';

	let { isNil }: { isNil: boolean } = $props();

	const sending = new FormTracker({ doneNotice: 'CIS300 sent to HMRC' });
	const declarations = $derived(declarationsAskedOf(isNil));
</script>

<form method="POST" action="?/sendCisReturnToHmrc" use:enhance={sending.submit()} class="flex flex-col gap-3 p-6 text-sm">
	<p class="text-ink-subtle">Sends this return to HMRC through its Transaction Engine. HMRC answers within a minute or so; ask for its answer below.</p>
	{#each declarations as declaration (declaration.name)}
		<label class="flex items-start gap-2">
			<input type="checkbox" name={declaration.name} required={declaration.isRequired} class="mt-1" />
			<span>{declaration.words}</span>
		</label>
	{/each}
	<div>
		<Button type="submit" isSaving={sending.isSaving} isSaved={sending.isSaved} savingLabel="Sending…">Send to HMRC</Button>
	</div>
	<FormErrorNote message={sending.errorMessage} />
</form>
