<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	const tracker = new FormTracker();
</script>

<section class="flex flex-col gap-3 rounded-md border border-negative bg-negative-ground p-4">
	<h2 class="font-display text-sm text-negative">Resolve</h2>
	<p class="text-sm text-ink-muted">
		The resolution is the answer the person who raised this reads, word for word. It is posted
		into the conversation and closes the task.
	</p>
	<FormErrorNote message={tracker.errorMessage} />
	<form method="POST" action="?/resolve" use:enhance={tracker.submit()} class="flex flex-col gap-3">
		<textarea
			name="resolution"
			required
			rows="3"
			placeholder="What was done, or why not, and what they can do next"
			class="rounded-md border border-line bg-surface px-4 py-2.5 text-ink outline-none
				"
		></textarea>
		<SubmitButton
			isSaving={tracker.isSaving} isSaved={tracker.isSaved}
			savingLabel="Resolving…"
			class="self-end rounded border border-line-strong bg-surface px-6 py-2.5 font-display text-sm font-medium
				text-negative transition hover:bg-raised"
		>
			Resolve task
		</SubmitButton>
	</form>
</section>
