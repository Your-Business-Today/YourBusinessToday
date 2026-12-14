<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import StatementSectionPanel from './StatementSectionPanel.svelte';
	import ValuationSummaryList from './ValuationSummaryList.svelte';
	import { claimStatusNameOf, claimStatusToneOf, type ArchivedClaim } from '$lib/legacyArchives/jbb/valuations/archivedClaim';
	import { statementBannerOf } from '$lib/legacyArchives/jbb/valuations/claimStatement';
	import type { StatementSection } from '$lib/legacyArchives/jbb/valuations/statementSections';
	import type { DepositBalance, SummaryRow } from '$lib/legacyArchives/jbb/valuations/valuationSummary';

	type ClaimStatement = { claim: ArchivedClaim; label: string; sections: StatementSection[]; summary: SummaryRow[]; deposit: DepositBalance | null };
	let { statement }: { statement: ClaimStatement } = $props();

	const { claim, label, sections, summary, deposit } = $derived(statement);
</script>

<p class="text-sm text-ink-subtle">{statementBannerOf(claim)}</p>
<h2 class="flex flex-wrap items-center gap-2 font-display text-lg font-semibold">
	<span>{label}</span>
	<Badge label={claimStatusNameOf(claim)} tone={claimStatusToneOf(claim)} />
</h2>
{#each sections as section (section.key)}
	<StatementSectionPanel {section} />
{/each}
<DashboardPanel title="Valuation summary — {label}">
	<ValuationSummaryList {summary} {deposit} />
</DashboardPanel>
