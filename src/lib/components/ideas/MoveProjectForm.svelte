<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import IdeaCategoryField from './IdeaCategoryField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { movingKeepsEverything, noProjectsOnHold } from './ideaWords';
	import type { ProjectOnHold } from '$lib/server/ideas/findProjectsOnHold';

	let { projectsOnHold, chosenProjectId, onMoved }: { projectsOnHold: ProjectOnHold[]; chosenProjectId: string | null; onMoved: () => void } = $props();

	const tracker = new FormTracker();
</script>

{#if projectsOnHold.length === 0}
	<p class="text-sm text-ink-muted">{noProjectsOnHold}</p>
{:else}
	<form method="POST" action="?/moveProjectToIdeas" use:enhance={tracker.submit(onMoved)} class="flex flex-col gap-4">
		<p class="text-sm text-ink-muted">{movingKeepsEverything}</p>
		<FormField label="Project on hold">
			<select name="projectId" required value={chosenProjectId ?? ''}>
				<option value="" disabled>Choose a project</option>
				{#each projectsOnHold as project (project.id)}
					<option value={project.id}>{project.name}</option>
				{/each}
			</select>
		</FormField>
		<IdeaCategoryField />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button look="primary" type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Move it to Ideas</Button>
		</div>
	</form>
{/if}
