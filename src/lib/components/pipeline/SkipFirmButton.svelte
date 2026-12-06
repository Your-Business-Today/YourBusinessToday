<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { longestSkipReason } from '$lib/data/pipeline/skipNote';

	let { companyNumber, name }: { companyNumber: string; name: string } = $props();

	let isAsking = $state(false);

	const tracker = new FormTracker({ doneNotice: 'Firm skipped' });
	const reasonRows = 3;
</script>

<Button look="secondary" onclick={() => (isAsking = true)}>Skip…</Button>

<Modal title={`Skip ${name}?`} bind:isOpen={isAsking} maxWidthClass="max-w-lg">
	<form method="POST" action="?/skip" use:enhance={tracker.submit(() => (isAsking = false))} class="flex flex-col gap-4">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<p class="text-sm text-ink-muted">It comes off the Pipeline for good and is not researched or written to again. Any unsent email to it is taken out.</p>
		<FormField label="Why skip it?" hint="Kept on the firm as a note. Leave it empty to skip without one.">
			<textarea name="why" rows={reasonRows} maxlength={longestSkipReason} placeholder="Part of a national chain; the decisions are made at head office…"></textarea>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex flex-wrap justify-end gap-2">
			<Button look="ghost" onclick={() => (isAsking = false)}>Cancel</Button>
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Skipping…">Skip this firm</Button>
		</div>
	</form>
</Modal>
