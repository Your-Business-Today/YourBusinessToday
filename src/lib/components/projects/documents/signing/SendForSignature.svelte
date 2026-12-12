<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import SignerFields from './SignerFields.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { documentSigningLimits as limits, signingOrders } from '$lib/data/documentSigningRules';
	import { inputClasses, primaryButtonClasses, selectClasses } from '$lib/components/site/formStyles';
	import { panelButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import type { KeptDocument } from '$lib/projectDocuments/projectDocument';

	let { document }: { document: KeptDocument } = $props();

	let isOpen = $state(false);
	const tracker = new FormTracker({ doneNotice: 'Sent for signature' });

	$effect(() => {
		if (!isOpen) tracker.reset();
	});
</script>

<button type="button" onclick={() => (isOpen = true)} class={panelButtonClasses}>Send for signature</button>
<Modal title="Send for signature" bind:isOpen>
	<form method="POST" action="?/sendForSigning" use:enhance={tracker.submit(() => (isOpen = false))} class="flex flex-col gap-4">
		<p class="text-sm text-ink-muted">Version {document.versionNumber} goes to each signer by a link of their own, by email, with no login. Add yourself if your side signs too.</p>
		<SignerFields />
		<FormField label="Order">
			<select name="signingOrder" class={selectClasses}>
				<option value={signingOrders.allAtOnce}>Everyone at once</option>
				<option value={signingOrders.inOrder}>One after another, in the order above</option>
			</select>
		</FormField>
		<FormField label="Links open until" hint="Left blank, 30 days from today">
			<input type="date" name="expiresOn" class={inputClasses} />
		</FormField>
		<FormField label="Note to the signers">
			<textarea name="message" rows="3" maxlength={limits.longestMessage} class={inputClasses}></textarea>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Sending…" class={`self-end ${primaryButtonClasses}`}>Send</SubmitButton>
	</form>
</Modal>
