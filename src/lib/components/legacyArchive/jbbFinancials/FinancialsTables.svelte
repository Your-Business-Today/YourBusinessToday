<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FinancialsTable from './FinancialsTable.svelte';
	import { costSideColumns, salesSideColumns } from '$lib/legacyArchives/jbb/financials/financialsColumns';
	import type { Financials } from '$lib/legacyArchives/jbb/financials/financialsLines';

	let { financials }: { financials: Financials } = $props();

	let isEveryCentreShown = $state(false);
	let isPackagedScopeHidden = $state(true);

	const packages = $derived(financials.packages);
	const hasPackages = $derived(packages.length > 0);
	const table = $derived(hasPackages && isPackagedScopeHidden ? financials.netted : financials.gross);
	const shownLines = $derived(table.lines.filter((line) => isEveryCentreShown || line.isInPlay));
	const hiddenCount = $derived(table.lines.filter((line) => !line.isInPlay).length);
	const hidingScopeHint =
		"Net off the sales, work orders and invoiced cost already accounted for by reconciliation packages — the packaged money's position shows on the package rows instead. Untick to see gross figures.";
</script>

<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
	{#if hiddenCount > 0}
		<label class="flex items-center gap-2 text-sm text-ink-subtle">
			<input type="checkbox" bind:checked={isEveryCentreShown} />
			Show every cost centre ({hiddenCount} with nothing in them)
		</label>
	{/if}
	{#if hasPackages}
		<label class="flex items-center gap-2 text-sm text-ink-subtle" title={hidingScopeHint}>
			<input type="checkbox" bind:checked={isPackagedScopeHidden} />
			Hide scope in packages
		</label>
	{/if}
</div>
<DashboardPanel title="Sales and commitments">
	<FinancialsTable label="Cost centre sales and commitments" figureColumns={salesSideColumns} lines={shownLines} total={table.total} />
</DashboardPanel>
<DashboardPanel title="Forecast and profit">
	<FinancialsTable label="Cost centre forecast and profit" figureColumns={costSideColumns} lines={shownLines} total={table.total} />
</DashboardPanel>
