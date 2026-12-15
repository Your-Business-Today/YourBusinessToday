<script lang="ts">
	import ArchiveNotArrived from '$lib/components/legacyArchive/jbbStock/ArchiveNotArrived.svelte';
	import CalendarEventsTable from '$lib/components/legacyArchive/jbbActivity/CalendarEventsTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, events } = $derived(data);
</script>

<svelte:head>
	<title>Calendar — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Calendar</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">The company calendar: company events beside every project's, soonest first.</p>
		<DashboardPanel>
			<CalendarEventsTable {events} isShowingProject emptyMessage="No events on the calendar." />
		</DashboardPanel>
	{:else}
		<ArchiveNotArrived message="Once it is taken in, the company calendar is listed here." />
	{/if}
</div>
