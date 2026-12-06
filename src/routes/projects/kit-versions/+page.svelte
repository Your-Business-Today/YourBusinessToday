<script lang="ts">
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import ButtonState from '$lib/components/site/ButtonState.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { enhance } from '$app/forms';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import KitVersionRow from '$lib/components/projects/KitVersionRow.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import {
		headerPrimaryButtonClasses,
		panelEmptyClasses,
		panelListClasses,
		workspaceBodyClasses
	} from '$lib/components/workspace/workspaceStyles';
	import { projectsCrumb } from '$lib/components/workspace/projectCrumbs';

	let { data, form } = $props();

	const tracker = new FormTracker();

	const { entries, latestKitVersion, projectsWithoutRepository } = $derived(data.register);
	const behindCount = $derived(entries.filter((entry) => entry.standing === 'behind').length);
	const currentCount = $derived(entries.filter((entry) => entry.standing === 'current').length);
	const summaryLine = $derived(
		latestKitVersion === ''
			? 'The latest kit version has not been read yet — read the versions now.'
			: `${currentCount} of ${entries.length} repositories on the latest kit ${latestKitVersion}; ${behindCount} behind.`
	);
</script>

<svelte:head>
	<title>Kit versions — Projects — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[projectsCrumb]} title="Kit versions">
	{#snippet actions()}
		<form
			method="POST"
			action="?/readKitVersions"
			use:enhance={tracker.submit()}
			class="flex flex-col items-end gap-2"
		>
			<button type="submit" disabled={tracker.isSaving} aria-busy={tracker.isSaving} class={`inline-flex items-center gap-2 ${headerPrimaryButtonClasses}`}>
				<ButtonState isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Reading…" savedLabel="Read">Read versions now</ButtonState>
			</button>
			<FormErrorNote message={tracker.errorMessage} />
		</form>
	{/snippet}
	<p class="text-sm text-ink-subtle">
		The project-process version each repository is on. Every push to a repository's default branch
		reads it again, and a push to project-process reads the latest.
	</p>
	<p class="text-sm text-ink-muted">{summaryLine}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FormOutcomeNote message={form?.message} />
	<DashboardPanel title="Repositories" count={entries.length}>
		{#if entries.length === 0}
			<p class={panelEmptyClasses}>No project of yours has a repository recorded yet.</p>
		{:else}
			<ul class={panelListClasses}>
				{#each entries as entry (entry.projectId)}
					<KitVersionRow {entry} {latestKitVersion} />
				{/each}
			</ul>
		{/if}
	</DashboardPanel>
	{#if projectsWithoutRepository > 0}
		<p class="text-xs text-ink-subtle">
			{projectsWithoutRepository} more projects have no repository recorded, so they carry no kit.
		</p>
	{/if}
</div>
