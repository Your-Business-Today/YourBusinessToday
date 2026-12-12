<script lang="ts">
	import { enhance } from '$app/forms';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PositionWordsFields from './PositionWordsFields.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	const tracker = new FormTracker({ doneNotice: 'Added' });
</script>

<DashboardPanel title="Add a position" isPadded>
	<form method="POST" action="?/addPosition" use:enhance={tracker.submit()} class="flex flex-col gap-3">
		<PositionWordsFields words={null} />
		<FormErrorNote message={tracker.errorMessage} />
		<div><SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Adding…">Add position</SubmitButton></div>
	</form>
</DashboardPanel>
