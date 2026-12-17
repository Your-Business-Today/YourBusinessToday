<script lang="ts">
	import BusinessSearchForm from '$lib/components/businesses/BusinessSearchForm.svelte';
	import BusinessesFoundTable from '$lib/components/businesses/BusinessesFoundTable.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { businessesLabel } from '$lib/data/businessProfiles/businessesPages';
	import { businessesWords } from '$lib/components/businesses/businessesWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { search, found, refusal } = $derived(data);
	const recommended = $derived(found === null ? [] : found.recommended);
</script>

<svelte:head>
	<title>{businessesLabel} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={businessesLabel}>
	<p class="text-sm text-ink-subtle">{businessesWords.introduction}</p>
	<div class="mt-3"><BusinessSearchForm skill={search.skill} place={search.place} /></div>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	{#if refusal !== null}
		<FormErrorNote message={refusal} />
	{:else if found === null}
		<p class="text-sm text-ink-subtle">{businessesWords.searchPrompt}</p>
	{:else}
		<DashboardPanel count={recommended.length}>
			<BusinessesFoundTable {recommended} />
		</DashboardPanel>
	{/if}
</div>
