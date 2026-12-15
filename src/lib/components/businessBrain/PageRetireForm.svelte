<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { dangerButtonClasses, selectClasses } from '$lib/components/site/formStyles';
	import { keepingPanelWords as words } from './businessBrainKeepingWords';
	import type { BusinessBrainIndexEntry } from '$lib/server/businessBrain/readBusinessBrainIndex';

	let { otherPages }: { otherPages: BusinessBrainIndexEntry[] } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/retirePage" use:enhance={tracker.submit()} class="flex flex-col gap-3 border-t border-line pt-4">
	<p class="font-display text-ink">{words.retireHeading}</p>
	<FormField label={words.foldedInto}>
		<select name="foldedIntoPageId" class={selectClasses}>
			<option value="">{words.notFolded}</option>
			{#each otherPages as other (other.pageId)}
				<option value={other.pageId}>{other.title}</option>
			{/each}
		</select>
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} class={`${dangerButtonClasses} self-start`}>{words.retire}</SubmitButton>
</form>
