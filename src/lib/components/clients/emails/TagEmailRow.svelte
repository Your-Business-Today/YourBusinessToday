<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { EmailTagTarget, TaggableEmail } from '$lib/data/emailTags/emailTagRules';

	let { target, email }: { target: EmailTagTarget; email: TaggableEmail } = $props();

	const tracker = new FormTracker();
</script>

<li class="flex flex-wrap items-center justify-between gap-3">
	<span class="min-w-0 flex-1 text-sm text-ink-muted">{email.label}</span>
	<form method="POST" action="?/tagEmail" use:enhance={tracker.submit()}>
		<input type="hidden" name="recordKind" value={target.kind} />
		<input type="hidden" name="recordId" value={target.id} />
		<input type="hidden" name="filedEmailId" value={email.id} />
		<Button look="ghost" type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Tag here</Button>
	</form>
	{#if tracker.errorMessage !== null}
		<div class="basis-full"><FormErrorNote message={tracker.errorMessage} /></div>
	{/if}
</li>
