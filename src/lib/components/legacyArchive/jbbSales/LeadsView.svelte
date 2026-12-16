<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FigureTiles from './FigureTiles.svelte';
	import LeadSearchBox from './LeadSearchBox.svelte';
	import LeadsTable from './LeadsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import type { LeadRegisterPage } from '$lib/server/legacyArchives/jbb/sales/leadRegisterPage';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { register, hasArrived }: { register: LeadRegisterPage; hasArrived: boolean } = $props();

	const emptyMessage = $derived(register.leadCount === 0 ? 'The portal kept no leads.' : 'No leads match this view.');
</script>

<svelte:head>
	<title>Leads — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Leads</PageTitle>
	{#if hasArrived}
		<FigureTiles tiles={register.figures} />
		<DashboardPanel>
			<div class="px-6 pt-2">
				<TabStrip tabs={register.chips} selectedKey={register.view} />
			</div>
			<LeadSearchBox action={register.leadsHref} view={register.view} search={register.search} strategyId={register.strategyId} strategies={register.strategies} />
			<LeadsTable leads={register.leads} {emptyMessage} />
		</DashboardPanel>
	{:else}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, every lead the portal kept is listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
