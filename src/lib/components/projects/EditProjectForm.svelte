<script lang="ts">
	import { fieldClasses } from '$lib/components/site/formStyles';
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import OrganisationSelect from '$lib/components/organisations/OrganisationSelect.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import ProjectPositionField from './ProjectPositionField.svelte';
	import ProjectDatabaseFields from './ProjectDatabaseFields.svelte';
	import ProjectTypeField from './ProjectTypeField.svelte';
	import ProjectDeployFields from './ProjectDeployFields.svelte';
	import type { ProjectType } from '$lib/data/projectTypes/projectType';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { ShownPosition } from '$lib/data/shownIds';
	import { projectStatusLabels, projectStatusOrder } from '$lib/data/projectStatus';
	import type { Organisation } from '$lib/server/organisations/organisationRecord';
	import type { Project } from '$lib/server/projects/projectRecord';
	import SmallCapsField from '$lib/components/site/SmallCapsField.svelte';

	let {
		project,
		organisations,
		boardPlace = { position: project.priority, shownIds: '' },
		projectTypes = [],
		onSaved
	}: {
		project: Project;
		organisations: Organisation[];
		boardPlace?: ShownPosition;
		projectTypes?: ProjectType[];
		onSaved: () => void;
	} = $props();

	const tracker = new FormTracker({ doneNotice: 'Project saved' });
</script>

<form
	method="POST"
	action="?/updateProject"
	use:enhance={tracker.submit(onSaved)}
	class="flex flex-col gap-4"
>
	<input type="hidden" name="projectId" value={project.id} />
	<SmallCapsField label="Name">
		<input name="name" required value={project.name} class={fieldClasses} />
	</SmallCapsField>
	<SmallCapsField label="Description">
		<textarea name="description" rows="3" class={fieldClasses}>{project.description}</textarea>
	</SmallCapsField>
	<div class="flex flex-wrap gap-4">
		<SmallCapsField label="Status" class="max-w-48">
			<select name="status" value={project.status} class={fieldClasses}>
				{#each projectStatusOrder as statusValue (statusValue)}
					<option value={statusValue}>{projectStatusLabels[statusValue]}</option>
				{/each}
			</select>
		</SmallCapsField>
		<ProjectPositionField {...boardPlace} />
		{#if projectTypes.length > 0}
			<ProjectTypeField {projectTypes} selectedKey={project.projectType} />
		{/if}
	</div>
	<OrganisationSelect
		{organisations}
		selectedOrganisationId={project.organisationId}
	/>
	<SmallCapsField label="Repository">
		<input name="repositoryUrl" value={project.repositoryUrl} placeholder="https://github.com/..." class={fieldClasses} />
	</SmallCapsField>
	<SmallCapsField label="Live site">
		<input name="environmentUrl" value={project.environmentUrl} placeholder="https://..." class={fieldClasses} />
	</SmallCapsField>
	<ProjectDeployFields {project} />
	<ProjectDatabaseFields database={project.database} />
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton
		isSaving={tracker.isSaving} isSaved={tracker.isSaved}
		class="self-end rounded bg-action px-6 py-2.5 font-display text-sm font-medium text-action-ink
			transition hover:brightness-110"
	>
		Save
	</SubmitButton>
</form>
