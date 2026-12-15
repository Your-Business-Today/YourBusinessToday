<script lang="ts">
	import ArchiveNotArrived from '$lib/components/legacyArchive/jbbStock/ArchiveNotArrived.svelte';
	import ConversationsTable from '$lib/components/legacyArchive/jbbMessages/ConversationsTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();
</script>

<svelte:head>
	<title>Messages — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Messages</PageTitle>
	{#if data.conversations !== null}
		<p class="text-sm text-ink-subtle">The team's conversations, the latest spoken in first.</p>
		<DashboardPanel><ConversationsTable conversations={data.conversations} /></DashboardPanel>
	{:else}
		<ArchiveNotArrived message="Once it is taken in, the team's conversations are listed here." />
	{/if}
</div>
