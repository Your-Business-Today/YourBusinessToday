<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import LeadEstimatesTable from './LeadEstimatesTable.svelte';
	import LeadProposalsTable from './LeadProposalsTable.svelte';
	import LeadStageLadder from './LeadStageLadder.svelte';
	import LeadTimeline from './LeadTimeline.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { LeadPage } from '$lib/server/legacyArchives/jbb/sales/leadPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { leadsHref } from '$lib/legacyArchives/jbb/sales/leadRegisterViews';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: LeadPage } = $props();

	const { lead } = $derived(page);
</script>

<svelte:head>
	<title>{lead.reference} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={leadsHref} class="text-sm text-ink-subtle hover:text-ink">← Leads</a>
	<p class="font-mono text-sm text-ink-subtle">{lead.reference}</p>
	<div class="flex flex-wrap items-center gap-2">
		<PageTitle size="compact">{lead.name}</PageTitle>
		<Badge label={lead.stageName} tone={lead.stageTone} />
	</div>
	{#if lead.summary !== ''}<p class="text-sm text-ink-subtle">{lead.summary}</p>{/if}
	<div class="grid grid-cols-1 gap-6 2xl:grid-cols-3">
		<div class="flex flex-col gap-6 2xl:col-span-2">
			<DashboardPanel>
				<ArchivedLabelledList items={page.facts} />
				{#if page.projectHref !== ''}
					<p class="px-6 pb-4 text-sm"><a href={page.projectHref} class="text-action hover:underline">Open the project</a> · client account created</p>
				{/if}
			</DashboardPanel>
			{#if lead.notes.trim() !== ''}
				<DashboardPanel><ArchivedLabelledList items={[{ label: 'Notes', value: lead.notes }]} /></DashboardPanel>
			{/if}
			<DashboardPanel><LeadEstimatesTable estimates={page.estimates} /></DashboardPanel>
			<DashboardPanel><LeadProposalsTable proposals={page.proposals} /></DashboardPanel>
			<DashboardPanel><LeadTimeline timeline={page.timeline} /></DashboardPanel>
		</div>
		<DashboardPanel><LeadStageLadder {lead} /></DashboardPanel>
	</div>
</div>
