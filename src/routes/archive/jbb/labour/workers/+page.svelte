<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import WorkerRegistryTable from '$lib/components/legacyArchive/jbbLabour/WorkerRegistryTable.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { counted } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, workers } = $derived(data);
</script>

<svelte:head>
	<title>Workers — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Workers</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">Day-rate site operatives and their cost rates. {counted(workers.length, 'worker')}.</p>
		<DashboardPanel>
			<WorkerRegistryTable {workers} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, every worker the portal kept is listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
