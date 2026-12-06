<script lang="ts">
	import CompanyFilterChips from '$lib/components/projects/CompanyFilterChips.svelte';
	import WaitingGroupSection from '$lib/components/waitingOnYou/WaitingGroupSection.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { waitingOnYouLabel, waitingOnYouPath } from '$lib/data/waitingOnYou';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { waiting, companyFilter } = $derived(data);

	const everyCompanyLabel = 'Every company';
</script>

<svelte:head>
	<title>{waitingOnYouLabel} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={waitingOnYouLabel}>
	<p class="text-sm text-ink-subtle">{waiting.heading}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<CompanyFilterChips filter={companyFilter} path={waitingOnYouPath} {everyCompanyLabel} />
	{#each waiting.groups as group (group.key)}
		<WaitingGroupSection {group} />
	{/each}
</div>
