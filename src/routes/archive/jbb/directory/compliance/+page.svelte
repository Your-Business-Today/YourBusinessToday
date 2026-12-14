<script lang="ts">
	import ComplianceRegisterTable from '$lib/components/legacyArchive/jbbCompliance/ComplianceRegisterTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { complianceSummaryOf } from '$lib/legacyArchives/jbb/compliance/complianceSummary';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, rows } = $derived(data);
	const asAt = $derived(archive === null ? '' : keptDateOf(archive.exportBuiltAt));
</script>

<svelte:head>
	<title>Compliance register — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Compliance register</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">{complianceSummaryOf(rows)} Read as at {asAt}, when the export was taken.</p>
		<DashboardPanel>
			<ComplianceRegisterTable {rows} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, every company's documents are listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
