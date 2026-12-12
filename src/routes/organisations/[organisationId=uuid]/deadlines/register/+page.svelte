<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import DeadlinesTabs from '$lib/components/deadlines/DeadlinesTabs.svelte';
	import RenewalsRegisterTable from '$lib/components/deadlines/RenewalsRegisterTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { addEntryTitle, outOfDateTitle, registerIntroduction, registerTitle } from '$lib/components/deadlines/renewalsRegisterWords';
	import { deadlinesTabKeys } from '$lib/components/deadlines/deadlinesTabs';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { deadlinesOrganisation: organisation, rows, outOfDateCount } = $derived(data);
	const registerHref = $derived(`/organisations/${organisation.id}/deadlines/register`);
</script>

<svelte:head>
	<title>{registerTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title={registerTitle}>
	{#snippet actions()}
		{#if outOfDateCount > 0}
			<Button href={`${registerHref}/out-of-date`}>{outOfDateTitle} ({outOfDateCount})</Button>
		{/if}
		<Button look="primary" href={`${registerHref}/new`}>{addEntryTitle}</Button>
	{/snippet}
	{#snippet tabs()}
		<DeadlinesTabs organisationId={organisation.id} selectedKey={deadlinesTabKeys.register} />
	{/snippet}
	<p class="text-sm text-ink-subtle">{registerIntroduction(organisation.name)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel>
		<RenewalsRegisterTable {rows} organisationId={organisation.id} />
	</DashboardPanel>
</div>
