<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { selectClasses } from '$lib/components/site/formStyles';
	import type { EmailTagTarget, TaggableEmail } from '$lib/data/emailTags/emailTagRules';

	let { target, taggableEmails }: { target: EmailTagTarget; taggableEmails: TaggableEmail[] } = $props();

	const tracker = new FormTracker();
</script>

{#if taggableEmails.length > 0}
	<form method="POST" action="?/tagEmail" use:enhance={tracker.submit()} class="flex flex-wrap items-end gap-3">
		<input type="hidden" name="kind" value={target.kind} />
		<input type="hidden" name="id" value={target.id} />
		<label class="flex min-w-0 flex-1 flex-col gap-1 text-sm text-ink-muted">
			Tag a filed email here
			<select name="filedEmailId" required class="{selectClasses} w-full min-w-0">
				{#each taggableEmails as email (email.id)}
					<option value={email.id}>{email.label}</option>
				{/each}
			</select>
		</label>
		<Button look="secondary" type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Tag email</Button>
	</form>
	{#if tracker.errorMessage !== null}
		<FormErrorNote message={tracker.errorMessage} />
	{/if}
{/if}
