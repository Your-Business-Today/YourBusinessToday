<script lang="ts">
	import BriefEmailChoice from '$lib/components/morningBrief/BriefEmailChoice.svelte';
	import BriefApprovalsPanel from '$lib/components/morningBrief/BriefApprovalsPanel.svelte';
	import BriefMoneyPanel from '$lib/components/morningBrief/BriefMoneyPanel.svelte';
	import BriefPeopleOffPanel from '$lib/components/morningBrief/BriefPeopleOffPanel.svelte';
	import BriefUnreadPanel from '$lib/components/morningBrief/BriefUnreadPanel.svelte';
	import BriefDeadlinesPanels from '$lib/components/morningBrief/BriefDeadlinesPanels.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { briefIntroduction } from '$lib/components/morningBrief/morningBriefWords';
	import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { brief, isEmailChosen, canChooseEmail, briefOrganisation: organisation } = $derived(data);
</script>

<svelte:head>
	<title>{briefHeadings.title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title={briefHeadings.title}>
	<p class="text-sm text-ink-subtle">{briefIntroduction(organisation.name, brief.today)}</p>
	{#if canChooseEmail}
		<BriefEmailChoice isChosen={isEmailChosen} />
	{/if}
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	{#if brief.money !== null}
		<BriefMoneyPanel money={brief.money} />
	{/if}
	{#if brief.approvals !== null}
		<BriefApprovalsPanel approvals={brief.approvals} />
	{/if}
	{#if brief.deadlines !== null}
		<BriefDeadlinesPanels coming={brief.deadlines} organisationId={organisation.id} />
	{/if}
	{#if brief.peopleOff !== null}
		<BriefPeopleOffPanel people={brief.peopleOff} />
	{/if}
	{#if brief.unreadRooms !== null}
		<BriefUnreadPanel rooms={brief.unreadRooms} />
	{/if}
</div>
