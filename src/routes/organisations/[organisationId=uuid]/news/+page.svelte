<script lang="ts">
	import NewsPageBody from '$lib/components/news/NewsPageBody.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { newsCrumbsFor, newsIntroduction, newsTitle } from '$lib/components/news/newsPageWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { newsOrganisation: organisation, watchList, suggestions, stories, projects, canKeepWatchList } = $derived(data);
</script>

<svelte:head>
	<title>{newsTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={newsCrumbsFor(organisation)} title={newsTitle}>
	<p class="text-sm text-chalk-subtle">{newsIntroduction(organisation.name)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<NewsPageBody organisationName={organisation.name} {stories} {watchList} {suggestions} {projects} {canKeepWatchList} />
</div>
