<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { emailAddressLimits } from '$lib/data/emailAddressList';

	let { companyNumber }: { companyNumber: string } = $props();

	let isOpen = $state(false);
	const tracker = new FormTracker({ doneNotice: 'Test sent' });
	const hint = 'An address of ours, to see if it lands in the inbox or in junk. The copy is worded as the firm would get it, and the firm is sent nothing.';

	$effect(() => {
		if (!isOpen) tracker.reset();
	});

	function close() {
		isOpen = false;
	}
</script>

<Button look="ghost" onclick={() => (isOpen = true)}>Send a test</Button>

<Modal title="Send a test" bind:isOpen maxWidthClass="max-w-md">
	<form method="POST" action="?/sendTest" use:enhance={tracker.submit(close)} class="flex flex-col gap-4">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<FormField label="Send the copy to" {hint}>
			<input type="email" name="address" required maxlength={emailAddressLimits.longestAddress} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end gap-3">
			<Button look="secondary" onclick={close}>Cancel</Button>
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Send</SubmitButton>
		</div>
	</form>
</Modal>
