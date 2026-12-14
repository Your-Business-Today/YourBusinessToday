<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import MonthPicker from '$lib/components/legacyArchive/jbbLabour/MonthPicker.svelte';
	import OverviewCutTable from '$lib/components/legacyArchive/jbbLabour/OverviewCutTable.svelte';
	import OverviewTotals from '$lib/components/legacyArchive/jbbLabour/OverviewTotals.svelte';
	import OverviewWorkersTable from '$lib/components/legacyArchive/jbbLabour/OverviewWorkersTable.svelte';
	import SignOffsTable from '$lib/components/legacyArchive/jbbLabour/SignOffsTable.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { overview } = $derived(data);
</script>

<svelte:head>
	<title>Labour overview — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Labour overview</PageTitle>
	{#if overview !== null}
		<p class="text-sm text-ink-subtle">The month's labour across every site, as the portal projected and recorded it.</p>
		<MonthPicker month={overview.month} />
		<OverviewTotals projectedSpend={overview.projectedSpend} timeOffCost={overview.timeOffCost} workedDays={overview.workedDays} />
		<DashboardPanel title="By worker"><OverviewWorkersTable workers={overview.workers} /></DashboardPanel>
		<div class="grid gap-4 lg:grid-cols-2">
			<DashboardPanel title="By site"><OverviewCutTable label="Labour by site" nameLabel="Site" cuts={overview.sites} /></DashboardPanel>
			<DashboardPanel title="By cost code"><OverviewCutTable label="Labour by cost code" nameLabel="Cost code" cuts={overview.costCodes} hasTrade /></DashboardPanel>
		</div>
		<DashboardPanel title="Weeks signed off"><SignOffsTable signOffs={overview.signOffs} /></DashboardPanel>
	{/if}
	{#if overview === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, each month's labour across every site is shown here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
