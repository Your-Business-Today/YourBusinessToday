<script lang="ts">
	import AutocompleteRegisterFilter from '$lib/components/autocomplete/AutocompleteRegisterFilter.svelte';
	import AutocompleteProjectPanel from '$lib/components/autocomplete/AutocompleteProjectPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { projectsCrumb } from '$lib/components/workspace/projectCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { hasEntriesShown } from '$lib/data/autocompleteRegisterFilter';

	let { data } = $props();

	const { register, filter } = $derived(data);
	const projectsShown = $derived(register.filter((project) => hasEntriesShown(project, filter)));
</script>

<svelte:head>
	<title>Autocomplete register — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[projectsCrumb]} title="Autocomplete register">
	<p class="text-sm text-ink-subtle">
		What an AI running on a schedule may take through to a merged pull request without asking. Every
		goal starts on; a task follows its goal unless it has its own setting.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<AutocompleteRegisterFilter {filter} />
	{#if register.length === 0}
		<EmptyState message="You are on no projects yet." />
	{:else if projectsShown.length === 0}
		<EmptyState message="No open goal or task on your projects matches this filter." />
	{:else}
		{#each projectsShown as project (project.id)}
			<AutocompleteProjectPanel {project} {filter} />
		{/each}
	{/if}
</div>
