<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { approachLimits } from '$lib/data/approaches/approachRules';
	import { discussionLimits } from '$lib/data/approachDiscussion/discussionRules';

	let { approachId, closeNow }: { approachId: string; closeNow: string } = $props();

	let isOpen = $state(false);
	const tracker = new FormTracker({ doneNotice: 'Close rewritten' });
	const closeRows = 4;
	const reasonRows = 2;

	$effect(() => {
		if (!isOpen) tracker.reset();
	});

	function close() {
		isOpen = false;
	}
</script>

<Button look="ghost" onclick={() => (isOpen = true)}>Rewrite the close</Button>

<Modal title="Rewrite the close" bind:isOpen maxWidthClass="max-w-md">
	<form method="POST" action="?/rewriteClose" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<input type="hidden" name="approachId" value={approachId} />
		<FormField label="The closing paragraph" hint="The one before the sign-off, without blank lines. Every other word stays, and a lined up email stays lined up.">
			<textarea name="close" rows={closeRows} value={closeNow} required maxlength={approachLimits.longestBody}></textarea>
		</FormField>
		<FormField label="What changed and why" hint="Kept in the email's discussion.">
			<textarea name="whatChanged" rows={reasonRows} required maxlength={discussionLimits.longestBody}></textarea>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end gap-3">
			<Button look="secondary" onclick={close}>Cancel</Button>
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Save</SubmitButton>
		</div>
	</form>
</Modal>
