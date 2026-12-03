<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import ParagraphFindingPickers from '$lib/components/prospectResearch/ParagraphFindingPickers.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { approachLimits } from '$lib/data/approaches/approachRules';
	import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

	let { prospect, firmName, isOpen = $bindable() }: { prospect: PickedProspect; firmName: string; isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const bodyRows = 10;
	let body = $state('');

	$effect(() => {
		if (!isOpen) tracker.reset();
	});
</script>

<Modal title={`Draft an approach to ${firmName}`} bind:isOpen>
	<form method="POST" action="?/draftPickedApproach" use:enhance={tracker.submit(() => (isOpen = false), { shouldKeepFields: true })} class="flex flex-col gap-4">
		<p class="text-sm text-chalk/70">
			To {prospect.email}. It goes into the open batch on Approaches, and nothing is sent until the batch is approved. Who we are and the line to stop
			emails are added beneath it. Write it from the firm's research, and say which finding each paragraph uses.
		</p>
		<input type="hidden" name="companyNumber" value={prospect.companyNumber} />
		<FormField label="Subject">
			<input name="subject" required maxlength={approachLimits.longestSubject} />
		</FormField>
		<FormField label="Email" hint="Plain text, a blank line between paragraphs. No sign-off block.">
			<textarea name="body" required maxlength={approachLimits.longestBody} rows={bodyRows} bind:value={body}></textarea>
		</FormField>
		<ParagraphFindingPickers {body} />
		<FormErrorNote message={tracker.errorMessage} />
		<SubmitButton isSaving={tracker.isSaving} savingLabel="Drafting…" class="self-end rounded-full bg-go px-6 py-2.5 font-display text-sm font-medium text-night transition hover:brightness-110">
			Put in the batch
		</SubmitButton>
	</form>
</Modal>
