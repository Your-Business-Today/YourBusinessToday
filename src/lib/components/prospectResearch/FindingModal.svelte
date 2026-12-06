<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { researchLimits, researchTopicLabels, researchTopicSources, type ResearchTopic } from '$lib/data/prospectResearch/researchTopics';
	import type { ProspectFinding } from '$lib/data/prospectResearch/prospectFinding';

	let {
		companyNumber,
		topic,
		kept,
		isOpen = $bindable()
	}: { companyNumber: string; topic: ResearchTopic; kept: ProspectFinding | null; isOpen: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Finding saved' });
	const findingRows = 5;

	$effect(() => {
		if (!isOpen) tracker.reset();
	});
</script>

<Modal title={researchTopicLabels[topic]} bind:isOpen>
	<form method="POST" action="?/keepProspectFinding" use:enhance={tracker.submit(() => (isOpen = false), { shouldKeepFields: true })} class="flex flex-col gap-4">
		<p class="text-sm text-ink-muted">From {researchTopicSources[topic]}. Saving replaces what is kept.</p>
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<input type="hidden" name="topic" value={topic} />
		<FormField label="What we found">
			<textarea name="finding" required maxlength={researchLimits.longestFinding} rows={findingRows}>{kept?.finding ?? ''}</textarea>
		</FormField>
		<FormField label="Page it came from" hint="A public page. Not LinkedIn, X, Facebook or Instagram.">
			<input name="sourceUrl" type="url" required maxlength={researchLimits.longestSourceUrl} value={kept?.sourceUrl ?? ''} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Keeping…" class="self-end rounded bg-action px-6 py-2.5 font-display text-sm font-medium text-action-ink transition hover:brightness-110">
			Keep it
		</SubmitButton>
	</form>
</Modal>
