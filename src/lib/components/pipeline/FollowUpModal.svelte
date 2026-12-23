<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { approachLimits } from '$lib/data/approaches/approachRules';

	let { companyNumber, body }: { companyNumber: string; body: string } = $props();

	let isOpen = $state(false);
	const tracker = new FormTracker({ doneNotice: 'Follow-up saved' });
	const hint = 'A short reply to the first email. Who we are and the stop link are added beneath it. Saving sends nothing.';
	const rowsShown = 10;

	$effect(() => {
		if (!isOpen) tracker.reset();
	});

	function close() {
		isOpen = false;
	}
</script>

<Button look="ghost" onclick={() => (isOpen = true)}>{body === '' ? 'Write a follow-up' : 'Change the follow-up'}</Button>

<Modal title="The follow-up" bind:isOpen maxWidthClass="max-w-xl">
	<form method="POST" action="?/draftFollowUp" use:enhance={tracker.submit(close)} class="flex flex-col gap-4">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<FormField label="Its words" {hint}>
			<textarea name="body" rows={rowsShown} required maxlength={approachLimits.longestBody} value={body}></textarea>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end gap-3">
			<Button look="secondary" onclick={close}>Cancel</Button>
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Save</SubmitButton>
		</div>
	</form>
</Modal>
