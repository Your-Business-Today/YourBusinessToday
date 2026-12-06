<script lang="ts">
	import HeaderFacts from '$lib/components/workspace/HeaderFacts.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { shortCommit } from './blueprintViews';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { enhance } from '$app/forms';
	import { formatBritishDateTime } from '$lib/data/britishDate';
	import { headerButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import type { Project } from '$lib/server/projects/projectRecord';
	import type { ProjectBlueprint } from '$lib/data/blueprint/projectBlueprint';

	let {
		project,
		blueprint,
		drawnFrom = null
	}: { project: Project; blueprint: ProjectBlueprint | null; drawnFrom?: string | null } = $props();

	const tracker = new FormTracker();

	const readFacts = $derived(
		blueprint === null
			? []
			: [{ label: `Read at ${shortCommit(blueprint.readAtCommit)}` }, { label: formatBritishDateTime(blueprint.readAt) }]
	);
	const facts = $derived(drawnFrom === null ? readFacts : [{ label: drawnFrom }, ...readFacts]);
</script>

<ProjectPageHeader {project}>
	{#snippet actions()}
		<form
			method="POST"
			action="?/readBlueprint"
			use:enhance={tracker.submit()}
		>
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Reading…" class={headerButtonClasses}>
				Read from GitHub
			</SubmitButton>
		</form>
	{/snippet}
	<HeaderFacts {facts} />
</ProjectPageHeader>
