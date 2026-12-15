<script lang="ts">
	import CalendarEventsTable from '$lib/components/legacyArchive/jbbActivity/CalendarEventsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';

	let { data } = $props();

	const { project, events } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} calendar — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: calendar</PageTitle>
	<p class="text-sm text-ink-subtle">The project's visits, deliveries and meetings, soonest first. Client marks an event the client could see.</p>
	<DashboardPanel><CalendarEventsTable {events} emptyMessage="No events on this project's calendar." /></DashboardPanel>
</div>
