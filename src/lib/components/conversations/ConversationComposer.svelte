<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import HandOffPicker from './HandOffPicker.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { ProjectPerson } from '$lib/server/members/projectPersonRecord';

	let { people, viewerId }: { people: ProjectPerson[]; viewerId: string } = $props();

	const tracker = new FormTracker();
</script>

<FormErrorNote message={tracker.errorMessage} />
<form
	method="POST"
	action="?/postMessage"
	use:enhance={tracker.submit()}
	class="flex flex-col gap-3"
>
	<textarea
		name="body"
		required
		rows="3"
		aria-label="Your message"
		placeholder="Say something to the people on this project — Markdown lists and links work"
		class="rounded-md border border-line bg-surface px-4 py-2.5 text-ink outline-none
			"
	></textarea>
	<div class="flex flex-wrap items-end justify-between gap-3">
		<HandOffPicker {people} {viewerId} />
		<SubmitButton
			isSaving={tracker.isSaving} isSaved={tracker.isSaved}
			savingLabel="Posting…"
			class="rounded bg-action px-6 py-2.5 font-display text-sm font-medium text-action-ink
				transition hover:brightness-110"
		>
			Post
		</SubmitButton>
	</div>
</form>
