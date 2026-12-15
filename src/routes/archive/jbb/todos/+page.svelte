<script lang="ts">
	import ArchiveNotArrived from '$lib/components/legacyArchive/jbbStock/ArchiveNotArrived.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TodoListPanel from '$lib/components/legacyArchive/jbbTodos/TodoListPanel.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();
</script>

<svelte:head>
	<title>To-dos — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">To-dos</PageTitle>
	{#if data.list !== null}
		<p class="text-sm text-ink-subtle">Every to-do across the company: company-wide ones beside every project's, newest first.</p>
		<TodoListPanel list={data.list} emptyMessage="No to-dos on this tab." isShowingScope />
	{:else}
		<ArchiveNotArrived message="Once it is taken in, every to-do is listed here." />
	{/if}
</div>
