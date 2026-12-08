<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { emailAddressLimits } from '$lib/data/emailAddressList';
	import { genericGreeting } from '$lib/data/approaches/approachGreeting';

	let { companyNumber, toEmail }: { companyNumber: string; toEmail: string } = $props();

	let isOpen = $state(false);
	const tracker = new FormTracker({ doneNotice: 'Address changed' });
	const hint = `A name in the greeting stays only when the new address is that person's own. Otherwise it opens with "${genericGreeting}"`;

	$effect(() => {
		if (!isOpen) tracker.reset();
	});

	function close() {
		isOpen = false;
	}
</script>

<Button look="ghost" onclick={() => (isOpen = true)}>Change address</Button>

<Modal title="Change the address" bind:isOpen maxWidthClass="max-w-md">
	<form method="POST" action="?/changeAddress" use:enhance={tracker.submit(close)} class="flex flex-col gap-4">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<FormField label="Send it to" {hint}>
			<input type="email" name="address" value={toEmail} required maxlength={emailAddressLimits.longestAddress} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end gap-3">
			<Button look="secondary" onclick={close}>Cancel</Button>
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Save</SubmitButton>
		</div>
	</form>
</Modal>
