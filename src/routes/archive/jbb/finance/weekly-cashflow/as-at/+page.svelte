<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import WeeklyCashflowAccuracyPanel from '$lib/components/legacyArchive/jbbFinance/WeeklyCashflowAccuracyPanel.svelte';
	import WeeklyCashflowAsAtPicker from '$lib/components/legacyArchive/jbbFinance/WeeklyCashflowAsAtPicker.svelte';
	import WeeklyCashflowGridTable from '$lib/components/legacyArchive/jbbFinance/WeeklyCashflowGridTable.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, asAt } = $derived(data);
	const { asAtDay, notice, nothingStored, cells, rows } = $derived(asAt);
</script>

<svelte:head>
	<title>Weekly Cashflow as at — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Weekly Cashflow as at</PageTitle>
	<p class="text-sm text-ink-subtle">The 13-week grid as it was stored on a Monday morning, and how its forecast turned out against the bank.</p>
	{#if archive !== null}
		<WeeklyCashflowAsAtPicker {asAtDay} />
		{#if notice !== null}
			<p class="text-sm text-ink">{notice}</p>
			<DashboardPanel title="The grid">
				<WeeklyCashflowGridTable {cells} {rows} />
			</DashboardPanel>
			<WeeklyCashflowAccuracyPanel {asAt} />
		{/if}
		{#if notice === null}
			<DashboardPanel>
				<EmptyState title="No snapshot stored" message={nothingStored} />
			</DashboardPanel>
		{/if}
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the Weekly Cashflow the portal stored each Monday is shown here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
