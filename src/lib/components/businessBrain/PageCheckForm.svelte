<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { confirmButtonClasses, fieldClasses } from '$lib/components/site/formStyles';
	import { pageKeepingLimits } from '$lib/data/businessBrainPageKeeping';
	import { keepingPanelWords as words } from './businessBrainKeepingWords';

	let { ownerRole }: { ownerRole: string | null } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/checkPage" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-3">
	<FormField label={words.ownerRole}>
		<input name="ownerRole" value={ownerRole ?? ''} maxlength={pageKeepingLimits.longestOwnerRole} placeholder={words.ownerRolePlaceholder} class={fieldClasses} />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} class={`${confirmButtonClasses} self-start`}>{words.check}</SubmitButton>
</form>
