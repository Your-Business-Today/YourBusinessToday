<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { pickedProspectLimits } from '$lib/data/pickedProspects/pickedProspectRules';
	import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

	let { prospect, firmName, isOpen = $bindable() }: { prospect: PickedProspect; firmName: string; isOpen: boolean } = $props();

	const tracker = new FormTracker();

	$effect(() => {
		if (!isOpen) tracker.reset();
	});
</script>

<Modal title={`Add an email for ${firmName}`} bind:isOpen>
	<form method="POST" action="?/addPickedEmail" use:enhance={tracker.submit(() => (isOpen = false), { shouldKeepFields: true })} class="flex flex-col gap-4">
		<p class="text-sm text-chalk/70">A business address the firm publishes for itself, with the public page it is on. Once kept, the firm can be drafted for.</p>
		<input type="hidden" name="companyNumber" value={prospect.companyNumber} />
		<FormField label="Email">
			<input name="email" type="email" required maxlength={pickedProspectLimits.email} />
		</FormField>
		<FormField label="Page it is on" hint="Not LinkedIn, X, Facebook or Instagram.">
			<input name="sourceUrl" type="url" required maxlength={pickedProspectLimits.emailSourceUrl} value={prospect.emailSourceUrl} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<SubmitButton isSaving={tracker.isSaving} savingLabel="Keeping…" class="self-end rounded-full bg-go px-6 py-2.5 font-display text-sm font-medium text-night transition hover:brightness-110">
			Keep the email
		</SubmitButton>
	</form>
</Modal>
