<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PackagesTable from './PackagesTable.svelte';
	import UnpackagedScopePanels from './UnpackagedScopePanels.svelte';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { PackageRow } from '$lib/legacyArchives/jbb/financials/reconciliationPackages';
	import type { UnpackagedScope } from '$lib/legacyArchives/jbb/financials/unpackagedScope';

	let { packages, unpackaged }: { packages: PackageRow[]; unpackaged: UnpackagedScope } = $props();

	let isUnpackagedShown = $state(false);

	const orders = $derived(unpackaged.orders);
	const orderTotal = $derived(orders.reduce((total, order) => total + order.amount, 0));
	const salesTotal = $derived(unpackaged.salesLines.reduce((total, line) => total + line.remaining, 0));
	const toggleLabel = $derived(
		`${isUnpackagedShown ? 'Hide' : 'Show'} not-yet-packaged (${orders.length} work orders · ${poundsOf(orderTotal)} · ${poundsOf(salesTotal)} sales unassigned)`
	);
</script>

<DashboardPanel title="Packages" isPadded>
	<div class="flex flex-col gap-3">
	<p class="text-sm text-ink-subtle">
		A sub's work orders, and any purchase invoices bought directly for the same scope, matched against the valuation lines that
		priced it, read at package level: sales, claimed, target cost, committed, invoiced, margin.
	</p>
	{#if packages.length === 0}
		<p class="text-sm text-ink-subtle">No packages were kept for this project.</p>
	{:else}
		<PackagesTable {packages} />
	{/if}
	<button type="button" class="self-start text-sm underline" onclick={() => (isUnpackagedShown = !isUnpackagedShown)}>{toggleLabel}</button>
	{#if isUnpackagedShown}<UnpackagedScopePanels scope={unpackaged} />{/if}
	</div>
</DashboardPanel>
