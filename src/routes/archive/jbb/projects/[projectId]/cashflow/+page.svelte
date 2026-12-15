<script lang="ts">
	import CashflowNotes from '$lib/components/legacyArchive/jbbCashflow/CashflowNotes.svelte';
	import CashflowStatementPanel from '$lib/components/legacyArchive/jbbCashflow/CashflowStatementPanel.svelte';
	import ConcludedCashflowNotice from '$lib/components/legacyArchive/jbbCashflow/ConcludedCashflowNotice.svelte';
	import OverspendBuyBackCard from '$lib/components/legacyArchive/jbbCashflow/OverspendBuyBackCard.svelte';
	import PotentialVariationsCard from '$lib/components/legacyArchive/jbbCashflow/PotentialVariationsCard.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { conclusionOf } from '$lib/legacyArchives/jbb/finance/profit/concludedProfit';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';

	let { data } = $props();

	const { project, projectFields, retentionTerms, statement } = $derived(data);
	const isRetentionRelinquished = $derived(conclusionOf(projectFields)?.isRetentionRelinquished ?? false);
	const { costs, pendingVariations } = $derived(statement);
	const hasBuyBack = $derived(costs.availableToBuyBack !== 0);
	const hasPotential = $derived(pendingVariations.length > 0);
</script>

<svelte:head>
	<title>{project.name} project cashflow — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: project cashflow</PageTitle>
	<p class="text-sm text-ink-subtle">
		The project claim against the cash already allocated, then the cash still to move — out to costs, back from retention — through
		practical completion to the end of the project. These figures spread across the months they are expected to land in, company wide,
		are the Cash Forecast.
	</p>
	{#if statement.isConcluded}
		<ConcludedCashflowNotice {projectFields} {isRetentionRelinquished} />
	{/if}
	<div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
		<div>
			<CashflowStatementPanel {statement} {retentionTerms} />
			{#if hasBuyBack}
				<OverspendBuyBackCard {statement} />
			{/if}
			{#if hasPotential}
				<PotentialVariationsCard {statement} />
			{/if}
		</div>
		<CashflowNotes />
	</div>
</div>
