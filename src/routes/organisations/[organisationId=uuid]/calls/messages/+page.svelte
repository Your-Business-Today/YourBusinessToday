<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import CallerMessagesTable from '$lib/components/organisations/calls/CallerMessagesTable.svelte';
	import { callArchiveDays } from '$lib/data/phoneLines/archivedCall';
	import { callerMessagesHref, organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
	import { headerButtonClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Messages';
	const { organisation, messages, olderPageStart, isFirstPage } = $derived(data);
	const callsHref = $derived(organisationHref(organisation.id, organisationPages.calls));
	const messagesHref = $derived(callerMessagesHref(organisation.id));
	const callsCrumb = $derived({ label: 'Calls', href: callsHref });
</script>

<svelte:head>
	<title>{title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[callsCrumb]} {title}>
	{#snippet actions()}
		{#if !isFirstPage}
			<a href={messagesHref} class={headerButtonClasses}>Latest messages</a>
		{/if}
		{#if olderPageStart !== null}
			<a href={`${messagesHref}?before=${encodeURIComponent(olderPageStart)}`} class={headerButtonClasses}>Older messages</a>
		{/if}
	{/snippet}
	<p class="text-sm text-ink-subtle">
		What callers left with {organisation.name}’s AI receptionist, in their own words, and whose list each one went on. Kept for {callArchiveDays.kept} days.
		Only the people on {organisation.name} see them.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel count={messages.length}>
		<CallerMessagesTable {messages} {callsHref} />
	</DashboardPanel>
</div>
