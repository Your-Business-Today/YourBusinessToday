<script lang="ts">
	import NewsPageBody from '$lib/components/news/NewsPageBody.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { newsIntroduction, newsTitle } from '$lib/components/news/newsPageWords';
	import { portalHomePath } from '$lib/portal/portalPaths';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { visitor, watchList, stories, projects } = $derived(data);
	const crumbs = $derived([{ label: visitor.organisationName, href: portalHomePath }]);
</script>

<svelte:head>
	<title>{newsTitle} — {visitor.organisationName} — Client portal</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={newsTitle}>
	<p class="text-sm text-chalk-subtle">{newsIntroduction(visitor.organisationName)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<NewsPageBody organisationName={visitor.organisationName} {stories} {watchList} suggestions={[]} {projects} canKeepWatchList={false} />
</div>
