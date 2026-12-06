<script lang="ts">
	import ButtonState from '$lib/components/site/ButtonState.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { enhance } from '$app/forms';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { headerButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import { stagingBranch } from '$lib/data/stagingBranch';

	let { defaultBranch }: { defaultBranch: string } = $props();

	const tracker = new FormTracker({ doneNotice: 'Deploy started' });
	const purpose = $derived(`Open the pull request from ${stagingBranch} into ${defaultBranch} now, merging itself at green`);
</script>

<form method="POST" action="?/deployNow" use:enhance={tracker.submit()} class="flex items-center gap-2">
	<button
		type="submit"
		disabled={tracker.isSaving}
		title={purpose}
		aria-busy={tracker.isSaving}
		class={`inline-flex items-center gap-2 ${headerButtonClasses}`}
	>
		<ButtonState isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Deploying…" savedLabel="Deploying">
			Deploy now
		</ButtonState>
	</button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
