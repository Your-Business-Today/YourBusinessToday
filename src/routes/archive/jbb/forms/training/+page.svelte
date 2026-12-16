<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import TrainingRecordsTable from '$lib/components/legacyArchive/jbbForms/TrainingRecordsTable.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, asAtDay, records, certificateFileIds, tabs, selectedKey } = $derived(data);
</script>

<svelte:head>
	<title>Training — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Training</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">Tickets and certificates by their expiry date — the holder was asked for the renewal a month before it lapsed.</p>
		<p class="text-sm text-ink-subtle">A certificate joined the register when its Training Certificate form was accepted from Received.</p>
		<TabStrip {tabs} {selectedKey} />
		<DashboardPanel>
			<TrainingRecordsTable {records} {asAtDay} {certificateFileIds} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the training certificates the portal kept are listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
