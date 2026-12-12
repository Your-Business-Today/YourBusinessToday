<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';
	import type { CostCentreRow } from '$lib/data/books/page/chartRows';
	import BooksPressButton from './BooksPressButton.svelte';

	let { costCentre, projects }: { costCentre: CostCentreRow; projects: BillingChoice[] } = $props();

	const tracker = new FormTracker({ doneNotice: 'Project kept' });
	const costCentreFields = $derived({ costCentreId: costCentre.id });
</script>

<div class="flex flex-wrap items-start justify-end gap-2">
	<form method="POST" action="?/setCostCentreProject" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex items-center gap-2">
		<input type="hidden" name="costCentreId" value={costCentre.id} />
		<select name="projectId" value={costCentre.projectId} aria-label={`Project ${costCentre.name} is kept for`}>
			<option value="">No project</option>
			{#each projects as project (project.id)}
				<option value={project.id}>{project.label}</option>
			{/each}
		</select>
		<Button type="submit" look="ghost" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Keeping…">Keep</Button>
		<FormErrorNote message={tracker.errorMessage} />
	</form>
	{#if costCentre.isArchived}
		<BooksPressButton action="?/restoreCostCentre" fields={costCentreFields} look="ghost" savingLabel="Bringing back…">Bring back</BooksPressButton>
	{:else}
		<BooksPressButton action="?/archiveCostCentre" fields={costCentreFields} look="ghost" savingLabel="Archiving…">Archive</BooksPressButton>
	{/if}
</div>
