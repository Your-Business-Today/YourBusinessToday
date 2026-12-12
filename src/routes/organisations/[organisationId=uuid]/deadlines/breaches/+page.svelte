<script lang="ts">
	import BreachLogTable from '$lib/components/deadlines/BreachLogTable.svelte';
	import BreachRuleNote from '$lib/components/deadlines/BreachRuleNote.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import DeadlinesTabs from '$lib/components/deadlines/DeadlinesTabs.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { breachLogIntroduction, breachLogTitle, recordBreachTitle } from '$lib/components/deadlines/breachLogWords';
	import { deadlinesTabKeys } from '$lib/components/deadlines/deadlinesTabs';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { deadlinesOrganisation: organisation, records } = $derived(data);
	const now = new Date();
</script>

<svelte:head>
	<title>{breachLogTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title={breachLogTitle}>
	{#snippet actions()}
		<Button look="primary" href={`/organisations/${organisation.id}/deadlines/breaches/new`}>{recordBreachTitle}</Button>
	{/snippet}
	{#snippet tabs()}
		<DeadlinesTabs organisationId={organisation.id} selectedKey={deadlinesTabKeys.breaches} />
	{/snippet}
	<p class="text-sm text-ink-subtle">{breachLogIntroduction(organisation.name)}</p>
	<BreachRuleNote />
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel>
		<BreachLogTable {records} organisationId={organisation.id} {now} />
	</DashboardPanel>
</div>
