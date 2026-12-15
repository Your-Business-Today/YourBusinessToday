<script lang="ts">
	import AuditEventsTable from '$lib/components/legacyArchive/jbbCommunications/AuditEventsTable.svelte';
	import AuditTrailFilters from '$lib/components/legacyArchive/jbbCommunications/AuditTrailFilters.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { filters, pathways, trail, eventTypes, projects } = $derived(data);
</script>

<svelte:head>
	<title>Audit trail — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Audit trail</PageTitle>
	{#if trail !== null}
		<p class="text-sm text-ink-subtle">Client-facing interactions and finance recodes recorded by the portal.</p>
		<AuditTrailFilters {filters} {eventTypes} {projects} />
		<DashboardPanel>
			<div class="px-6 pt-2"><TabStrip tabs={pathways.tabs} selectedKey={pathways.selectedKey} /></div>
			<AuditEventsTable events={trail.events} emptyMessage="Nothing recorded for these filters." />
		</DashboardPanel>
		<p class="text-xs text-ink-subtle">Showing {trail.shownCount} of {trail.total}</p>
		{#if trail.moreHref !== null}<a href={trail.moreHref} class={quietButtonClasses}>Load more</a>{/if}
	{:else}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, every event the portal recorded is listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
