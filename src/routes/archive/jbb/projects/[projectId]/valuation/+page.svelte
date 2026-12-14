<script lang="ts">
	import ClaimStatementView from '$lib/components/legacyArchive/jbbValuations/ClaimStatementView.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import ValuationInvoicesPanel from '$lib/components/legacyArchive/jbbValuations/ValuationInvoicesPanel.svelte';
	import { claimTabsOf } from '$lib/legacyArchives/jbb/valuations/claimStatement';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, claims, statement, invoices } = $derived(data);
	const shownClaim = $derived(statement?.claim);
</script>

<svelte:head>
	<title>{project.name} valuation — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: valuation</PageTitle>
	{#if statement !== null}
		<TabStrip tabs={claimTabsOf(claims)} selectedKey={shownClaim?.claimId ?? ""} />
		<ClaimStatementView {statement} />
	{/if}
	{#if statement === null}
		<DashboardPanel>
			<EmptyState title="No valuations on this project" message="The portal kept no valuation claim for this project." />
		</DashboardPanel>
	{/if}
	<ValuationInvoicesPanel {invoices} />
</div>
