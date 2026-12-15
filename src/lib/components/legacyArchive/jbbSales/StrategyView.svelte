<script lang="ts">
	import ArchivedLabelledList from '$lib/components/legacyArchive/jbbProjects/ArchivedLabelledList.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import KeptWriting from './KeptWriting.svelte';
	import StrategyFunnelSteps from './StrategyFunnelSteps.svelte';
	import StrategyFunnelTiles from './StrategyFunnelTiles.svelte';
	import StrategyHeader from './StrategyHeader.svelte';
	import StrategyLeadsTable from './StrategyLeadsTable.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { strategyArgumentOf } from '$lib/legacyArchives/jbb/sales/strategyArgument';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { StrategyPage } from '$lib/server/legacyArchives/jbb/sales/strategiesReader';

	let { page }: { page: StrategyPage } = $props();

	const { strategy, funnel, leads } = $derived(page);
	const noPlan = 'No plan yet.';
	const researchNote = $derived(strategy.researchCompletedAt === '' ? '' : `Researched by Claude ${keptDateOf(strategy.researchCompletedAt)}.`);
	const planNote = $derived(strategy.planGeneratedAt === '' ? '' : `Drafted by Claude ${keptDateOf(strategy.planGeneratedAt)} — edited since if the text differs.`);
</script>

<svelte:head>
	<title>{strategy.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<StrategyHeader {strategy} />
	<StrategyFunnelTiles {funnel} />
	<div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
		<div class="space-y-6 xl:col-span-2">
			{#if strategy.researchFindings.trim() !== ''}
				<DashboardPanel title="Research findings"><KeptWriting text={strategy.researchFindings} emptyMessage="" note={researchNote} /></DashboardPanel>
			{/if}
			<DashboardPanel title="Approach plan"><KeptWriting text={strategy.approachPlan} emptyMessage={noPlan} note={planNote} /></DashboardPanel>
		</div>
		<div class="space-y-6">
			<DashboardPanel title="The argument"><ArchivedLabelledList items={strategyArgumentOf(strategy)} /></DashboardPanel>
			<DashboardPanel title="Funnel"><StrategyFunnelSteps {funnel} /></DashboardPanel>
		</div>
	</div>
	<DashboardPanel title="Leads this strategy found"><StrategyLeadsTable {leads} /></DashboardPanel>
</div>
