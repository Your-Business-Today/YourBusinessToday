<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import WorkstationActionsTable from '$lib/components/legacyArchive/jbbForms/WorkstationActionsTable.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, actions, tabs, selectedKey } = $derived(data);
</script>

<svelte:head>
	<title>Workstations — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Workstations</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">Every NO on a workstation assessment was something to sort out; an assessment was finished when each was fixed or accepted.</p>
		<TabStrip {tabs} {selectedKey} />
		<DashboardPanel>
			<WorkstationActionsTable {actions} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the workstation assessments' actions the portal kept are listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
