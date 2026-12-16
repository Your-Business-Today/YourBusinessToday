<script lang="ts">
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TodoListPanel from '$lib/components/legacyArchive/jbbTodos/TodoListPanel.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} to-dos — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: to-do</PageTitle>
	<TodoListPanel list={data} emptyMessage="No to-dos on this tab for this project." />
</div>
