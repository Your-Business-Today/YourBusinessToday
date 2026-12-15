<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { brainCheckLimits, type BrainCheckCandidate } from '$lib/data/brainCheck';
	import { confirmButtonClasses, fieldClasses } from '$lib/components/site/formStyles';
	import { checkTabWords as words } from './brainCheckWords';

	let { candidate, brainAddress }: { candidate: BrainCheckCandidate; brainAddress: string } = $props();

	const tracker = new FormTracker();
	const [firstPage] = $derived(candidate.pages);
</script>

<form method="POST" action={`${brainAddress}?/keepCandidate`} use:enhance={tracker.submit()} class="flex flex-col gap-2">
	<input type="hidden" name="pageId" value={firstPage.pageId} />
	<input type="hidden" name="kind" value={candidate.kind} />
	<input name="reason" required maxlength={brainCheckLimits.longestKeepReason} aria-label={words.reason} placeholder={words.reason} class={fieldClasses} />
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} class={`${confirmButtonClasses} self-start`}>{words.keep}</SubmitButton>
</form>
